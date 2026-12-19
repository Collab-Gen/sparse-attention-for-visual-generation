"""Check the portable GitHub Pages artifact and its catalog contract."""

import json
import re
import shutil
import subprocess
import unittest
from unittest.mock import patch

from scripts import build_site, render_readme


class ExplorerTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = build_site.build()
        cls.entries = json.loads(render_readme.CATALOG.read_text(encoding="utf-8"))

    @staticmethod
    def payload(page):
        tag = '<script id="data" type="application/json">'
        return json.loads(page.split(tag, 1)[1].split("</script>", 1)[0])

    def test_build_preserves_catalog_and_resolves_sources(self):
        data = self.payload(self.html)
        expected = [dict(p, url=render_readme.paper_url(p)) for p in self.entries]
        self.assertEqual(data["papers"], expected)
        taxonomy = json.loads(render_readme.TAXONOMY.read_text(encoding="utf-8"))
        self.assertEqual(data["sections"], taxonomy["survey_sections"])

    def test_measurements_match_validated_catalog(self):
        rows = self.payload(self.html)["benchmarks"]
        papers = {p["id"]: p for p in self.entries}
        self.assertEqual(rows, render_readme.load_results(papers))
        sources = {row["source_id"] for row in rows}
        self.assertTrue(sources.issubset(papers.keys()))
        for source in sources:
            self.assertGreaterEqual(sum(r["source_id"] == source for r in rows), 2)
        clear = next(r for r in rows if r["method"] == "CLEAR" and r["setting"] == "Radius of 32 tokens")
        self.assertEqual(clear["end_to_end_speedup"], 0.37)

    @unittest.skipUnless(shutil.which("node"), "Node is required to exercise the masks")
    def test_interactive_patterns(self):
        subprocess.run(["node", "tests/test_masks.cjs"], cwd=render_readme.ROOT, check=True)

    def test_portable_html(self):
        for marker in ("/* STYLE */", "/* APP */", "<!-- CATALOG -->", "<!-- LAB -->"):
            self.assertNotIn(marker, self.html)
        self.assertNotRegex(self.html, r'<script[^>]+src=|<link[^>]+stylesheet')
        markup = self.html.split('<script id="data"')[0]
        ids = re.findall(r'\bid="([^"]+)"', markup)
        self.assertEqual(len(ids), len(set(ids)))
        for icon in re.findall(r'<use href="#([^"]+)"', markup):
            self.assertIn(icon, ids)

    def test_text_cannot_end_payload_script(self):
        title = 'A < B </script><script>test()</script>'
        paper = dict(self.entries[0], title=title)
        with patch.object(render_readme, "load_catalog", return_value={"sample": paper}), \
                patch.object(render_readme, "load_results", return_value=[]):
            page = build_site.build()
        self.assertNotIn(title, page)
        self.assertEqual(self.payload(page)["papers"][0]["title"], title)
