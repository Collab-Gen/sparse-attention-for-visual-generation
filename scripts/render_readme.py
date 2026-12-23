#!/usr/bin/env python3
"""Validate the catalog and regenerate the reading guide and paper indexes."""

import argparse
import calendar
import csv
from datetime import date
from itertools import groupby
import json
import math
from pathlib import Path
import posixpath
import re
import sys
import unicodedata
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "data" / "papers.json"
RESULTS = ROOT / "data" / "hunyuanvideo.csv"
TAXONOMY = ROOT / "data" / "taxonomy.json"
DOCS = ROOT / "docs"
GUIDE = DOCS / "guide.md"
HOME_BLOCKS = {"nav", "stats", "topics", "bibliography", "references"}
GUIDE_BLOCKS = {"nav", "featured", "index", "hunyuanvideo", "references"}
DIMENSIONS = ("source", "evidence", "granularity", "selection",
              "auxiliary", "organization", "execution", "dataflow")
README = ROOT / "README.md"
BLOCK = re.compile(
    r"^<!-- BEGIN PAPERS: (?P<name>[a-z0-9-]+) -->\n"
    r"(?P<body>.*?)"
    r"^<!-- END PAPERS: (?P=name) -->$",
    re.MULTILINE | re.DOTALL,
)
PAPER_REFERENCE = re.compile(r"(?<!!)\[[^\[\]\n]+\]\[paper:([^\[\]\s]+)\]")
ARXIV_ID = re.compile(r"arxiv:(\d{4}\.\d{4,5})")
DOI = re.compile(r"doi:(10\.\d{4,9}/[a-z0-9._;()/:+-]+)", re.IGNORECASE)
VENUE_ID = re.compile(r"venue:[a-z0-9]+(?:-[a-z0-9]+)+")
PUBLIC_DATE = re.compile(r"\d{4}-\d{2}(?:-\d{2})?")
SECTION = re.compile(r"(?:mechanism|application|related)-[a-z0-9-]+")
# A heading maps to a catalog topic or to a group of related headings.
HOME_TOPICS = {
    "Sparse attention mechanisms": {
        "Static support": {
            "Structural patterns": "mechanism-structural",
            "Calibrated templates": "mechanism-calibrated",
        },
        "Dynamic support": {
            "Pooling and regional scoring": "mechanism-pooling",
            "Sampling and statistical scoring": "mechanism-sampling",
            "Hashing, clustering and projection": "mechanism-clustering",
            "Learned scoring": "mechanism-learned",
        },
    },
    "Visual generation applications": {
        "Image generation": "application-image",
        "Video generation": {
            "General video generation": "application-video",
            "Long video": "application-long-video",
            "Streaming": "application-streaming",
            "Video editing": "application-video-editing",
        },
        "World models": "application-world-models",
        "3D and 4D": "application-3d-4d",
        "Audio-visual generation": "application-audio-visual",
    },
    "Systems and acceleration": {
        "Systems and hardware": "related-systems",
        "Training-free algorithms": "related-training-free",
        "Trainable and native algorithms": "related-trainable",
    },
    "Benchmarks and background": {
        "Evaluation benchmarks": "benchmarks",
        "Foundational work": "background",
    },
}
# The guide leaves background references untagged. EditVerse introduces EditVerseBench.
HOME_BENCHMARKS = {
    "T2I-CompBench", "EvalCrafter", "GenEval", "VBench", "T2V-CompBench",
    "VBench++", "FiVE-Bench", "EditVerse",
}
NAVIGATION = (
    ("Home", "README.md"),
    ("Profiles", "docs/framework.md"),
    ("Code", "docs/implementations.md"),
)
EXPLORER_BADGE = (
    '<a href="https://collab-gen.github.io/sparse-attention-for-visual-generation/">'
    '<img height="22" alt="Interactive Explorer" align="middle" '
    'src="https://img.shields.io/badge/Interactive-Explorer-087567?style=flat"></a>'
)
CODE_SCOPES = {
    "implementation": "Method implementations",
    "kernels": "Kernel releases",
    "framework": "Shared frameworks and models",
    "benchmark": "Evaluation benchmarks",
}


def paper_url(paper):
    if "url" in paper:
        return paper["url"]
    identifier = paper["id"]
    if arxiv := ARXIV_ID.fullmatch(identifier):
        return f"https://arxiv.org/abs/{arxiv[1]}"
    if doi := DOI.fullmatch(identifier):
        return f"https://doi.org/{doi[1]}"
    raise ValueError(f"{identifier}: missing paper URL")


