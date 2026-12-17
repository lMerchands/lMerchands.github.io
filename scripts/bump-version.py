#!/usr/bin/env python3
"""Set one cache-busting version on every local css/ and js/ link of every page.

Usage:
    python3 -I scripts/bump-version.py            # version = current UTC time, YYYYMMDDHHMM
    python3 -I scripts/bump-version.py 202612171530

Exits with status 1 (and writes nothing) if a page links a css/ or js/ file without `?v=`,
so a new link cannot be forgotten. Standard library only.
"""
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP_DIRS = {"node_modules", "assets"}

# href="css/site.css?v=1", src="../js/main.js", also with single quotes.
LINK = re.compile(r"""(?P<head>\b(?:href|src)=(?P<q>["']))(?P<path>(?:\.\./|\./)*(?:css|js)/[^"'?#\s]+\.(?:css|js))(?P<query>\?[^"'#]*)?(?P<tail>#[^"']*)?(?P=q)""")
VERSIONED = re.compile(r"(?:^|&)v=")


def pages():
    for p in sorted(ROOT.rglob("*.html")):
        rel = p.relative_to(ROOT)
        if any(part.startswith(".") or part in SKIP_DIRS for part in rel.parts[:-1]):
            continue
        yield p


def main(argv):
    if len(argv) > 2:
        print("usage: bump-version.py [version]", file=sys.stderr)
        return 2
    version = argv[1] if len(argv) == 2 else datetime.now(timezone.utc).strftime("%Y%m%d%H%M")
    if not re.fullmatch(r"[A-Za-z0-9._-]+", version):
        print(f"invalid version {version!r}: use letters, digits, '.', '_' or '-'", file=sys.stderr)
        return 2

    updates = {}
    missing = []
    for page in pages():
        text = page.read_text(encoding="utf-8")
        found = 0

        def repl(m):
            nonlocal found
            found += 1
            query = m.group("query") or ""
            if not VERSIONED.search(query.lstrip("?")):
                missing.append(f"{page.relative_to(ROOT)}: {m.group('path')}")
                return m.group(0)
            return f"{m.group('head')}{m.group('path')}?v={version}{m.group('tail') or ''}{m.group('q')}"

        new = LINK.sub(repl, text)
        if found and new != text:
            updates[page] = new

    if missing:
        print("asset links without ?v= (add `?v=0` to each, then run again):", file=sys.stderr)
        for line in missing:
            print(f"  {line}", file=sys.stderr)
        return 1

    for page, new in updates.items():
        page.write_text(new, encoding="utf-8")
        print(f"updated {page.relative_to(ROOT)}")
    if not updates:
        print("no files needed changes")
    print(f"version: {version}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
