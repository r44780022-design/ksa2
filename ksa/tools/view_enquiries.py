#!/usr/bin/env python3
"""
Local CLI viewer for Khubra Al Hawa Co. recorded enquiries (../data/enquiries.db).
Keeps customer data off public HTTP routes.

Usage:
  python3 tools/view_enquiries.py             # Print latest 25 recorded enquiries
  python3 tools/view_enquiries.py --limit 100 # Print latest 100 enquiries
  python3 tools/view_enquiries.py --csv       # Export all enquiries as CSV to stdout
"""
from __future__ import annotations

import argparse
import csv
import sqlite3
import sys
from pathlib import Path

DB_FILE = Path(__file__).resolve().parent.parent / "data" / "enquiries.db"

COLS = (
    "id",
    "submitted_at",
    "name",
    "company",
    "email",
    "phone",
    "city",
    "service",
    "message",
    "email_status",
)


def main() -> int:
    parser = argparse.ArgumentParser(description="View recorded website enquiries from SQLite.")
    parser.add_argument("--limit", type=int, default=25, help="Maximum rows to show (default: 25)")
    parser.add_argument("--csv", action="store_true", help="Output CSV instead of formatted text")
    args = parser.parse_args()

    if not DB_FILE.is_file():
        print(f"No enquiry database found at {DB_FILE}")
        return 1

    conn = sqlite3.connect(str(DB_FILE), timeout=5)
    try:
        rows = conn.execute(
            f"SELECT {', '.join(COLS)} FROM enquiries ORDER BY submitted_ts DESC LIMIT ?",
            (max(1, args.limit),),
        ).fetchall()
    finally:
        conn.close()

    if args.csv:
        writer = csv.writer(sys.stdout)
        writer.writerow(COLS)
        writer.writerows(rows)
        return 0

    print(f"Recorded enquiries ({len(rows)} shown) — {DB_FILE}")
    print("-" * 72)
    if not rows:
        print("No submissions recorded yet.")
        return 0

    for r in rows:
        rec = dict(zip(COLS, r))
        print(f"Ref: {rec['id']}  |  {rec['submitted_at']}  |  Email status: {rec['email_status']}")
        print(f"  Name:    {rec['name']} ({rec['company']})")
        print(f"  Contact: {rec['email']}  |  {rec['phone'] or 'N/A'}  |  City: {rec['city']}")
        print(f"  Service: {rec['service']}")
        print(f"  Message: {rec['message']}")
        print("-" * 72)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