def require_url(url, field):
    if not isinstance(url, str) or any(char.isspace() or char in "<>" for char in url):
        raise ValueError(f"{field}: expected an HTTPS URL")
    parsed = urlsplit(url)
    if parsed.scheme != "https" or not parsed.hostname or parsed.username is not None:
        raise ValueError(f"{field}: expected an HTTPS URL")


def require_text(value, field):
    if not isinstance(value, str) or not value.strip() or "\n" in value or "\r" in value:
        raise ValueError(f"{field}: expected nonempty text on one line")


def validate_profile(paper, taxonomy):
    identifier = paper["id"]
    fields = ("survey_sections", "support", "training", "framework")
    if not any(field in paper for field in fields):
        return
    if not all(field in paper for field in fields):
        raise ValueError(f"{identifier}: incomplete survey profile")
    for field in ("support", "training"):
        if paper[field] not in taxonomy[field]:
            raise ValueError(f"{identifier}: invalid {field}")
    framework = paper["framework"]
    if not isinstance(framework, dict) or set(framework) != set(DIMENSIONS):
        raise ValueError(f"{identifier}: expected all eight framework dimensions")
    items = [("survey_sections", paper["survey_sections"], taxonomy["survey_sections"])]
    items.extend((k, framework[k], taxonomy["framework"][k]) for k in DIMENSIONS)
    for field, values, allowed in items:
        if not isinstance(values, list) or (field == "survey_sections" and not values):
            raise ValueError(f"{identifier}: invalid list for {field}")
        if not all(isinstance(v, str) and v in allowed for v in values):
            raise ValueError(f"{identifier}: unknown tag in {field}")
        if len(set(values)) != len(values):
            raise ValueError(f"{identifier}: duplicate tag in {field}")


def load_catalog(sections, taxonomy):
    entries = json.loads(CATALOG.read_text(encoding="utf-8"))
    if not isinstance(entries, list):
        raise ValueError("papers.json must contain an array of paper records")

    papers = {}
    methods = set()
    urls = set()
    titles = {}
    for paper in entries:
        identifier = paper["id"]
        if not any(pattern.fullmatch(identifier) for pattern in (ARXIV_ID, DOI, VENUE_ID)):
            raise ValueError(f"{identifier}: use an arXiv, DOI, or venue ID")
        key = identifier.casefold()
        if key in papers:
            raise ValueError(f"{identifier}: duplicate paper ID")
        url = paper_url(paper)
        require_url(url, identifier)
        if url in urls:
            raise ValueError(f"{identifier}: duplicate paper URL: {url}")
        urls.add(url)
        require_text(paper["title"], f"{identifier} title")
        title_key = "".join(
            char for char in unicodedata.normalize("NFKC", paper["title"]).casefold()
            if char.isalnum()
        )
        if title_key in titles:
            raise ValueError(f"{identifier}: duplicate title also listed as {titles[title_key]}")
        titles[title_key] = identifier

        published = paper["first_public"]
        if not PUBLIC_DATE.fullmatch(published):
            raise ValueError(f"{identifier}: first_public must use YYYY-MM-DD or YYYY-MM")
        try:
            date.fromisoformat(published if len(published) == 10 else f"{published}-01")
        except ValueError as error:
            raise ValueError(f"{identifier}: invalid first_public date {published!r}") from error
        if type(paper["year"]) is not int or not int(published[:4]) <= paper["year"] <= 9999:
            raise ValueError(f"{identifier}: invalid bibliographic year")

        tags = paper["sections"]
        if not isinstance(tags, list) or not all(isinstance(tag, str) for tag in tags):
            raise ValueError(f"{identifier}: sections must be a list of section names")
        if len(tags) != len(set(tags)):
            raise ValueError(f"{identifier}: duplicate section names")
        if unknown := set(tags) - sections:
            raise ValueError(f"{identifier}: unknown sections: {', '.join(sorted(unknown))}")

        for field in ("method", "summary", "venue"):
            require_text(paper[field], f"{identifier} {field}")
        method = paper["method"].casefold()
        if method in methods:
            raise ValueError(f"{identifier}: duplicate method label {paper['method']}")
        methods.add(method)
        validate_profile(paper, taxonomy)
        if "publication_note" in paper:
            require_text(paper["publication_note"], f"{identifier} publication note")
        if "project" in paper:
            require_url(paper["project"], f"{identifier} project")
        if "code" in paper:
            if paper["code"]["scope"] not in CODE_SCOPES:
                raise ValueError(f"{identifier}: invalid code scope")
            require_url(paper["code"]["url"], f"{identifier} code")
            require_text(paper["code"]["label"], f"{identifier} code label")
        if "featured" in paper:
            require_text(paper["featured"]["name"], f"{identifier} featured name")
            require_text(paper["featured"]["note"], f"{identifier} featured note")
        papers[key] = paper
    return papers


