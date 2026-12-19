<h1 align="center">Sparse Attention for Visual Generation</h1>

<p align="center"><strong>Toward Algorithm–System Co-Design</strong></p>

<p align="center">
  Majun&nbsp;Zhang, Yuan&nbsp;Guo, Decheng&nbsp;Wu, Jiayang&nbsp;Xu, Changhao&nbsp;Pan, Fan&nbsp;Zhuo&nbsp;and&nbsp;Zhou&nbsp;Zhao
</p>

<p align="center">
  <a href="https://collab-gen.github.io/sparse-attention-for-visual-generation/"><img height="22" alt="Open the interactive paper explorer" src="https://img.shields.io/badge/Explore-papers-E34C20?style=flat"></a>
  <a href="https://arxiv.org/abs/2611.21029v1"><img height="22" alt="arXiv 2611.21029v1" src="https://img.shields.io/badge/arXiv-2611.21029v1-B31B1B?style=flat&amp;logo=arxiv&amp;logoColor=white"></a>
  <a href="https://arxiv.org/pdf/2611.21029v1"><img height="22" alt="Download the public v1 PDF" src="https://img.shields.io/badge/Survey-PDF-245C9E?style=flat"></a>
</p>

<!-- BEGIN PAPERS: stats -->

<p align="center">
  <a href="docs/papers.md"><img height="22" alt="272 papers" src="https://img.shields.io/badge/Papers-272-245C9E?style=flat"></a>
  <a href="docs/framework.md"><img height="22" alt="106 core profiles" src="https://img.shields.io/badge/Profiles-106-6945A0?style=flat"></a>
  <a href="docs/implementations.md"><img height="22" alt="84 papers with official code" src="https://img.shields.io/badge/With%20code-84-087567?style=flat"></a>
</p>

<!-- END PAPERS: stats -->

<!-- BEGIN PAPERS: nav -->

<p align="center"><strong>Home</strong>&nbsp;·&nbsp;<a href="docs/guide.md">Guide</a>&nbsp;·&nbsp;<a href="docs/papers.md">Papers</a> &emsp; <a href="docs/framework.md">Profiles</a>&nbsp;·&nbsp;<a href="docs/implementations.md">Code</a>&nbsp;·&nbsp;<a href="CONTRIBUTING.md">Contribute</a></p>

<!-- END PAPERS: nav -->

