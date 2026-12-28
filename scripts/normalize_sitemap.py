#!/usr/bin/env python3
"""Rewrite Franklin's sitemap: clean URLs only, without pages that just redirect.

The same list is written to two files. Search Console can keep reporting "Couldn't fetch" for a
valid sitemap; submitting the same content under another name is the usual way to get it read.
"""
from __future__ import annotations

import re
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree
from xml.sax.saxutils import escape

SITE = Path(__file__).resolve().parent.parent / '__site'
NAMESPACE = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
NAMES = ('sitemap.xml', 'sitemap-pages.xml')


def is_redirect(address: str) -> bool:
    page = SITE / urlsplit(address).path.strip('/') / 'index.html'
    return page.is_file() and bool(re.search(r'http-equiv="?refresh', page.read_text(encoding='utf-8')))


tree = ElementTree.parse(SITE / 'sitemap.xml')
addresses = sorted({re.sub(r'index\.html$', '', (loc.text or '').strip()) for loc in tree.iter(NAMESPACE + 'loc')})
pages = [address for address in addresses if address and not is_redirect(address)]
# Franklin's lastmod is the build date for every page, so it says nothing: leave it out.
document = ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + ''.join(f'  <url><loc>{escape(address)}</loc></url>\n' for address in pages)
            + '</urlset>\n')
for name in NAMES:
    (SITE / name).write_text(document, encoding='utf-8')
print(f'Sitemap: {len(pages)} pages, {len(addresses) - len(pages)} redirects left out.')