def cell(text):
    return text.replace("|", r"\|")


def link(label, url):
    label = cell(label.replace("[", r"\[").replace("]", r"\]"))
    return f"[{label}](<{url}>)" if "(" in url or ")" in url else f"[{label}]({url})"


def load_results(papers):
    results = []
    seen = set()
    with RESULTS.open(encoding="utf-8", newline="") as stream:
        for row in csv.DictReader(stream, strict=True):
            if None in row or None in row.values():
                raise ValueError("Inconsistent column count in hunyuanvideo.csv")
            method, setting, source = row["method"], row["setting"], row["source_id"].casefold()
            require_text(method, "method")
            require_text(setting, "setting")
            key = (method, setting, source)
            if key in seen:
                raise ValueError(f"Duplicate result: {key}")
            seen.add(key)
            if source not in papers:
                raise ValueError(f"{method}: unknown measurement source {source}")
            sparsity = float(row["sparsity_pct"])
            flops = float(row["model_flops_reduction"])
            speedup = float(row["end_to_end_speedup"])
            delta = float(row["delta_vbench_pp"])
            if not (
                0 <= sparsity <= 100 and 0 < flops < math.inf
                and 0 < speedup < math.inf and -100 <= delta <= 100
            ):
                raise ValueError(f"{method}: invalid result for {setting}")
            results.append(dict(row, source_id=source, sparsity_pct=sparsity,
                                model_flops_reduction=flops, end_to_end_speedup=speedup,
                                delta_vbench_pp=delta))
    if not results:
        raise ValueError("No HunyuanVideo results")
    return results


def render_results(papers):
    lines = ["| Method | Setting and measurements |", "| --- | --- |"]
    for row in load_results(papers):
        paper = papers[row["source_id"]]
        source = link(paper.get("method", row["source_id"]), paper_url(paper))
        lines.append(
            f"| **{cell(row['method'])}**<br>Source · {source} | **{cell(row['setting'])}**<br>"
            f"Sparsity {row['sparsity_pct']:.2f}% · Model FLOPs reduction {row['model_flops_reduction']:.2f}×<br>"
            f"End-to-end speedup **{row['end_to_end_speedup']:.2f}×** · ΔVBench {row['delta_vbench_pp']:+.1f} pp |"
        )
    return lines


def venue(paper):
    return cell(f"{paper['venue']} {paper['year']}")


def resource(paper):
    if "code" in paper:
        return link("Code", paper["code"]["url"])
    if "project" in paper:
        return link("Project", paper["project"])
    return ""


def navigation(page):
    items = []
    for label, target in NAVIGATION:
        if target == page:
            items.append(f"<strong>{label}</strong>")
        else:
            target = posixpath.relpath(target, posixpath.dirname(page) or ".")
            items.append(f'<a href="{target}">{label}</a>')
    local = "&nbsp;·&nbsp;".join(items)
    if page != "README.md":
        local += f" &ensp; {EXPLORER_BADGE}"
    return f'<p align="center">{local}</p>'


def badges(total, profiles, releases):
    lines = [
        '<p align="center">',
        '  <a href="https://arxiv.org/abs/2611.21029"><img height="22" alt="arXiv 2611.21029" align="middle" '
        'src="https://img.shields.io/badge/arXiv-2611.21029-B31B1B?style=flat&amp;logo=arxiv&amp;logoColor=white"></a>',
        '  <a href="https://arxiv.org/pdf/2611.21029"><img height="22" alt="Download the survey PDF" align="middle" '
        'src="https://img.shields.io/badge/Survey-PDF-245C9E?style=flat"></a>',
        f"  {EXPLORER_BADGE}",
        "</p>", "",
        '<p align="center">',
    ]
    for label, count, color, alt in (
        ("Papers", total, "245C9E", "papers"),
        ("Profiles", profiles, "6945A0", "core profiles"),
        ("With%20code", releases, "087567", "papers with official code"),
    ):
        lines.append(
            f'  <img height="22" alt="{count} {alt}" '
            f'src="https://img.shields.io/badge/{label}-{count}-{color}?style=flat">'
        )
    return lines + ["</p>"]


