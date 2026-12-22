"""Ensure source HTML, metadata and accessible labels have English copy."""
import json
import re
from html.parser import HTMLParser
from pathlib import Path

shared = json.loads(Path("i18n/en.json").read_text())
emergency = json.loads(Path("i18n/emergency.en.json").read_text())
missing = set()


class Coverage(HTMLParser):
    skip = False

    def check(self, text):
        key = " ".join(text.split())
        if re.search("[a-zA-Záéíóúñ]", key) and not catalog.get(key):
            missing.add(key)

    def handle_starttag(self, tag, attrs):
        self.skip = tag in ("script", "style")
        for name, value in attrs:
            if name in ("title", "aria-label", "alt", "placeholder", "aria-description") or (
                tag == "meta" and name == "content" and dict(attrs).get("name") != "viewport"
            ):
                self.check(value)

    def handle_endtag(self, tag):
        self.skip = False

    def handle_data(self, data):
        if not self.skip:
            self.check(data)


for folder in (".", "pages", "legal"):
    for page in Path(folder).glob("*.html"):
        catalog = {**shared, **emergency} if page.name == "emergencias.html" else shared
        Coverage().feed(page.read_text())

if missing:
    raise SystemExit("Missing translations:\n" + "\n".join(sorted(missing)))
print("HTML translation coverage OK")
