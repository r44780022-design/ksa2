#!/usr/bin/env python3
"""
Khubra Al Hawa Co. — Hardened Static + Quote API Server (Zero External Deps)
Serves static corporate pages on port 8000 and handles:
  - GET  /api/health       -> Runtime & SQLite connectivity check (no secrets)
  - POST /api/quote        -> Validated quote & survey submission:
      * Origin check (same-origin / localhost)
      * Per-IP sliding-window rate limiting (429 + Retry-After)
      * Honeypot spam protection
      * Server-side field validation + duplicate-submission suppression
      * Optional secure base64 attachment upload (allowlist + magic bytes + UUID name)
      * Atomic SQLite persistence (data/enquiries.db) + JSONL backup (data/enquiries.jsonl)
      * Optional real SMTP forwarding via env vars:
          SMTP_HOST, SMTP_PORT (default 587), SMTP_USER, SMTP_PASS,
          SMTP_FROM (default SMTP_USER), NOTIFY_TO (default info@airmasters4hvac.com)
  - Security headers (CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy)
  - Strict 403 block on server.py, data/, uploads/, dotfiles, and path traversal attempts
"""

from __future__ import annotations

import base64
import binascii
import gzip
import hashlib
import json
import mimetypes
import os
import re
import secrets
import smtplib
import sqlite3
import sys
import threading
import time
import urllib.parse
from collections import defaultdict, deque
from datetime import datetime, timezone
from email.message import EmailMessage
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
UPLOADS_DIR = DATA_DIR / "uploads"
DB_FILE = DATA_DIR / "enquiries.db"
ENQUIRIES_FILE = DATA_DIR / "enquiries.jsonl"
LOG_FILE = DATA_DIR / "server.log"

MAX_BODY_BYTES = 8 * 1024 * 1024          # 8 MB JSON envelope (allows 5 MB base64 file)
MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024    # 5 MB decoded file limit
RATE_LIMIT_WINDOW_SEC = 600               # 10 minutes
RATE_LIMIT_MAX_REQUESTS = 20              # 20 submissions / 10 min / IP
DUPLICATE_WINDOW_SEC = 60                 # 60s duplicate suppression window

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$")
PHONE_RE = re.compile(r"^[0-9+\-\s()./]{0,40}$")
SAFE_NAME_RE = re.compile(r"[^A-Za-z0-9._-]+")

ALLOWED_EXTENSIONS = {
    ".pdf": "application/pdf",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".doc": "application/msword",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
}

FORBIDDEN_TOP_DIRS = {"data", "uploads", "__pycache__", ".git"}
FORBIDDEN_FILES = {"server.py", "view_enquiries.py", "enquiries.jsonl", "enquiries.db", "enquiries.db-wal", "enquiries.db-shm", "server.log", "design_system.md"}

_rate_lock = threading.Lock()
_rate_buckets: dict[str, deque[float]] = defaultdict(deque)
_db_lock = threading.Lock()
_static_cache_lock = threading.Lock()
_static_cache: dict[tuple[str, int, bool], tuple[bytes, str, str]] = {}


def log_event(level: str, message: str) -> None:
    ts = datetime.now(timezone.utc).isoformat()
    line = f"[{ts}] [{level}] {message}\n"
    print(line, end="", file=sys.stderr if level == "ERROR" else sys.stdout, flush=True)
    try:
        DATA_DIR.mkdir(parents=True, exist_ok=True)
        with LOG_FILE.open("a", encoding="utf-8") as fh:
            fh.write(line)
    except Exception:
        pass


def smtp_configured() -> bool:
    return bool(os.environ.get("SMTP_HOST") and os.environ.get("SMTP_USER") and os.environ.get("SMTP_PASS"))


def clean_text(value, max_len: int) -> str:
    if not isinstance(value, str):
        return ""
    return re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]", "", value).strip()[:max_len]


