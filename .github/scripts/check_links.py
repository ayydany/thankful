#!/usr/bin/env python3
"""Fail if index.html points to a local file that does not exist."""

import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]


class LocalFiles(HTMLParser):
    def __init__(self):
        super().__init__()
        self.paths = []

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name not in ("src", "href") or not value:
                continue
            url = urlsplit(value)
            if not url.scheme and not url.netloc and url.path:
                self.paths.append(unquote(url.path))


page = LocalFiles()
page.feed((ROOT / "index.html").read_text(encoding="utf-8"))
missing = [path for path in page.paths if not (ROOT / path.lstrip("/")).is_file()]
if missing:
    sys.exit("index.html points to missing files: " + ", ".join(missing))
print(f"All {len(page.paths)} local files in index.html exist.")