def fold(label, lines, expanded=False):
    return ["<details open>" if expanded else "<details>", f"<summary>{label}</summary>",
            "", *lines, "", "</details>"]


def homepage_topic(paper):
    if paper["sections"]:
        return paper["sections"][0]
    return "benchmarks" if paper["method"] in HOME_BENCHMARKS else "background"


def homepage_entry(p):
    title = link(p["title"], paper_url(p))
    if p["method"].casefold() not in p["title"].casefold():
        title = f"**{cell(p['method'])}** · {title}"
    entry = f"- {title} · *{venue(p)}*"
    if release := resource(p):
        entry += " · " + release
    return entry


def heading_link(title):
    anchor = re.sub(r"[^a-z0-9 -]", "", title.lower()).replace(" ", "-")
    return f"[{title}](#{anchor})"


def homepage_papers(ordered):
    """Render the directory and paper headings from the same hierarchy."""
    groups = {}
    for p in ordered:
        groups.setdefault(homepage_topic(p), []).append(p)

    index, bibliography = [], []
    for number, (area, topics) in enumerate(HOME_TOPICS.items(), 1):
        heading = f"{number}. {area}"
        lines, links = [], []
        count = 0
        for title, topic in topics.items():
            nested = isinstance(topic, dict)
            leaves = topic if nested else {title: topic}
            rows, subtopics = [], []
            for name, key in leaves.items():
                records = groups.pop(key, [])
                if not records:
                    continue
                count += len(records)
                if nested:
                    subtopics.append(heading_link(name))
                    rows.extend([f"#### {name}", ""])
                rows.extend(homepage_entry(p) for p in records)
                rows.append("")
            if rows:
                links.append(heading_link(title))
                lines.extend([f"### {title}", ""])
                if subtopics:
                    lines.extend(["&nbsp;· ".join(subtopics), ""])
                lines.extend(rows)
        if count:
            label = "paper" if count == 1 else "papers"
            index.extend([f"**{heading_link(heading)}** · {count} {label}<br>" + "&nbsp;· ".join(links), ""])
            bibliography.extend([f"## {heading}", ""])
            if area == "Sparse attention mechanisms":
                bibliography.extend([
                    "Static methods use a preset pattern, which can vary by head, layer or step. "
                    "Dynamic methods choose connections from the current input or generation history.",
                    "",
                ])
            bibliography.extend([*lines, "[↑ Contents](#table-of-contents)", ""])
    if groups:
        raise ValueError(f"Missing homepage topics: {list(groups)}")
    return index + ["**[Cite the survey](#cite-the-survey)**"], bibliography[:-1]


def paper_table(records, featured=False):
    lines = ["| Venue | Paper and resources |", "| --- | --- |"]
    for p in records:
        label, idea = p["method"], p["summary"]
        if featured:
            label, idea = p["featured"]["name"], p["featured"]["note"]
        heading = link(label, paper_url(p))
        if release := resource(p):
            heading += " · " + release
        lines.append(f"| {venue(p)} | {heading}<br>{cell(idea)} |")
    return lines


def catalog_table(records):
    lines = ["| Venue | Paper and key idea |", "| --- | --- |"]
    for p in records:
        info = [f"**{cell(p['method'])}**"]
        if "publication_note" in p:
            info.append(cell(p["publication_note"]))
        if release := resource(p):
            info.append(release)
        title = link(p["title"], paper_url(p))
        lines.append(f"| {venue(p)} | {' · '.join(info)}<br>{title}<br>{cell(p['summary'])} |")
    return lines


def render_index(core, taxonomy, *, linked=True):
    lines = [f"**{len(core)} papers** grouped by their citations in §V."]
    groups = {"A": "Static support", "B": "Dynamic support", "C": "Auxiliary mechanisms",
              "D": "Algorithm–system co-design"}
    sections = taxonomy["survey_sections"].items()
    for letter, topics in groupby(sections, key=lambda item: item[0][0]):
        items = []
        for key, title in topics:
            papers = [
                link(p["method"], paper_url(p)) if linked else p["method"]
                for p in core if key in p["survey_sections"]
            ]
            if not papers:
                raise ValueError(f"No papers assigned to §V-{key}")
            items.extend([f"**V-{key} · {title}**", "", ", ".join(papers), ""])
        lines.extend(["", *fold(f"V-{letter} · {groups[letter]}", items[:-1])])
    return lines


