"""Run python3 cooperation/build.py before pinning the new commit in Tilda."""
from pathlib import Path
import json

root = Path(__file__).resolve().parent
def read(name):
    return (root / name).read_text(encoding="utf-8")

js = read("cooperation.js")
css = read("cooperation.css")
html = read("cooperation.html")
assert html.count("<h1 ") == 1 and "@r" not in css
assert html.count('class="mc-tile"') == 5
for marker, value in [("template", html), ("styles", css)]:
    tag = "/* " + marker + " */''"
    assert js.count(tag) == 1
    js = js.replace(tag, json.dumps(value, ensure_ascii=False))
(root / "page.js").write_bytes(js.encode("utf-8"))

