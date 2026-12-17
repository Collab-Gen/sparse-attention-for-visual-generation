"""Regression checks for catalog and HunyuanVideo table generation."""

import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

from scripts import render_readme as renderer


class ReadmeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.home = renderer.README.read_text(encoding="utf-8")
        cls.guide = renderer.GUIDE.read_text(encoding="utf-8")
        cls.docs = renderer.render_documents(cls.home, cls.guide)
        cls.papers = json.loads(renderer.CATALOG.read_text(encoding="utf-8"))
        cls.taxonomy = json.loads(renderer.TAXONOMY.read_text(encoding="utf-8"))

    def test_generated_pages_are_current(self):
        for path, content in self.docs.items():
            with self.subTest(page=path.name):
                self.assertEqual(path.read_text(encoding="utf-8"), content)

    def test_check_detects_stale_and_missing_files_without_rewriting(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            for name in ("data", "docs", "scripts"):
                shutil.copytree(renderer.ROOT / name, root / name)
            shutil.copy(renderer.README, root)
            stale = root / "docs" / "papers.md"
            missing = root / "docs" / "framework.md"
            stale.write_text("stale", encoding="utf-8")
            missing.unlink()
            command = [sys.executable, str(root / "scripts" / "render_readme.py")]
            check = subprocess.run(command + ["--check"], capture_output=True, text=True)
            self.assertEqual(check.returncode, 1)
            self.assertIn("papers.md", check.stderr)
            self.assertIn("framework.md", check.stderr)
            self.assertEqual(stale.read_text(encoding="utf-8"), "stale")
            self.assertFalse(missing.exists())
            subprocess.run(command, check=True)
            subprocess.run(command + ["--check"], check=True)

    def test_index_coverage(self):
        profiles = [p for p in self.papers if "framework" in p]
        self.assertEqual(len(profiles), 106)
        self.assertEqual(sum(len(p["survey_sections"]) for p in profiles), 195)
        self.assertEqual(len(self.taxonomy["survey_sections"]), 12)
        catalog = self.docs[renderer.DOCS / "papers.md"]
        implementations = self.docs[renderer.DOCS / "implementations.md"]
        for p in self.papers:
            with self.subTest(paper=p["id"]):
                url = renderer.paper_url(p)
                self.assertIn(renderer.link(p["title"], url), catalog)
                self.assertEqual(renderer.link(p["method"], url) in implementations, "code" in p)

    def test_survey_citations_and_profiles(self):
        profiles = {p["id"]: p for p in self.papers if "framework" in p}
        self.assertEqual(profiles["arxiv:2607.26037"]["survey_sections"], ["B3"])  # Wonder
        self.assertEqual(profiles["arxiv:2605.22718"]["survey_sections"], ["B1"])  # WorldKV
        for identifier, paper in profiles.items():
            with self.subTest(paper=identifier):
                self.assertTrue(paper["sections"], "Missing reading guide topic")
                if any(section.startswith("B") for section in paper["survey_sections"]):
                    self.assertIn(paper["support"], ("dynamic", "multiple"))

        elastic = profiles["arxiv:2605.15684"]
        self.assertIn("top-k", elastic["framework"]["selection"])
        for identifier in ("arxiv:2602.13515", "arxiv:2605.23445"):
            self.assertIn("pooling", profiles[identifier]["framework"]["evidence"])
        self.assertIn("output-reuse", profiles["arxiv:2411.17178"]["framework"]["auxiliary"])
        self.assertCountEqual(profiles["arxiv:2603.05503"]["framework"]["source"],
                              ["structural", "calibration"])

    def test_shared_code_labels(self):
        labels = {}
        for paper in self.papers:
            if "code" in paper:
                code = paper["code"]
                self.assertEqual(labels.setdefault(code["url"], code["label"]),
                                 code["label"], code["url"])

    def test_reference_definitions_are_page_local(self):
        for page in (self.home, self.guide):
            used = set(renderer.PAPER_REFERENCE.findall(page))
            defined = re.findall(r"^\[paper:([^\]]+)\]:", page, re.MULTILINE)
            self.assertCountEqual(used, defined)

    def test_local_links_and_images(self):
        documents = dict(self.docs)
        contribution = renderer.ROOT / "CONTRIBUTING.md"
        documents[contribution] = contribution.read_text(encoding="utf-8")
        for page, source in documents.items():
            links = re.findall(r"\]\((?!https://|<https://)([^)]+)\)", source)
            links.extend(re.findall(r'(?:href|src)="(?!https://)([^"]+)"', source))
            for href in links:
                with self.subTest(page=page.name, href=href):
                    name, _, anchor = href.partition("#")
                    path = (page.parent / name).resolve() if name else page
                    self.assertTrue(path.is_file(), path)
                    if anchor:
                        headings = re.findall(r"^#+ (.+)$", documents[path], re.MULTILINE)
                        headings.extend(re.findall(r"<h1[^>]*>(.*?)</h1>", documents[path]))
                        slugs = {re.sub(r"[^a-z0-9 -]", "", t.lower()).replace(" ", "-")
                                 for t in headings}
                        self.assertIn(anchor, slugs)

    def test_shared_navigation_and_folds(self):
        for label, filename in renderer.NAVIGATION:
            with self.subTest(page=filename):
                path = renderer.ROOT / filename
                doc = path.read_text(encoding="utf-8")
                self.assertIn(renderer.navigation(filename), doc)
                self.assertIn(f"<strong>{label}</strong>", doc)
                self.assertIn("[↑ Back to top]", doc)
                self.assertEqual(doc.count("<details"), doc.count("</details>"))
                self.assertEqual(doc.count("<details"), doc.count("<summary>"))
                if filename.startswith("docs/"):
                    self.assertIn("<details", doc)

    def test_stats_and_code_navigation(self):
        releases = [p for p in self.papers if "code" in p]
        for count, label in ((len(self.papers), "papers"),
                             (sum("framework" in p for p in self.papers), "core profiles"),
                             (len(releases), "papers with official code")):
            self.assertIn(f'alt="{count} {label}"', self.home)
        doc = self.docs[renderer.DOCS / "implementations.md"]
        for scope, title in renderer.CODE_SCOPES.items():
            group = [p for p in releases if p["code"]["scope"] == scope]
            self.assertIn(f"[{title} ({len(group)})](#", doc)
            section = doc.split("## " + title + "\n", 1)[1].split("\n## ", 1)[0]
            for p in group:
                self.assertIn(renderer.link(p["method"], renderer.paper_url(p)), section)
                self.assertIn(p["code"]["url"], section)

    def test_grouped_tables_preserve_order_and_coverage(self):
        def rows(page):
            return [line for line in page.splitlines() if line.startswith("| ")
                    and re.search(r"\]\(<?https://", line)]

        catalog = self.docs[renderer.DOCS / "papers.md"]
        ordered = sorted(self.papers, key=lambda p: (p["first_public"], p["id"]), reverse=True)
        entries = rows(catalog)
        self.assertEqual(len(entries), len(ordered))
        for p, line in zip(ordered, entries):
            self.assertIn(renderer.link(p["title"], renderer.paper_url(p)), line)
            self.assertIn(renderer.cell(p["summary"]), line)
            self.assertIn(renderer.venue(p), line)
            if "code" in p:
                self.assertIn(p["code"]["url"], line)
        methods = sorted((p for p in ordered if "framework" in p), key=lambda p: p["method"].casefold())
        profiles = self.docs[renderer.DOCS / "framework.md"]
        for index, section in enumerate(profiles.split("## Auxiliary mechanisms and systems")):
            entries = rows(section)
            self.assertEqual(len(entries), len(methods))
            for p, line in zip(methods, entries):
                self.assertIn(renderer.link(p["method"], renderer.paper_url(p)), line)
                dimensions = renderer.DIMENSIONS[4:] if index else renderer.DIMENSIONS[:4]
                for dimension in dimensions:
                    for tag in p["framework"][dimension]:
                        self.assertIn(tag, line)

    def test_strict_profiles(self):
        sample = next(p for p in self.papers if "framework" in p)
        for field, value in (("training", "unknown"), ("support", "training-free"),
                             ("survey_sections", []), ("survey_sections", ["A1", "A1"]),
                             ("survey_sections", ["A9"]), ("framework", {}),
                             ("framework", dict(sample["framework"], selection=["kernel"]))):
            with self.subTest(field=field, value=value), self.assertRaises(ValueError):
                renderer.validate_profile(dict(sample, **{field: value}), self.taxonomy)
        with self.assertRaisesRegex(ValueError, "incomplete"):
            renderer.validate_profile({"id": "test", "support": "static"}, self.taxonomy)

    def test_reject_invalid_metadata(self):
        sample = next(p for p in self.papers if "code" in p)
        for field, value in (("venue", ""), ("summary", "two\nlines"),
                             ("project", "http://example.org"),
                             ("code", dict(sample["code"], scope="coming-soon"))):
            with self.subTest(field=field), patch.object(renderer, "CATALOG") as catalog:
                catalog.read_text.return_value = json.dumps([dict(sample, **{field: value})])
                with self.assertRaises(ValueError):
                    renderer.load_catalog(set(sample["sections"]), self.taxonomy)

    def test_reject_invalid_blocks_and_references(self):
        with self.assertRaisesRegex(ValueError, "markers"):
            renderer.render_documents(self.home.replace("END PAPERS: recent", "END PAPERS: stats"), self.guide)
        with self.assertRaisesRegex(ValueError, "Unknown paper"):
            renderer.render_documents(self.home + "[missing][paper:arxiv:0000.00000]", self.guide)

    def render_rows(self, *rows, papers=None):
        header = renderer.RESULTS.read_text(encoding="utf-8").splitlines()[0]
        if papers is None:
            source = "arxiv:2502.04507"
            papers = {source: {"id": source}}
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "results.csv"
            path.write_text("\n".join((header, *rows)), encoding="utf-8")
            with patch.object(renderer, "RESULTS", path):
                return renderer.render_results(papers)

    def test_doi_source_lookup_and_duplicate_detection_ignore_case(self):
        doi = "doi:10.1234/AbCd"
        sample = dict(self.papers[0], id=doi, sections=[])
        with patch.object(renderer, "CATALOG") as catalog:
            catalog.read_text.return_value = json.dumps([sample])
            papers = renderer.load_catalog(set(), self.taxonomy)
        row = f"Method,Setting,{doi},50,2,1,0"
        lines = self.render_rows(row, papers=papers)
        self.assertIn("https://doi.org/10.1234/AbCd", lines[-1])
        with self.assertRaisesRegex(ValueError, "Duplicate result"):
            self.render_rows(row, row.replace(doi, doi.lower()), papers=papers)

    def test_slowdown_and_measurement_source(self):
        lines = self.render_rows("CLEAR,Radius of 32 tokens,arxiv:2502.04507,56.23,2.04,0.37,-0.3")
        self.assertIn("56.23% | 2.04× | 0.37× | -0.3", lines[-1])
        self.assertIn("https://arxiv.org/abs/2502.04507", lines[-1])

    def test_reject_missing_or_duplicate_configurations(self):
        row = "STA,Smaller window,arxiv:2502.04507,91,5.77,3.53,-2.1"
        for rows in ((), (row, row), (row + ",extra",), (row.rsplit(",", 1)[0],)):
            with self.subTest(rows=rows), self.assertRaises(ValueError):
                self.render_rows(*rows)

    def test_reject_invalid_measurements(self):
        for values in ("101,2,1,0", "50,0,1,0", "50,2,inf,0", "50,2,1,nan"):
            with self.subTest(values=values), self.assertRaises(ValueError):
                self.render_rows(f"STA,Window,arxiv:2502.04507,{values}")

    def test_reject_unknown_source(self):
        with self.assertRaisesRegex(ValueError, "unknown measurement source"):
            self.render_rows("STA,Window,arxiv:0000.00000,50,2,1,0")