On the same H100, two masks that skip about 56% of query–key pairs deliver **0.37×** and **1.24×** end-to-end speedup. [Compare the measurements](#hunyuanvideo-results) or [explore the framework](#the-413-framework) to see how tile layout, memory traffic and scheduling affect speed.

![From local image attention to tile-aware video attention and cluster-based execution](assets/sparse-attention-timeline.png)

[Explore the collection](https://collab-gen.github.io/sparse-attention-for-visual-generation/) by topic, date, venue or survey section. Open a paper to see its profile and share a direct link. Bookmarks stay in your browser.

[Try the 14 attention patterns](https://collab-gen.github.io/sparse-attention-for-visual-generation/?tab=patterns) to see how a mask maps to compute tiles, or [compare HunyuanVideo benchmarks](https://collab-gen.github.io/sparse-attention-for-visual-generation/?tab=benchmarks) against each study’s dense baseline.

## News

- **December 2026** · The [revised survey guide](docs/guide.md) now includes the §V reading index, [method profiles](docs/framework.md) and [HunyuanVideo measurements](data/hunyuanvideo.csv).
- **November 2026** · The [first public preprint](https://arxiv.org/abs/2611.21029v1) appeared on arXiv.

The authors listed above are those of the revised manuscript, which covers work through September 2026. The catalog also includes later papers. [Cite the public v1](#cite-the-survey).

## Must-read papers

| Reading goal | Papers and questions |
| --- | --- |
| Understand sparse support | [Image Transformer][paper:arxiv:1802.05751] → [Sparse Transformer][paper:arxiv:1904.10509]<br>How do strided links extend local windows? |
| Accelerate video diffusion | [SVG][paper:arxiv:2502.01776] → [STA][paper:arxiv:2502.04507] → [SVG2][paper:arxiv:2505.18875]<br>Compare head templates, tile alignment and cluster permutation. |
| Select blocks at runtime | [DraftAttention][paper:arxiv:2505.14708] → [SpargeAttention][paper:arxiv:2502.18137]<br>Which scores can be estimated before the kernel runs? |
| Train with sparse support | [VSA][paper:arxiv:2505.13389] → [MoGA][paper:arxiv:2510.18692]<br>Contrast fixed spatial cubes with learned groups. |
| Recover skipped context | [SVG-EAR][paper:arxiv:2603.08982] → [PISA][paper:arxiv:2602.01077]<br>Compare cluster means with Taylor corrections. |
| Schedule GPU work | [DSV][paper:arxiv:2502.07590] → [FG-Attn][paper:arxiv:2509.16518]<br>How do kernels fuse selection and balance uneven tasks? |
| Retrieve long histories | [Light Forcing][paper:arxiv:2602.04789] → [WorldKV][paper:arxiv:2605.22718]<br>Compare frame retrieval with camera- and action-guided memory. |

## The 4+1+3 framework

![Four support decisions, reuse and correction, and three system dimensions](assets/framework-4plus1plus3.png)

- **4 · Construct support.** Identify the source, construct evidence, choose the unit and specify the selection rule. Browse [static](docs/guide.md#static-sparse-attention) and [dynamic](docs/guide.md#dynamic-sparse-attention) methods.
- **1 · Reuse or correct.** Carry work across steps or estimate omitted contributions. Compare [auxiliary mechanisms](docs/guide.md#auxiliary-mechanisms).
- **3 · Execute the mask.** Trace data organization, execution and dataflow. Compare [system designs](docs/guide.md#algorithmsystem-co-design).

[14 support patterns](docs/guide.md#support-patterns) · [Section index](docs/guide.md#survey-reading-index) · [Applications](docs/guide.md#applications) · [Open problems](docs/guide.md#open-research-questions)

## Recent papers

The six newest entries by first public date. [Browse the full catalog](docs/papers.md) or [find an implementation](docs/implementations.md).

<!-- BEGIN PAPERS: recent -->

| Paper | Key idea and resources |
| --- | --- |
| [DreamFAR](https://arxiv.org/abs/2611.22001)<br>arXiv 2026 | Models sustained interactions with diverse objects in real time. |
| [Reference Forcing](https://arxiv.org/abs/2611.21559)<br>arXiv 2026 | Corrects regional drift during long video generation using reference guidance. |
| [ScoutCache](https://arxiv.org/abs/2611.21038)<br>arXiv 2026 | Selects which cached information to read during few-step autoregressive video generation. |
| [QASK-Edit](https://arxiv.org/abs/2611.20704)<br>arXiv 2026 | Adapts video editing sparsity by query and key source. |
| [PoCoAttn](https://arxiv.org/abs/2611.20307)<br>arXiv 2026 | Resolves stable positional interactions offline and content-dependent interactions online. |
| [dit.xpu](https://arxiv.org/abs/2611.19261)<br>arXiv 2026 | Schedules sparse diffusion inference across mobile processors.<br>Code · [dit.xpu](https://github.com/IF-LAB-PKU/dit.xpu) |

<!-- END PAPERS: recent -->

## HunyuanVideo results

Reported 720p text-to-video results on one H100. Compare rows **within each source**. Speedup and FLOPs reduction are dense-to-sparse ratios. ΔVBench is sparse minus dense in percentage points.

<!-- BEGIN PAPERS: hunyuanvideo -->

| Method | Setting | Sparsity | Model FLOPs reduction | End-to-end speedup | ΔVBench (pp) | Source |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| CLEAR | Radius of 32 tokens | 56.23% | 2.04× | 0.37× | -0.3 | [STA](https://arxiv.org/abs/2502.04507) |
| Swin | Larger window | 55.81% | 2.03× | 1.24× | -3.7 | [STA](https://arxiv.org/abs/2502.04507) |
| Swin | Smaller window | 76.49% | 3.28× | 1.90× | -5.2 | [STA](https://arxiv.org/abs/2502.04507) |
| STA | Larger window | 58.33% | 2.13× | 1.79× | -0.3 | [STA](https://arxiv.org/abs/2502.04507) |
| STA | Smaller window | 91.00% | 5.77× | 3.53× | -2.1 | [STA](https://arxiv.org/abs/2502.04507) |
| SVG | Frame-major layout | 70.14% | 2.55× | 2.48× | -1.2 | [SVG2](https://arxiv.org/abs/2505.18875) |
| SVG2 | Cluster permutation | 71.06% | 2.60× | 2.69× | -0.4 | [SVG2](https://arxiv.org/abs/2505.18875) |

<!-- END PAPERS: hunyuanvideo -->

The smaller STA window reaches **3.53×** end-to-end speedup with a **2.1-point** VBench loss. The larger window limits the loss to **0.3 points** at **1.79×**. [Read the analysis and view the plot](docs/guide.md#hunyuanvideo-results) · [Download CSV](data/hunyuanvideo.csv)

## Contributing

[Suggest a paper or correction](https://github.com/Collab-Gen/sparse-attention-for-visual-generation/issues/new/choose) or follow the [contribution guide](CONTRIBUTING.md). All paper tables use [the same catalog](data/papers.json).

## Cite the survey

The following BibTeX and [CITATION.cff](CITATION.cff) cite the [public arXiv v1](https://arxiv.org/abs/2611.21029v1). Its author list differs from the revised manuscript described above.

```bibtex
@misc{zhang2026sparseattention,
  title         = {Sparse Attention for Visual Generation: Toward Algorithm-System Co-Design},
  author        = {Zhang, Majun and Guo, Yuan and Wu, Decheng and Xu, Jiayang and
                   Pan, Changhao and Zhuo, Fan and Yang, Xiaoda and Wen, Chenyuhao and Zhao, Zhou},
  year          = {2026},
  eprint        = {2611.21029v1},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV},
  url           = {https://arxiv.org/abs/2611.21029v1}
}
```

[↑ Back to top](#sparse-attention-for-visual-generation)

<!-- BEGIN PAPERS: references -->

[paper:arxiv:1802.05751]: <https://arxiv.org/abs/1802.05751>
[paper:arxiv:1904.10509]: <https://arxiv.org/abs/1904.10509>
[paper:arxiv:2502.01776]: <https://arxiv.org/abs/2502.01776>
[paper:arxiv:2502.04507]: <https://arxiv.org/abs/2502.04507>
[paper:arxiv:2502.07590]: <https://arxiv.org/abs/2502.07590>
[paper:arxiv:2502.18137]: <https://arxiv.org/abs/2502.18137>
[paper:arxiv:2505.13389]: <https://arxiv.org/abs/2505.13389>
[paper:arxiv:2505.14708]: <https://arxiv.org/abs/2505.14708>
[paper:arxiv:2505.18875]: <https://arxiv.org/abs/2505.18875>
[paper:arxiv:2509.16518]: <https://arxiv.org/abs/2509.16518>
[paper:arxiv:2510.18692]: <https://arxiv.org/abs/2510.18692>
[paper:arxiv:2602.01077]: <https://arxiv.org/abs/2602.01077>
[paper:arxiv:2602.04789]: <https://arxiv.org/abs/2602.04789>
[paper:arxiv:2603.08982]: <https://arxiv.org/abs/2603.08982>
[paper:arxiv:2605.22718]: <https://arxiv.org/abs/2605.22718>

<!-- END PAPERS: references -->
