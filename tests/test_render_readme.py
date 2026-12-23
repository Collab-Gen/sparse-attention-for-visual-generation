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
        self.assertEqual(len(profiles), 105)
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
        # Section V cites WorldKV for conditioning and mandatory context.
        self.assertEqual(profiles["arxiv:2605.22718"]["survey_sections"], ["B1", "B3"])
        self.assertIn("mandatory", profiles["arxiv:2605.22718"]["framework"]["selection"])
        self.assertIn("arxiv:2607.26037", {p["id"] for p in self.papers})  # Wonder remains in the catalog.
        self.assertNotIn("arxiv:2607.26037", profiles)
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
        for page, source in self.docs.items():
            links = re.findall(r"\]\((?!https://|<https://)([^)]+)\)", source)
            links.extend(re.findall(r'(?:href|src)="(?!https://)([^"]+)"', source))
            for href in links:
                with self.subTest(page=page.name, href=href):
                    name, _, anchor = href.partition("#")
                    path = (page.parent / name).resolve() if name else page
                    self.assertTrue(path.is_file(), path)
                    if anchor:
                        headings = re.findall(r"^#+ (.+)$", self.docs[path], re.MULTILINE)
                        headings.extend(re.findall(r"<h1[^>]*>(.*?)</h1>", self.docs[path]))
                        slugs = {re.sub(r"[^a-z0-9 -]", "", t.lower()).replace(" ", "-")
                                 for t in headings}
                        self.assertIn(anchor, slugs)

    def test_shared_navigation_and_folds(self):
        explorer = "https://collab-gen.github.io/sparse-attention-for-visual-generation/"
        for path, doc in self.docs.items():
            filename = path.relative_to(renderer.ROOT).as_posix()
            with self.subTest(page=filename):
                nav = renderer.navigation(filename)
                self.assertIn(nav, doc)
                self.assertEqual(nav.count("&nbsp;·&nbsp;"), 2)
                self.assertEqual(re.findall(r"<(?:strong|a [^>]+)>([^<]+)<", nav),
                                 ["Home", "Profiles", "Code"])
                self.assertEqual(doc.count(f'href="{explorer}"'), 1)
                badge_row = nav
                if filename == "README.md":
                    self.assertNotIn(explorer, nav)
                    badge_row = doc.partition('alt="Download the survey PDF"')[2].partition("</p>")[0]
                self.assertIn(f'<a href="{explorer}"><img height="22" alt="Interactive Explorer" ',
                              badge_row)
                current = [label for label, target in renderer.NAVIGATION if filename == target]
                self.assertEqual(re.findall(r"<strong>([^<]+)</strong>", nav), current)
                self.assertIn("[↑ Back to top]", doc)
                self.assertEqual(doc.count("<details"), doc.count("</details>"))
                self.assertEqual(doc.count("<details"), doc.count("<summary>"))
                if filename.startswith("docs/"):
                    self.assertIn("<details", doc)

    def test_survey_bibtex(self):
        citation = self.home.split("```bibtex\n", 1)[1].split("\n```", 1)[0]
        self.assertTrue(citation.startswith("@misc{zhang2026savg,"))
        self.assertRegex(citation, r"(?m)^\s*doi\s*=\s*\{10\.48550/arXiv\.2611\.21029\}")
        self.assertRegex(citation, r"(?m)^\s*url\s*=\s*\{https://arxiv\.org/abs/2611\.21029\}")

    def test_homepage_overview(self):
        before, index, papers = self.home.partition("## Table of contents\n")
        self.assertTrue(index)
        self.assertNotIn("<details", self.home)
        self.assertIn("[Browse papers](#table-of-contents)", before)
        self.assertIn("(docs/framework.md#survey-reading-index)", before)
        for query in ("sort=new", "tab=patterns", "tab=benchmarks"):
            self.assertIn(f"/?{query})", before)
        self.assertEqual(re.findall(r"\]\(assets/([^)]+)\)", before), [
            "sparse-attention-timeline.png", "framework-4plus1plus3.png", "support-patterns.png"
        ])
        self.assertNotIn("](assets/", papers)
        self.assertNotIn("## Recent papers", self.home)
        self.assertNotIn("## Method summaries", self.home)

    def test_compact_comparison_tables(self):
        for page, headings in (
            (self.docs[renderer.DOCS / "framework.md"], ["§V"]),
            (self.guide, ["Unit", "Support", "Method"]),
        ):
            for heading in headings:
                headers = [line for line in page.splitlines() if line.startswith(f"| {heading} |")]
                self.assertTrue(headers)
                for header in headers:
                    self.assertEqual(header.count("|"), 3, header)

    def test_profiles_survey_index(self):
        profiles = self.docs[renderer.DOCS / "framework.md"]
        index = profiles.split("## Survey reading index\n", 1)[1].split("## Support construction", 1)[0]
        self.assertNotIn("## Survey reading index", self.home)
        self.assertNotIn("](", index)
        for key, title in self.taxonomy["survey_sections"].items():
            with self.subTest(section=key):
                expected = sorted((p["method"] for p in self.papers
                                   if key in p.get("survey_sections", [])), key=str.casefold)
                self.assertIn(f"**V-{key} · {title}**\n\n{', '.join(expected)}\n", index)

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
                paper = renderer.link(p["method"], renderer.paper_url(p))
                code = renderer.link("Code", p["code"]["url"])
                self.assertIn(f"{paper} · {code}<br>", section)

    def test_homepage_papers_by_topic(self):
        blocks = {m["name"]: m["body"] for m in renderer.BLOCK.finditer(self.home)}
        bibliography = blocks["bibliography"]
        self.assertNotIn("<details", bibliography)
        self.assertEqual(bibliography.count("\n- "), len(self.papers))
        ordered = sorted(self.papers, key=lambda p: (p["first_public"], p["id"]), reverse=True)
        areas = re.split(r"^## (.+)$", bibliography, flags=re.MULTILINE)
        self.assertEqual(areas[1::2], [f"{i}. {name}" for i, name in enumerate(renderer.HOME_TOPICS, 1)])
        for name, body in zip(areas[1::2], areas[2::2]):
            count = body.count("\n- ")
            self.assertIn(f"**{renderer.heading_link(name)}** · {count} papers", blocks["topics"])
            for title in re.findall(r"^### (.+)$", body, re.MULTILINE):
                self.assertIn(renderer.heading_link(title), blocks["topics"])
            for title in re.findall(r"^#### (.+)$", body, re.MULTILINE):
                self.assertIn(renderer.heading_link(title), body)

        # Only leaf headings have paper rows. Compare every row in release order.
        leaves = {}
        for topics in renderer.HOME_TOPICS.values():
            for title, topic in topics.items():
                leaves.update(topic if isinstance(topic, dict) else {title: topic})
        for title, key in leaves.items():
            with self.subTest(topic=title):
                expected = [p for p in ordered if renderer.homepage_topic(p) == key]
                section = bibliography.split(f"### {title}\n", 1)[1].split("\n##", 1)[0]
                rows = [line for line in section.splitlines() if line.startswith("- ")]
                self.assertEqual(len(rows), len(expected))
                for p, row in zip(expected, rows):
                    self.assertIn(renderer.link(p["title"], renderer.paper_url(p)), row)
                    self.assertIn(renderer.venue(p), row)
                    if "code" in p:
                        self.assertIn(renderer.link("Code", p["code"]["url"]), row)
                    elif "project" in p:
                        self.assertIn(renderer.link("Project", p["project"]), row)

    def test_homepage_classification(self):
        topics = renderer.HOME_TOPICS["Sparse attention mechanisms"]
        for p in self.papers:
            key = renderer.homepage_topic(p)
            if p["sections"]:
                self.assertEqual(key, p["sections"][0])
            if key.startswith("mechanism-") and "support" in p:
                self.assertIn(key, topics[p["support"].capitalize() + " support"].values())
        benchmarks = [p["method"] for p in self.papers if renderer.homepage_topic(p) == "benchmarks"]
        self.assertCountEqual(benchmarks, renderer.HOME_BENCHMARKS)
        self.assertIn("EditVerse", benchmarks)
        self.assertNotIn("HunyuanVideo", benchmarks)

    def test_profile_summaries(self):
        profiles = self.docs[renderer.DOCS / "framework.md"]
        support = profiles.split("## Support construction\n", 1)[1].split("## Auxiliary mechanisms", 1)[0]
        for p in self.papers:
            if "framework" in p:
                expected = (f"{renderer.link(p['method'], renderer.paper_url(p))} · {renderer.venue(p)} · "
                            f"{p['support']} / {p['training']}<br>{renderer.cell(p['summary'])}<br>")
                self.assertEqual(support.count(expected), 1, p["method"])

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
            renderer.render_documents(self.home.replace("END PAPERS: topics", "END PAPERS: stats"), self.guide)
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
        for field in ("CLEAR", "Radius of 32 tokens", "Sparsity 56.23%", "Model FLOPs reduction 2.04×",
                      "End-to-end speedup **0.37×**", "ΔVBench -0.3 pp"):
            self.assertIn(field, lines[-1])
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
