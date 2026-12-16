"""Regression checks for catalog and HunyuanVideo table generation."""

from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from scripts import render_readme as renderer


class ReadmeTests(unittest.TestCase):
    def test_checked_in_readme(self):
        source = renderer.README.read_text(encoding="utf-8")
        self.assertEqual(renderer.render_readme(source), source)

    def render_rows(self, *rows):
        header = renderer.RESULTS.read_text(encoding="utf-8").splitlines()[0]
        source = "arxiv:2502.04507"
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "results.csv"
            path.write_text("\n".join((header, *rows)), encoding="utf-8")
            with patch.object(renderer, "RESULTS", path):
                return renderer.render_results({source: {"id": source}})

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
