#!/usr/bin/env python3
"""le-secret.html is the page the ads land on, so its CSS and shared scripts are
written into the page itself. Run this after editing klima.css, site.js,
candle.js or festive-edition.js."""
import pathlib, re

root = pathlib.Path(__file__).resolve().parents[2]
read = lambda n: (root / n).read_text(encoding="utf-8")

css = re.sub(r"/\*.*?\*/", "", read("klima.css"), flags=re.S)
css = "\n".join(line.strip() for line in css.splitlines() if line.strip())

page = read("le-secret.html")
for tag, body in (
    ("css", "<style>\n" + css + "\n</style>"),
    ("candle", "<script>\n" + read("candle.js").strip() + "\n</script>"),
    ("js", "<script>\n" + read("site.js").strip() + "\n</script>\n<script>\n" + read("festive-edition.js").strip() + "\n</script>"),
):
    start, end = f"<!-- inline:{tag} -->", f"<!-- /inline:{tag} -->"
    assert start in page and end in page, f"missing {tag} markers"
    page = page[: page.index(start) + len(start)] + "\n" + body + "\n" + page[page.index(end) :]
(root / "le-secret.html").write_text(page, encoding="utf-8")
