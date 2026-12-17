# Contributing

<p align="center"><a href="README.md">Home</a>&nbsp;·&nbsp;<a href="docs/guide.md">Guide</a>&nbsp;·&nbsp;<a href="docs/papers.md">Papers</a> &emsp; <a href="docs/framework.md">Profiles</a>&nbsp;·&nbsp;<a href="docs/implementations.md">Code</a>&nbsp;·&nbsp;<strong>Contribute</strong></p>

[Open an issue](https://github.com/Collab-Gen/sparse-attention-for-visual-generation/issues/new/choose) to suggest a paper, correction or official implementation. For a pull request, edit the source data and regenerate the affected pages.

## Add or update a paper

1. Search [papers.json](data/papers.json) by title, arXiv ID and DOI. Keep the ID when a preprint is published. Use `arxiv:<id>`, `doi:<doi>` or a unique `venue:<slug>`. A venue-only ID needs a proceedings `url`. Other IDs use the matching arXiv or DOI page unless you supply an override.
2. Include the full `title`, a distinct display name in `method`, and one sentence in `summary` explaining the mechanism or the resource's purpose. Disambiguate shared acronyms with the task or model.
3. Set `first_public` to the earliest verified date in YYYY-MM-DD or YYYY-MM form. Use the bibliographic `year` and `venue` for the version cited. If only the preprint is verified, use arXiv. A `publication_note` can record acceptance while the publication year is pending. Cite a primary source for changes in your PR.
4. Choose one or more `sections` below. A benchmark or background work can use an empty list. The [catalog](docs/papers.md) includes every record. The [homepage](README.md) shows the six most recent by first public date. Use the optional `featured` object with `name` and `note` for curated [Start here](docs/guide.md#start-here) picks.
5. For a verified release, include a `code` object with a short `label`, HTTPS `url` and `scope`. Use `implementation` for method code, `framework` for shared frameworks and models, `kernels` for operators and `benchmark` for evaluation tools. When several papers share a repository, use the same label for its URL. A repository with only a demo, project description, auxiliary assets or a release announcement belongs in `project` as an HTTPS URL. Check both the authorship and the files available before listing code. Give the supporting paper or author link in your PR.

| Reading guide section | Tags |
| --- | --- |
| Static attention | `mechanism-structural`, `mechanism-calibrated` |
| Dynamic evidence | `mechanism-pooling`, `mechanism-sampling`, `mechanism-clustering`, `mechanism-learned` |
| Applications | `application-image`, `application-video`, `application-long-video`, `application-streaming`, `application-video-editing`, `application-world-models`, `application-3d-4d`, `application-audio-visual` |
| Related work | `related-training-free`, `related-trainable`, `related-systems` |

## Survey profiles

The [section index](docs/guide.md#survey-reading-index) follows direct citations in the text of §V of the revised manuscript, through September 2026. The broader catalog includes additional papers. Keep later work and figure-only examples outside the section index unless the manuscript changes. When updating the manuscript snapshot, reconcile the paper and citation counts in the coverage test against the new text.

Check each named method against its citation key. A paper can belong to a topic in the broader guide even when that subsection of §V does not cite it. Use `sections` for these reading topics and `survey_sections` for the direct citations. A profile can also describe mechanisms from the original paper, such as LiteVAR's output reuse, without adding a survey citation.

For each paper covered in the text, provide all four fields below. See [taxonomy.json](data/taxonomy.json) for the allowed terms and [method profiles](docs/framework.md) for comparisons.

- `survey_sections` lists every relevant subsection, e.g. `["A2", "D1"]` for a calibrated method discussed under static execution.
- `support` describes dependence on runtime content. Use `multiple` for a system that accepts several regimes.
- `training` describes the configuration discussed. Use `native` for training with the attention mechanism, `trained` for learned or tuned components, `training-free` for direct use and `both` for training-free and tuned options. Use `unspecified` when the paper does not establish a regime.
- `framework` contains eight arrays. Record the source, evidence, decision granularity, selection rule, auxiliary mechanisms, data organization, execution and dataflow. Leave an array empty if that dimension is inapplicable or undocumented. Give section or table references when revising a classification.

## Reported results

[HunyuanVideo results](data/hunyuanvideo.csv) follow Table VII. Each `source_id` identifies the study that measured the configuration. Preserve the study's dense baseline. Sparsity is a percentage, the two ratios are dense divided by sparse, and the VBench delta is sparse minus dense in percentage points.

## Regenerate and check

Run from the repository root with Python 3.8 or later. No dependencies are required.

```bash
python3 scripts/render_readme.py
python3 scripts/render_readme.py --check
python3 -B -m unittest discover -s tests -v
```

Edit prose in [README.md](README.md) and [docs/guide.md](docs/guide.md) outside the generated markers. Cite catalog records as `[WorldKV][paper:arxiv:2605.22718]`. The generator maintains link definitions in each file independently. It also writes the complete paper, method and implementation indexes under `docs/`. Include generated changes with the data in your PR.

The [catalog workflow](.github/workflows/catalog.yml) checks generated files, metadata, internal links and tests on pushes and pull requests. Checks run offline after Python setup. External URLs are validated for format. Verify destination content manually.

## Paper explorer

The [interactive explorer](https://collab-gen.github.io/sparse-attention-for-visual-generation/) uses the same catalog and survey taxonomy as the Markdown pages. Edit [the HTML template](site/index.html), [styles](site/styles.css) or [JavaScript](site/app.js) and run the following command from the repository root.

```bash
python3 -B -m scripts.build_site
```

Open `_site/index.html` in a browser. The file bundles the data, styles and JavaScript and can be read offline. External links need a network connection. Saved papers use browser storage. The colored tile icons identify entries visually and do not represent measured attention masks.

The [Pages workflow](.github/workflows/pages.yml) checks the catalog and builds a fresh artifact on changes to the site, data, generator or guide. It publishes only the generated page. Changes to the preview branch `site/paper-explorer` publish to the same URL as `main`. Retire the preview trigger when moving maintenance to `main`.

[↑ Back to top](#contributing)