def init_db() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    UPLOADS_DIR.mkdir(parents=True, exist_ok=True)
    with _db_lock:
        conn = sqlite3.connect(str(DB_FILE), timeout=10)
        try:
            conn.execute("PRAGMA journal_mode=WAL;")
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS enquiries (
                    id TEXT PRIMARY KEY,
                    submitted_at TEXT NOT NULL,
                    submitted_ts INTEGER NOT NULL,
                    name TEXT NOT NULL,
                    company TEXT NOT NULL,
                    email TEXT NOT NULL,
                    phone TEXT NOT NULL,
                    city TEXT NOT NULL,
                    service TEXT NOT NULL,
                    message TEXT NOT NULL,
                    attachment_orig_name TEXT,
                    attachment_stored_name TEXT,
                    attachment_mime TEXT,
                    attachment_size INTEGER,
                    email_status TEXT NOT NULL,
                    dedupe_hash TEXT NOT NULL,
                    client_ip TEXT
                )
                """
            )
            conn.execute("CREATE INDEX IF NOT EXISTS idx_enquiries_dedupe ON enquiries(dedupe_hash, submitted_ts)")
            conn.execute("CREATE INDEX IF NOT EXISTS idx_enquiries_submitted ON enquiries(submitted_ts)")
            conn.commit()
        finally:
            conn.close()


def db_health_ok() -> bool:
    try:
        with _db_lock:
            conn = sqlite3.connect(str(DB_FILE), timeout=5)
            try:
                conn.execute("SELECT 1").fetchone()
            finally:
                conn.close()
        return True
    except Exception as exc:
        log_event("ERROR", f"DB health check failed: {exc}")
        return False


def validate_magic_bytes(ext: str, raw_bytes: bytes) -> bool:
    if len(raw_bytes) < 4:
        return False
    if ext == ".pdf":
        return raw_bytes.startswith(b"%PDF-")
    if ext == ".png":
        return raw_bytes.startswith(b"\x89PNG\r\n\x1a\n")
    if ext in (".jpg", ".jpeg"):
        return raw_bytes.startswith(b"\xff\xd8\xff")
    if ext in (".docx", ".xlsx"):
        return raw_bytes.startswith(b"PK\x03\x04") or raw_bytes.startswith(b"PK\x05\x06")
    if ext == ".doc":
        return raw_bytes.startswith(b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1")
    return False


def process_attachment(att_obj) -> tuple[dict | None, str | None]:
    if not att_obj:
        return None, None
    if not isinstance(att_obj, dict):
        return None, "Invalid attachment format."

    orig_raw = clean_text(att_obj.get("name", ""), 180)
    b64_data = att_obj.get("data", "")
    if not orig_raw or not isinstance(b64_data, str) or not b64_data:
        return None, "Attachment is missing filename or content."

    base_name = os.path.basename(orig_raw.replace("\\", "/"))
    ext = Path(base_name).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        return None, "Unsupported attachment type. Allowed: PDF, PNG, JPG, DOC, DOCX, XLSX."

    if "," in b64_data and b64_data.startswith("data:"):
        b64_data = b64_data.split(",", 1)[1]

    if len(b64_data) > int(MAX_ATTACHMENT_BYTES * 1.4) + 128:
        return None, "Attachment exceeds the 5 MB size limit."

    try:
        raw_bytes = base64.b64decode(b64_data, validate=True)
    except (binascii.Error, ValueError):
        return None, "Attachment could not be decoded safely."

    if len(raw_bytes) == 0 or len(raw_bytes) > MAX_ATTACHMENT_BYTES:
        return None, "Attachment must be between 1 byte and 5 MB."

    if not validate_magic_bytes(ext, raw_bytes):
        return None, "Attachment content does not match its file extension."

    safe_label = SAFE_NAME_RE.sub("_", Path(base_name).stem)[:60] or "attachment"
    stored_name = f"{datetime.now(timezone.utc).strftime('%Y%m%d_%H%M%S')}_{secrets.token_hex(8)}_{safe_label}{ext}"
    UPLOADS_DIR.mkdir(parents=True, exist_ok=True)
    target = (UPLOADS_DIR / stored_name).resolve()
    if target.parent != UPLOADS_DIR.resolve():
        return None, "Invalid attachment target path."

    target.write_bytes(raw_bytes)
    return {
        "orig_name": base_name,
        "stored_name": stored_name,
        "mime": ALLOWED_EXTENSIONS[ext],
        "size": len(raw_bytes),
        "path": target,
    }, None


def check_rate_limit(ip: str) -> tuple[bool, int]:
    now = time.monotonic()
    with _rate_lock:
        dq = _rate_buckets[ip]
        while dq and (now - dq[0]) > RATE_LIMIT_WINDOW_SEC:
            dq.popleft()
        if len(dq) >= RATE_LIMIT_MAX_REQUESTS:
            retry_after = max(1, int(RATE_LIMIT_WINDOW_SEC - (now - dq[0])))
            return False, retry_after
        dq.append(now)
        return True, 0


def send_smtp_notification(record: dict, attachment: dict | None = None) -> tuple[bool, str]:
    host = os.environ.get("SMTP_HOST", "")
    port = int(os.environ.get("SMTP_PORT", "587"))
    user = os.environ.get("SMTP_USER", "")
    password = os.environ.get("SMTP_PASS", "")
    sender = os.environ.get("SMTP_FROM", user)
    recipient = os.environ.get("NOTIFY_TO", "mr.rehan964@gmail.com")

    if not (host and user and password):
        return False, "not_configured"

    msg = EmailMessage()
    msg["Subject"] = f"[Khubra Al Hawa Enquiry {record['id']}] {record['service']} — {record['company']}"
    msg["From"] = sender
    msg["To"] = recipient
    msg["Reply-To"] = record["email"]

    att_line = (
        f"Attachment: {attachment['orig_name']} ({attachment['size']} bytes)\n"
        if attachment
        else "Attachment: None\n"
    )
    msg.set_content(
        f"Reference ID: {record['id']}\n"
        f"Submitted (UTC): {record['submittedAt']}\n"
        f"Full Name: {record['name']}\n"
        f"Company: {record['company']}\n"
        f"Business Email: {record['email']}\n"
        f"Phone: {record['phone'] or 'Not provided'}\n"
        f"City: {record['city']}\n"
        f"Service Category: {record['service']}\n"
        f"{att_line}\n"
        f"Project / Maintenance Scope:\n{record['message']}\n"
    )

    if attachment and attachment["path"].is_file():
        maintype, subtype = attachment["mime"].split("/", 1)
        msg.add_attachment(
            attachment["path"].read_bytes(),
            maintype=maintype,
            subtype=subtype,
            filename=attachment["orig_name"],
        )

    try:
        if port == 465:
            with smtplib.SMTP_SSL(host, port, timeout=10) as server:
                server.login(user, password)
                server.send_message(msg)
        else:
            with smtplib.SMTP(host, port, timeout=10) as server:
                server.starttls()
                server.login(user, password)
                server.send_message(msg)
        return True, "sent"
    except Exception as exc:
        log_event("ERROR", f"SMTP send failed for {record['id']}: {exc}")
        return False, "smtp_error"


class CorporateHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def version_string(self) -> str:
        return "KhubraAlHawaServer"

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        self.send_header(
            "Content-Security-Policy",
            "default-src 'self'; "
            "script-src 'self' https://cdn.jsdelivr.net; "
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net; "
            "font-src 'self' https://fonts.gstatic.com data:; "
            "img-src 'self' data: blob: https://server.arcgisonline.com https://tile.openstreetmap.org; "
            "connect-src 'self'; "
            "frame-ancestors 'none'; base-uri 'self'; form-action 'self';"
        )
        super().end_headers()

    def send_json(self, code: int, payload: dict, extra_headers: dict | None = None):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def _is_forbidden_path(self, raw_path: str) -> bool:
        path_only = urllib.parse.unquote(raw_path.split("?", 1)[0].split("#", 1)[0])
        if "\x00" in path_only:
            return True
        if ".." in path_only.replace("\\", "/").split("/"):
            return True
        parts = [p for p in path_only.replace("\\", "/").split("/") if p]
        if not parts:
            return False
        if any(p.startswith(".") for p in parts):
            return True
        if parts[0].lower() in FORBIDDEN_TOP_DIRS:
            return True
        if parts[-1].lower() in FORBIDDEN_FILES:
            return True
        try:
            candidate = (BASE_DIR / path_only.lstrip("/")).resolve()
            candidate.relative_to(BASE_DIR)
        except ValueError:
            return True
        return False

    def _origin_allowed(self) -> bool:
        origin = self.headers.get("Origin")
        if not origin:
            return True
        parsed = urllib.parse.urlparse(origin)
        host = (self.headers.get("Host") or "").lower()
        origin_host = parsed.netloc.lower()
        if not origin_host:
            return False
        if origin_host == host:
            return True
        # Allow explicit ALLOWED_ORIGIN override for reverse proxies / custom domains
        configured = os.environ.get("ALLOWED_ORIGIN", "").strip().lower()
        if configured and origin.rstrip("/").lower() == configured.rstrip("/"):
            return True
        return False

    def do_GET(self):
        clean_route = self.path.split("?", 1)[0]
        if clean_route in ("/hse-quality.html", "/prequalification.html"):
            self.send_response(302)
            self.send_header("Location", "/")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        if clean_route == "/api/health":
            db_ok = db_health_ok()
            status_code = 200 if db_ok else 503
            self.send_json(status_code, {
                "ok": db_ok,
                "status": "running" if db_ok else "degraded",
            })
            return
        if clean_route.startswith("/api/"):
            self.send_json(404, {"ok": False, "error": "API endpoint not found."})
            return
        if self._is_forbidden_path(self.path):
            self.send_json(403, {"ok": False, "error": "Forbidden"})
            return
        if self._serve_static_optimized(clean_route):
            return
        # Serve branded 404.html from in-memory cache for missing paths
        not_found = BASE_DIR / "404.html"
        if not_found.is_file():
            st = not_found.stat()
            accept_enc = (self.headers.get("Accept-Encoding") or "").lower()
            use_gzip = "gzip" in accept_enc
            cache_key = (str(not_found), st.st_mtime_ns, use_gzip)
            with _static_cache_lock:
                cached = _static_cache.get(cache_key)
            if cached is None:
                raw = not_found.read_bytes()
                body = gzip.compress(raw, compresslevel=6) if use_gzip else raw
                etag = f'"{hashlib.blake2b(raw, digest_size=8).hexdigest()}{"-gz" if use_gzip else ""}"'
                cached = (body, "text/html; charset=utf-8", etag)
                with _static_cache_lock:
                    if len(_static_cache) < 128:
                        _static_cache[cache_key] = cached
            body, _, _ = cached
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            if use_gzip:
                self.send_header("Content-Encoding", "gzip")
                self.send_header("Vary", "Accept-Encoding")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            try:
                self.wfile.write(body)
            except (BrokenPipeError, ConnectionResetError):
                pass
            return
        super().do_GET()

    def _serve_static_optimized(self, clean_route: str) -> bool:
        rel = clean_route.lstrip("/") or "index.html"
        target = (BASE_DIR / rel).resolve()
        try:
            target.relative_to(BASE_DIR)
        except ValueError:
            return False
        if not target.is_file():
            return False

        ext = target.suffix.lower()
        ctype = mimetypes.guess_type(str(target))[0] or "application/octet-stream"
        if ext in (".html", ".css", ".js", ".svg", ".xml", ".txt", ".json"):
            ctype = f"{ctype}; charset=utf-8"

        st = target.stat()
        accept_enc = (self.headers.get("Accept-Encoding") or "").lower()
        compressible = ext in (".html", ".css", ".js", ".svg", ".xml", ".txt", ".json") and st.st_size >= 512
        use_gzip = compressible and "gzip" in accept_enc
        cache_key = (str(target), st.st_mtime_ns, use_gzip)

        with _static_cache_lock:
            cached = _static_cache.get(cache_key)
        if cached is None:
            raw = target.read_bytes()
            body = gzip.compress(raw, compresslevel=6) if use_gzip else raw
            etag = f'"{hashlib.blake2b(raw, digest_size=8).hexdigest()}{"-gz" if use_gzip else ""}"'
            cached = (body, ctype, etag)
            with _static_cache_lock:
                # Evict stale mtimes for the same path
                stale = [k for k in _static_cache if k[0] == str(target) and k[1] != st.st_mtime_ns]
                for k in stale:
                    _static_cache.pop(k, None)
                if len(_static_cache) < 128:
                    _static_cache[cache_key] = cached

        body, ctype, etag = cached
        if rel.startswith("assets/"):
            cache_ctrl = "public, max-age=604800"
        elif ext in (".css", ".js") and "v=" in self.path:
            cache_ctrl = "public, max-age=31536000, immutable"
        else:
            cache_ctrl = "no-cache"

        if self.headers.get("If-None-Match") == etag:
            self.send_response(304)
            self.send_header("ETag", etag)
            self.send_header("Cache-Control", cache_ctrl)
            self.send_header("Vary", "Accept-Encoding")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return True

        try:
            self.send_response(200)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("ETag", etag)
            self.send_header("Cache-Control", cache_ctrl)
            self.send_header("Vary", "Accept-Encoding")
            if use_gzip:
                self.send_header("Content-Encoding", "gzip")
            self.end_headers()
            self.wfile.write(body)
        except (BrokenPipeError, ConnectionResetError):
            pass
        return True

    def do_HEAD(self):
        clean_route = self.path.split("?", 1)[0]
        if clean_route in ("/hse-quality.html", "/prequalification.html"):
            self.send_response(302)
            self.send_header("Location", "/")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        if self._is_forbidden_path(self.path):
            self.send_response(403)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        rel = clean_route.lstrip("/") or "index.html"
        target = (BASE_DIR / rel).resolve()
        try:
            target.relative_to(BASE_DIR)
            if target.is_file():
                ext = target.suffix.lower()
                ctype = mimetypes.guess_type(str(target))[0] or "application/octet-stream"
                if ext in (".html", ".css", ".js", ".svg", ".xml", ".txt", ".json"):
                    ctype = f"{ctype}; charset=utf-8"
                self.send_response(200)
                self.send_header("Content-Type", ctype)
                self.send_header("Content-Length", str(target.stat().st_size))
                self.end_headers()
                return
        except ValueError:
            pass
        self.send_response(404)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_OPTIONS(self):
        self.send_response(405)
        self.send_header("Allow", "GET, HEAD, POST")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_POST(self):
        clean_route = self.path.split("?", 1)[0]
        if clean_route != "/api/quote":
            self.send_json(404, {"ok": False, "error": "API endpoint not found."})
            return

        if not self._origin_allowed():
            self.send_json(403, {"ok": False, "error": "Cross-origin submission rejected."})
            return

        client_ip = self.client_address[0] if self.client_address else "unknown"
        allowed, retry_after = check_rate_limit(client_ip)
        if not allowed:
            self.send_json(
                429,
                {"ok": False, "error": f"Too many submissions. Please wait {retry_after} seconds and try again."},
                extra_headers={"Retry-After": str(retry_after)},
            )
            return

        content_type = (self.headers.get("Content-Type") or "").lower()
        if "application/json" not in content_type:
            self.send_json(415, {"ok": False, "error": "Content-Type must be application/json."})
            return

        content_length = self.headers.get("Content-Length")
        if not content_length:
            self.send_json(400, {"ok": False, "error": "Missing request body."})
            return
        try:
            length = int(content_length)
        except ValueError:
            self.send_json(400, {"ok": False, "error": "Invalid Content-Length."})
            return
        if length <= 0 or length > MAX_BODY_BYTES:
            self.send_json(413, {"ok": False, "error": "Request exceeds the 8 MB limit."})
            return

        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
        except Exception:
            self.send_json(400, {"ok": False, "error": "Invalid JSON payload."})
            return

        if not isinstance(data, dict):
            self.send_json(400, {"ok": False, "error": "Invalid JSON object."})
            return

        # Honeypot spam check
        if clean_text(data.get("website", ""), 100):
            self.send_json(200, {"ok": True, "id": "ignored", "saved": False, "emailSent": False})
            return

        name = clean_text(data.get("name", ""), 120)
        company = clean_text(data.get("company", ""), 160)
        email = clean_text(data.get("email", ""), 160)
        phone = clean_text(data.get("phone", ""), 40)
        city = clean_text(data.get("city", ""), 100)
        service = clean_text(data.get("service", ""), 120) or "General Enquiry"
        message = clean_text(data.get("message", ""), 3000)

        errors = {}
        if not name:
            errors["name"] = "Please enter your full name."
        if not company:
            company = name or "Website Enquiry"
        if not email or not EMAIL_RE.match(email):
            errors["email"] = "Please enter a valid email address."
        if phone and not PHONE_RE.match(phone):
            errors["phone"] = "Please enter a valid phone number."
        if not city:
            city = "Not specified"
        if len(message) < 3:
            errors["message"] = "Please enter a short message (at least 3 characters)."

        if errors:
            first_msg = next(iter(errors.values()))
            self.send_json(400, {"ok": False, "error": first_msg, "fields": errors})
            return

        attachment, att_err = process_attachment(data.get("attachment"))
        if att_err:
            self.send_json(400, {"ok": False, "error": att_err, "fields": {"attachment": att_err}})
            return

        now = datetime.now(timezone.utc)
        now_ts = int(now.timestamp())
        dedupe_hash = hashlib.sha256(
            f"{email.lower()}|{company.lower()}|{service.lower()}|{message.lower()}".encode("utf-8")
        ).hexdigest()

        # Duplicate suppression check inside SQLite
        try:
            with _db_lock:
                conn = sqlite3.connect(str(DB_FILE), timeout=10)
                try:
                    row = conn.execute(
                        "SELECT id FROM enquiries WHERE dedupe_hash = ? AND submitted_ts >= ? LIMIT 1",
                        (dedupe_hash, now_ts - DUPLICATE_WINDOW_SEC),
                    ).fetchone()
                    if row:
                        if attachment and attachment["path"].is_file():
                            attachment["path"].unlink(missing_ok=True)
                        self.send_json(
                            409,
                            {
                                "ok": False,
                                "duplicate": True,
                                "id": row[0],
                                "error": f"Duplicate submission detected. Reference {row[0]} was already received within the past minute.",
                            },
                        )
                        return
                finally:
                    conn.close()
        except Exception as exc:
            log_event("ERROR", f"Database duplicate check error: {exc}")
            if attachment and attachment["path"].is_file():
                attachment["path"].unlink(missing_ok=True)
            self.send_json(500, {"ok": False, "error": "Server storage error. Please try again later."})
            return

        ref_id = f"KAH-{now.strftime('%Y%m%d')}-{secrets.token_hex(2).upper()}"
        record = {
            "id": ref_id,
            "submittedAt": now.isoformat(),
            "name": name,
            "company": company,
            "email": email,
            "phone": phone,
            "city": city,
            "service": service,
            "message": message,
            "attachment": (
                {
                    "origName": attachment["orig_name"],
                    "mime": attachment["mime"],
                    "size": attachment["size"],
                }
                if attachment
                else None
            ),
        }

        # Persist FIRST in SQLite + JSONL so slow/offline SMTP never delays or loses a submission
        email_status = "pending" if smtp_configured() else "not_configured"

        try:
            with _db_lock:
                conn = sqlite3.connect(str(DB_FILE), timeout=10)
                try:
                    conn.execute(
                        """
                        INSERT INTO enquiries (
                            id, submitted_at, submitted_ts, name, company, email, phone,
                            city, service, message, attachment_orig_name, attachment_stored_name,
                            attachment_mime, attachment_size, email_status, dedupe_hash, client_ip
                        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            ref_id,
                            now.isoformat(),
                            now_ts,
                            name,
                            company,
                            email,
                            phone,
                            city,
                            service,
                            message,
                            attachment["orig_name"] if attachment else None,
                            attachment["stored_name"] if attachment else None,
                            attachment["mime"] if attachment else None,
                            attachment["size"] if attachment else None,
                            email_status,
                            dedupe_hash,
                            client_ip,
                        ),
                    )
                    conn.commit()
                finally:
                    conn.close()

            # Preserve JSONL append backup
            DATA_DIR.mkdir(parents=True, exist_ok=True)
            with ENQUIRIES_FILE.open("a", encoding="utf-8") as fh:
                fh.write(json.dumps({**record, "emailStatus": email_status}, ensure_ascii=False) + "\n")
        except Exception as exc:
            log_event("ERROR", f"Database write failed for {ref_id}: {exc}")
            if attachment and attachment["path"].is_file():
                attachment["path"].unlink(missing_ok=True)
            self.send_json(500, {"ok": False, "error": "Unable to save enquiry. Please call +966 56 316 7899."})
            return

        # Attempt SMTP notification after durable save and update status if sent/failed
        if smtp_configured():
            _, email_status = send_smtp_notification(record, attachment)
            try:
                with _db_lock:
                    conn = sqlite3.connect(str(DB_FILE), timeout=10)
                    try:
                        conn.execute("UPDATE enquiries SET email_status = ? WHERE id = ?", (email_status, ref_id))
                        conn.commit()
                    finally:
                        conn.close()
            except Exception as exc:
                log_event("ERROR", f"Failed to update email_status for {ref_id}: {exc}")

        log_event(
            "INFO",
            f"QUOTE SAVED {ref_id} | {company} | {city} | {service} | att={'yes' if attachment else 'no'} | smtp={email_status}",
        )

        self.send_json(201, {
            "ok": True,
            "id": ref_id,
            "saved": True,
            "attachmentSaved": bool(attachment),
            "message": f"Thank you. Your enquiry (Ref: {ref_id}) has been received by our engineering team.",
        })

    def log_message(self, fmt, *args):
        print(f"[HTTP] {self.address_string()} - {fmt % args}", flush=True)


def main():
    init_db()
    port = int(os.environ.get("PORT", "8000"))
    mimetypes.add_type("application/javascript", ".js")
    mimetypes.add_type("image/svg+xml", ".svg")
    server = ThreadingHTTPServer(("0.0.0.0", port), CorporateHandler)
    log_event("INFO", f"Khubra Al Hawa server listening on http://localhost:{port} (SQLite ready, SMTP configured: {smtp_configured()})")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        log_event("INFO", "Shutting down server...")
        server.server_close()


if __name__ == "__main__":
    main()