def blocks(source, required):
    matches = list(BLOCK.finditer(source))
    names = {match["name"] for match in matches}
    if (
        len(names) != len(matches)
        or source.count("<!-- BEGIN PAPERS: ") != len(matches)
        or source.count("<!-- END PAPERS: ") != len(matches)
        or not required <= names
    ):
        raise ValueError("Missing, duplicate or mismatched paper block markers")
    return names - required


def render_page(source, papers, tables):
    references = {key.casefold() for key in PAPER_REFERENCE.findall(BLOCK.sub("", source))}
    if unknown := references - papers.keys():
        raise ValueError(f"Unknown paper references: {', '.join(sorted(unknown))}")

    def replace(match):
        name = match["name"]
        lines = tables.get(name)
        if name == "references":
            lines = [f"[paper:{k}]: <{paper_url(papers[k])}>" for k in sorted(references)]
        return f"<!-- BEGIN PAPERS: {name} -->\n\n" + "\n".join(lines) + f"\n\n<!-- END PAPERS: {name} -->"

    return BLOCK.sub(replace, source)


def document(filename, title, lines):
    return "\n".join([
        f"# {title}", "", navigation("docs/" + filename), "",
        "<!-- Generated by scripts/render_readme.py. Edit data/papers.json. -->", "",
        *lines, "",
    ])


def catalog_page(ordered):
    years = sorted({p["first_public"][:4] for p in ordered}, reverse=True)
    lines = [
        f"Browse **{len(ordered)} papers** by first public date, newest first. "
        "Venue years refer to the cited version. Expand a group to see titles and summaries. "
        "A **Code** link opens a verified release. **Project** links lead to project pages.",
        "", " · ".join(f"[{year}](#{year})" for year in years),
    ]
    for year in years:
        records = [p for p in ordered if p["first_public"].startswith(year)]
        lines.extend(["", f"## {year}", ""])
        if len(records) > 24:
            for month, group in groupby(records, key=lambda p: p["first_public"][5:7]):
                batch = list(group)
                label = f"{calendar.month_name[int(month)]} {year} · {len(batch)}"
                lines.extend([*fold(label, catalog_table(batch), batch[0] is ordered[0]), ""])
        elif len(records) > 5:
            lines.extend([*fold(f"View {len(records)} papers", catalog_table(records)), ""])
        else:
            lines.extend([*catalog_table(records), ""])
        lines.append("[↑ Back to top](#paper-catalog)")
    return document("papers.md", "Paper catalog", lines)


def implementations_page(records):
    groups = [(title, [p for p in records if p["code"]["scope"] == scope])
              for scope, title in CODE_SCOPES.items()]
    jumps = [f"[{title} ({len(group)})](#{title.lower().replace(' ', '-')})"
             for title, group in groups if group]
    lines = [
        " · ".join(jumps), "",
        "Counts refer to papers. Some papers share a codebase. "
        "Links point to author or project repositories. "
        "Availability does not imply that we reproduced the reported results.",
    ]
    for title, group in groups:
        if not group:
            continue
        lines.extend(["", f"## {title}", ""])
        if len(group) > 24:
            for year, papers in groupby(group, key=lambda p: p["first_public"][:4]):
                batch = list(papers)
                lines.extend([*fold(f"{year} · {len(batch)}", paper_table(batch),
                                    batch[0] is group[0]), ""])
        else:
            lines.extend([*paper_table(group), ""])
        lines.append("[↑ Back to top](#official-code)")
    return document("implementations.md", "Official code", lines)


def profile_table(records, systems):
    header = ("| §V | Method, reuse, correction and systems |" if systems else
              "| §V | Method and support construction |")
    lines = [header, "| --- | --- |"]
    for p in records:
        tags = {k: ", ".join(v) or "—" for k, v in p["framework"].items()}
        method = link(p["method"], paper_url(p))
        if systems:
            if release := resource(p):
                method += " · " + release
            details = "<br>".join(
                f"**{label}** · {tags[key]}" for key, label in (
                    ("auxiliary", "Reuse or correction"), ("organization", "Organization"),
                    ("execution", "Execution"), ("dataflow", "Dataflow")) if p["framework"][key]
            )
        else:
            method += f" · {venue(p)} · {p['support']} / {p['training']}"
            details = (
                f"{cell(p['summary'])}<br>"
                f"**Source** {tags['source']} · **Evidence** {tags['evidence']}<br>"
                f"**Unit** {tags['granularity']} · **Selection** {tags['selection']}"
            )
        sections = ", ".join(p["survey_sections"])
        lines.append(f"| {sections} | {method}<br>{details or '—'} |")
    return lines


