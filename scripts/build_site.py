"""Build a self-contained paper explorer from the validated survey catalog."""

import argparse
import json
from pathlib import Path

from scripts import render_readme as catalog


def build():
    root = catalog.ROOT
    source = root / "site"
    guide = catalog.GUIDE.read_text(encoding="utf-8")
    sections = catalog.blocks(guide, catalog.GUIDE_BLOCKS)
    taxonomy = json.loads(catalog.TAXONOMY.read_text(encoding="utf-8"))
    records = catalog.load_catalog(sections, taxonomy)
    papers = [dict(p, url=catalog.paper_url(p)) for p in records.values()]
    data = {"papers": papers, "sections": taxonomy["survey_sections"],
            "benchmarks": catalog.load_results(records)}
    page = (source / "index.html").read_text(encoding="utf-8")
    # The artifact also works from file:// and a GitHub Pages project subpath.
    for marker, files in (("/* STYLE */", ("styles.css", "lab.css")),
                          ("/* APP */", ("masks.js", "lab.js", "app.js")),
                          ("<!-- LAB -->", ("lab.html",))):
        page = page.replace(marker, "\n".join((source / f).read_text(encoding="utf-8") for f in files))
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
    return page.replace("<!-- CATALOG -->", payload)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=catalog.ROOT / "_site")
    args = parser.parse_args()
    html = build()
    args.output.mkdir(parents=True, exist_ok=True)
    dest = args.output / "index.html"
    dest.write_text(html, encoding="utf-8")
    print(f"Built {dest}")
