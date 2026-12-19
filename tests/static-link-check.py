from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse, unquote, urljoin
import re

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://www.dynexal.com"

class Collector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.ids = []
        self.title = ""
        self.h1 = 0
        self.meta_description = False
        self.noindex = False
        self.in_title = False
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in {"a", "link"} and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag in {"script", "img", "iframe", "source"} and attrs.get("src"):
            self.links.append(attrs["src"])
        if attrs.get("id"):
            self.ids.append(attrs["id"])
        if tag == "h1":
            self.h1 += 1
        if tag == "meta":
            name = attrs.get("name", "").lower()
            if name == "description" and attrs.get("content", "").strip():
                self.meta_description = True
            if name == "robots" and "noindex" in attrs.get("content", "").lower():
                self.noindex = True
        if tag == "title":
            self.in_title = True
    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
    def handle_data(self, data):
        if self.in_title:
            self.title += data

html_files = sorted(
    p for p in ROOT.rglob("*.html")
    if ".git" not in p.parts and "node_modules" not in p.parts and p.name != "404.html"
)
errors = []
checked_links = 0

for page in html_files:
    parser = Collector()
    page_text = page.read_text(encoding="utf-8", errors="replace")
    parser.feed(page_text)
    if '<nav class="nav"' in page_text and not re.search(r"""<script[^>]*src=["'][^"']*script[.]js[?]v=20261211-global-nav5["']""", page_text, re.I):
        errors.append(f"Navigation: stale or missing shared script version in {page.relative_to(ROOT)}")

    # Utility/admin pages marked noindex are not public SEO landing pages.
    if not parser.noindex:
        if not parser.title.strip():
            errors.append(f"SEO: missing <title> in {page.relative_to(ROOT)}")
        # A homepage carousel may contain multiple slide headings; require a real H1.
        if parser.h1 < 1:
            errors.append(f"SEO: missing <h1> in {page.relative_to(ROOT)}")
        if not parser.meta_description:
            errors.append(f"SEO: missing meta description in {page.relative_to(ROOT)}")

    duplicates = sorted({x for x in parser.ids if parser.ids.count(x) > 1})
    if duplicates:
        errors.append(f"HTML: duplicate id(s) in {page.relative_to(ROOT)}: {', '.join(duplicates)}")

    for raw in parser.links:
        raw = raw.strip()
        if not raw or raw.startswith(("#", "mailto:", "tel:", "javascript:", "data:")):
            continue
        parsed = urlparse(raw)
        if parsed.scheme and parsed.scheme not in {"http", "https"}:
            continue
        if parsed.netloc and parsed.netloc.lower() not in {"www.dynexal.com", "dynexal.com"}:
            continue

        page_url = BASE + "/" + page.relative_to(ROOT).as_posix()
        resolved = urlparse(urljoin(page_url, raw))
        target_path = unquote(resolved.path).lstrip("/")
        if target_path:
            target = (ROOT / target_path).resolve()
            if target.is_dir():
                target = target / "index.html"
            try:
                target.relative_to(ROOT.resolve())
            except ValueError:
                errors.append(f"PATH ESCAPES SITE ROOT: {page.relative_to(ROOT)} -> {raw}")
                continue
            if not target.exists():
                errors.append(f"BROKEN LINK: {page.relative_to(ROOT)} -> {raw}")
        checked_links += 1

sitemap = ROOT / "sitemap.xml"
if not sitemap.exists() or sitemap.stat().st_size == 0:
    errors.append("SEO: sitemap.xml is missing or empty")
else:
    sitemap_text = sitemap.read_text(encoding="utf-8", errors="replace")
    sitemap_urls = set(re.findall(r"<loc>(https://www\.dynexal\.com/[^<]*)</loc>", sitemap_text))
    expected = set()
    for page in html_files:
        parser = Collector()
        parser.feed(page.read_text(encoding="utf-8", errors="replace"))
        if parser.noindex:
            continue
        rel = page.relative_to(ROOT).as_posix()
        canonical_match = re.search(r"""<link[^>]+rel=["\']canonical["\'][^>]+href=["\']([^"\']+)["\']""", page_text, re.I)
        expected_url = canonical_match.group(1).strip() if canonical_match else (BASE + "/" if rel == "index.html" else BASE + "/" + rel)
        expected.add(expected_url)
    missing = sorted(expected - sitemap_urls)
    if missing:
        errors.append("SEO: sitemap missing public HTML URL(s): " + ", ".join(missing[:10]))
    private_urls = set()
    for page in html_files:
        parser = Collector()
        parser.feed(page.read_text(encoding="utf-8", errors="replace"))
        if parser.noindex:
            rel = page.relative_to(ROOT).as_posix()
            private_urls.add(BASE + "/" if rel == "index.html" else BASE + "/" + rel)
    leaked = sorted(private_urls & sitemap_urls)
    if leaked:
        errors.append("SEO: noindex page(s) must not appear in sitemap: " + ", ".join(leaked[:10]))

print(f"Static audit: {len(html_files)} HTML pages, {checked_links} links inspected.")
if errors:
    print("\nFAILURES:")
    print("\n".join(f"- {e}" for e in errors))
    raise SystemExit(1)
print("Static audit PASSED: no broken local links, duplicate IDs, or basic SEO omissions detected.")