def framework_page(core, taxonomy):
    lines = [
        "[Survey reading index](#survey-reading-index) · [Support construction](#support-construction) · "
        "[Auxiliary mechanisms and systems](#auxiliary-mechanisms-and-systems)", "",
        "Find methods by survey section or compare them by name in the two alphabetical tables. "
        "A dash marks an undocumented or inapplicable dimension. "
        "See the [controlled vocabulary](../data/taxonomy.json).",
        "", "## Survey reading index", "",
        *render_index(core, taxonomy, linked=False),
    ]

    def name_range(p):
        initial = p["method"][0].upper()
        for start, end in (("A", "D"), ("E", "K"), ("L", "Q"), ("R", "S"), ("T", "Z")):
            if start <= initial <= end:
                return f"{start}–{end}"
        return "Other"

    for systems, title, note in (
        (False, "Support construction",
         "Dynamic methods select support using runtime content. The training regime is independent. "
         "**Native** models train with the pattern, **trained** methods learn or tune components, "
         "and **both** indicates that tuned and training-free options exist."),
        (True, "Auxiliary mechanisms and systems",
         "Each entry lists the auxiliary mechanisms and system details documented for that method."),
    ):
        lines.extend(["", f"## {title}", "", note, ""])
        for label, records in groupby(core, key=name_range):
            batch = list(records)
            lines.extend([*fold(f"{label} · {len(batch)} methods", profile_table(batch, systems),
                                expanded=batch[0] is core[0]), ""])
        lines.append("[↑ Back to top](#413-method-profiles)")
    return document("framework.md", "4+1+3 method profiles", lines)


def render_documents(home, guide):
    if blocks(home, HOME_BLOCKS):
        raise ValueError("Unknown homepage blocks")
    sections = blocks(guide, GUIDE_BLOCKS)
    if not sections or not all(SECTION.fullmatch(k) for k in sections):
        raise ValueError("Invalid reading guide sections")
    taxonomy = json.loads(TAXONOMY.read_text(encoding="utf-8"))
    if set(taxonomy["framework"]) != set(DIMENSIONS):
        raise ValueError("Taxonomy must define all eight framework dimensions")
    papers = load_catalog(sections, taxonomy)
    ordered = sorted(papers.values(), key=lambda p: (p["first_public"], p["id"]), reverse=True)
    core = sorted((p for p in ordered if "framework" in p), key=lambda p: p["method"].casefold())
    code = [p for p in ordered if "code" in p]
    topics, bibliography = homepage_papers(ordered)
    tables = {
        "topics": topics,
        "bibliography": bibliography,
        "stats": badges(len(ordered), len(core), len(code)),
        "featured": paper_table([p for p in ordered if "featured" in p], featured=True),
        "hunyuanvideo": render_results(papers),
    }
    for section in sections:
        group = [p for p in ordered if section in p["sections"]]
        tables[section] = catalog_table(group)
        if section in ("mechanism-structural", "mechanism-calibrated"):
            tables[section] = fold(f"Browse {len(group)} papers", tables[section])

    return {
        README: render_page(home, papers, dict(tables, nav=[navigation("README.md")])),
        GUIDE: render_page(guide, papers, dict(
            tables, nav=[navigation("docs/guide.md")], index=render_index(core, taxonomy),
        )),
        DOCS / "papers.md": catalog_page(ordered),
        DOCS / "framework.md": framework_page(core, taxonomy),
        DOCS / "implementations.md": implementations_page(code),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="fail on missing or stale output without writing")
    args = parser.parse_args()
    try:
        documents = render_documents(README.read_text(encoding="utf-8"), GUIDE.read_text(encoding="utf-8"))
        stale = [p for p, content in documents.items()
                 if not p.exists() or p.read_text(encoding="utf-8") != content]
        if args.check and stale:
            print("Out of date: " + ", ".join(str(p.relative_to(ROOT)) for p in stale)
                  + ". Run python3 scripts/render_readme.py.", file=sys.stderr)
            return 1
        for path in stale:
            path.write_text(documents[path], encoding="utf-8")
    except (OSError, ValueError, KeyError, TypeError, csv.Error) as error:
        print(f"Cannot render catalog: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
