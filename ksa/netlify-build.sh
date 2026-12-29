#!/bin/sh
set -eu

rm -rf dist
mkdir -p dist

# Copy only active HTML pages (exclude retired redirects hse-quality.html & prequalification.html)
for f in ./*.html; do
  base="$(basename "$f")"
  case "$base" in
    hse-quality.html|prequalification.html)
      continue
      ;;
  esac
  cp "$f" dist/
done

cp main.js i18n-ar.js robots.txt sitemap.xml _redirects dist/

# Safely minify CSS into dist/styles.css while keeping source styles.css readable
python3 - <<'PY'
import re, pathlib
src = pathlib.Path("styles.css").read_text(encoding="utf-8")
# Remove /* ... */ comments outside quoted strings
out = []
i, n = 0, len(src)
in_q = None
while i < n:
    ch = src[i]
    if in_q:
        out.append(ch)
        if ch == "\\" and i + 1 < n:
            out.append(src[i + 1])
            i += 2
            continue
        if ch == in_q:
            in_q = None
        i += 1
        continue
    if ch in ("'", '"'):
        in_q = ch
        out.append(ch)
        i += 1
        continue
    if ch == "/" and i + 1 < n and src[i + 1] == "*":
        end = src.find("*/", i + 2)
        if end == -1:
            break
        i = end + 2
        continue
    out.append(ch)
    i += 1

css = "".join(out)
# Collapse whitespace safely (preserving calc() +/- spaces and media query "and (")
css = re.sub(r'[ \t\r\n]+', ' ', css)
css = re.sub(r'\s*([{};,])\s*', r'\1', css)
css = css.replace(";}", "}")
css = css.strip()
assert len(css) > 10000, "Minified CSS unexpectedly small"
pathlib.Path("dist/styles.css").write_text(css + "\n", encoding="utf-8")
print(f"Minified dist/styles.css: {len(src)} -> {len(css)} bytes ({(1 - len(css)/len(src))*100:.1f}% smaller)")
PY

cp -R assets dist/assets
