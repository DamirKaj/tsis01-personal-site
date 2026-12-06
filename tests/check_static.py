"""Static checks: translation key parity, empty values, i18n keys used in HTML,
internal links, alt text, lang/charset. Run: python tests/check_static.py"""
import json, re, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
LANGS = ["kk", "ru", "en"]
fails = []
dicts = {l: json.loads((ROOT / "lang" / f"{l}.json").read_text(encoding="utf-8")) for l in LANGS}

# T-S1: identical key sets in all languages
base = set(dicts["ru"])
for l in LANGS:
    if set(dicts[l]) != base:
        fails.append(f"key mismatch in {l}: {sorted(set(dicts[l]) ^ base)}")
# T-S2: no empty translations; KZ differs from RU for non-trivial strings
for l in LANGS:
    for k, v in dicts[l].items():
        if not v.strip():
            fails.append(f"empty value {l}:{k}")
same = [k for k in base if dicts["kk"][k] == dicts["ru"][k] and re.search("[а-яА-Я]{4}", dicts["ru"][k])
        and k not in {"sub.stats.name"}]
if same:
    fails.append(f"KZ identical to RU (untranslated?): {same}")
# Kazakh-specific letters present
if not re.search("[әғқңөұүһі]", "".join(dicts["kk"].values())):
    fails.append("no Kazakh-specific letters in kk.json")

pages = sorted(ROOT.glob("*.html"))
for p in pages:
    html = p.read_text(encoding="utf-8")
    # T-S3: every data-i18n key exists
    for key in re.findall(r'data-i18n="([^"]+)"', html) + re.findall(r'data-i18n-attr="[^:"]+:([^"]+)"', html):
        if key not in base:
            fails.append(f"{p.name}: unknown key {key}")
    # T-S4: internal links resolve
    for href in re.findall(r'href="([^"#?]+\.html)', html):
        if not (ROOT / href.lstrip("/")).exists():
            fails.append(f"{p.name}: broken link {href}")
    # T-S5: images have alt
    for img in re.findall(r"<img\b[^>]*>", html):
        if "alt=" not in img:
            fails.append(f"{p.name}: img without alt")
    # T-S6: lang + UTF-8 + title + one h1
    if '<html lang="' not in html or '<meta charset="UTF-8">' not in html:
        fails.append(f"{p.name}: missing lang or charset")
    if html.count("<h1") != 1:
        fails.append(f"{p.name}: expected exactly one <h1>")
    # T-S7: external links in new tabs are safe
    for a in re.findall(r'<a [^>]*target="_blank"[^>]*>', html):
        if "noopener" not in a:
            fails.append(f"{p.name}: target=_blank without noopener")
# T-S9: shared header/footer identical on all pages; exactly one aria-current pointing to itself
def chrome(html):
    parts = re.findall(r"<header.*?</header>|<footer.*?</footer>", html, re.S)
    return re.sub(r' aria-current="page"', "", "".join(parts))
ref = None
for p in pages:
    html = p.read_text(encoding="utf-8")
    c = chrome(html)
    ref = ref or c
    if c != ref:
        fails.append(f"{p.name}: header/footer differ from other pages")
    cur = re.findall(r'<a href="([^"]+)"[^>]*aria-current="page"', html)
    if p.name == "404.html":
        if cur: fails.append("404.html: should not mark a current page")
    elif cur != [p.name]:
        fails.append(f"{p.name}: aria-current {cur}")
# T-S8: no secrets / private data patterns in the repo
for f in ROOT.rglob("*"):
    if f.is_file() and f.suffix in {".html", ".js", ".json", ".css", ".md"} and "tests" not in f.parts:
        txt = f.read_text(encoding="utf-8", errors="ignore")
        if re.search(r"(password|passwd|api[_-]?key|secret)\s*[:=]", txt, re.I):
            fails.append(f"possible secret in {f.relative_to(ROOT)}")
        if re.search(r"\+?7[\s-]?\(?7\d{2}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}", txt):
            fails.append(f"phone-like number in {f.relative_to(ROOT)}")

print(f"pages: {len(pages)}, keys: {len(base)}")
if fails:
    print("FAIL"); [print(" -", x) for x in fails]; sys.exit(1)
print("PASS: all static checks")
