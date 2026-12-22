"""Generate localized HTML only after private routes and links have been filtered."""
import hashlib
import json
import re
import sys
from html import escape
from html.parser import HTMLParser
from pathlib import Path


class Translator(HTMLParser):
    def __init__(self, catalog):
        super().__init__()
        self.catalog = catalog
        self.parts = []
        self.skip = False

    def translate(self, value):
        key = " ".join(value.split())
        if key not in self.catalog:
            return value
        return value.replace(value.strip(), self.catalog[key])

    def handle_starttag(self, tag, attrs):
        self.skip = tag in ("script", "style")
        self.parts.append("<" + tag)
        for name, value in attrs:
            if value is None:
                self.parts.append(" " + name)
                continue
            if tag == "html" and name == "lang":
                value = "en"
            elif (name == "href" and value.startswith("https://wa.me/")) or name in ("title", "alt", "placeholder", "aria-label", "aria-description") or (
                tag == "meta" and name == "content"
            ):
                value = "en_US" if value == "es_UY" else self.translate(value)
            self.parts.append(f' {name}="{escape(value)}"')
        self.parts.append(">")

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        self.parts[-1] = "/>"

    def handle_endtag(self, tag):
        self.skip = False
        self.parts.append(f"</{tag}>")

    def handle_data(self, data):
        self.parts.append(data if self.skip else escape(self.translate(data), quote=False))

    def handle_decl(self, decl):
        self.parts.append(f"<!{decl}>")


def selector(html, lang):
    label, flag, target = ("Switch to English", "🇺🇸", "en") if lang == "es" else ("Cambiar a español", "🇪🇸", "es")
    menu = '<div class="nav-menu">'
    assert html.count(menu) == 1
    button = (
        f'<button type="button" id="languageSwitch" lang="{target}" aria-label="{label}" title="{label}">'
        f'<span aria-hidden="true">{flag}</span> {target.upper()}</button>'
    )
    html = html.replace(menu, button + menu)
    return html.replace("</head>", '<script defer src="/js/language.js"></script></head>')


def build(site):
    # Nginx caches these URLs as immutable for a year, so changing the
    # contents must also change the URL used by every localized page.
    versions = {
        str(path): hashlib.sha256(path.read_bytes()).hexdigest()[:16]
        for kind in ("css", "js")
        for path in Path(kind).rglob(f"*.{kind}")
    }

    def versioned(match):
        return f"{match[0]}?v={versions[match[1]]}"

    shared = Path("i18n/en.json")
    extra = Path("i18n/emergency.en.json")
    active = shared.exists() and extra.exists()
    if active:
        catalog = json.loads(shared.read_text())
        emergency = {**catalog, **json.loads(extra.read_text())}
    for region in ("uy", "international"):
        root = site / region
        for src in list(root.rglob("*.html")):
            html = src.read_text()
            if active:
                translator = Translator(emergency if src.name == "emergencias.html" else catalog)
                translator.feed(html)
                translator.close()
                english = selector("".join(translator.parts), "en")
                html = selector(html, "es")
            else:
                english = html
            for lang, page in (("es", html), ("en", english)):
                dest = root / lang / src.relative_to(root)
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_text(re.sub(
                    r'(?:href|src)="(?:[./]*)((?:css|js)/[\w/-]+\.(?:css|js))(?=")',
                    versioned, page,
                ))
            src.unlink()
    (site / "language.conf").write_text(
        'map $cookie_nico_lang $language { default $default_language; en en; es es; }'
        if active else 'map $host $language { default es; }'
    )


if __name__ == "__main__":
    build(Path(sys.argv[1]))
