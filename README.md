<h1 align="center">Sparse Attention for Visual Generation</h1>

<p align="center"><strong>Toward Algorithm–System Co-Design</strong></p>

<!-- BEGIN PAPERS: stats -->

<p align="center">
  <a href="https://arxiv.org/abs/2611.21029"><img height="22" alt="arXiv 2611.21029" align="middle" src="https://img.shields.io/badge/arXiv-2611.21029-B31B1B?style=flat&amp;logo=arxiv&amp;logoColor=white"></a>
  <a href="https://arxiv.org/pdf/2611.21029"><img height="22" alt="Download the survey PDF" align="middle" src="https://img.shields.io/badge/Survey-PDF-245C9E?style=flat"></a>
  <a href="https://collab-gen.github.io/sparse-attention-for-visual-generation/"><img height="22" alt="Interactive Explorer" align="middle" src="https://img.shields.io/badge/Interactive-Explorer-087567?style=flat"></a>
</p>

<p align="center">
  <img height="22" alt="272 papers" src="https://img.shields.io/badge/Papers-272-245C9E?style=flat">
  <img height="22" alt="105 core profiles" src="https://img.shields.io/badge/Profiles-105-6945A0?style=flat">
  <img height="22" alt="84 papers with official code" src="https://img.shields.io/badge/With%20code-84-087567?style=flat">
</p>

<!-- END PAPERS: stats -->

<!-- BEGIN PAPERS: nav -->

<p align="center"><strong>Home</strong>&nbsp;·&nbsp;<a href="docs/framework.md">Profiles</a>&nbsp;·&nbsp;<a href="docs/implementations.md">Code</a></p>

<!-- END PAPERS: nav -->

A video token may need the patch next to it, the same object several frames ago, or both. **Sparse attention** chooses which query–key pairs to evaluate. The choice affects what the model can see. How those pairs map to GPU tiles determines how much computation the hardware can skip.

## Paper index

<!-- BEGIN PAPERS: topics -->

| Area | Topics |
| --- | --- |
| **Sparse attention** | [Structural patterns](#structural-patterns) (36) · [Calibrated templates](#calibrated-templates) (14) · [Pooling and regional scoring](#pooling-and-regional-scoring) (27) · [Sampling and statistical scoring](#sampling-and-statistical-scoring) (14) · [Hashing, clustering and projection](#hashing-clustering-and-projection) (15) · [Learned scoring](#learned-scoring) (4) |
| **Images and video** | [Image generation](#image-generation) (14) · [Video generation](#video-generation) (20) · [Long video](#long-video) (13) · [Streaming](#streaming) (8) · [Video editing](#video-editing) (8) |
| **Other applications** | [World models](#world-models) (9) · [3D and 4D](#3d-and-4d) (8) · [Audio-visual generation](#audio-visual-generation) (2) |
| **Related work** | [Systems and hardware](#systems-and-hardware) (38) · [Training-free algorithms](#training-free-algorithms) (11) · [Trainable and native algorithms](#trainable-and-native-algorithms) (17) · [Benchmarks and background](#benchmarks-and-background) (14) |

<!-- END PAPERS: topics -->

[Recent papers](#recent-papers) · [Framework](#the-413-framework) · [14 patterns](#14-attention-patterns) · [Methods](#methods-by-support-type) · [Evaluation](#how-to-compare-speedups) · [Citation](#cite-the-survey)

## Survey reading index

Expand a section to find the methods discussed there. A method can appear in several sections. Find full titles and resources in [Papers by topic](#papers-by-topic).

<!-- BEGIN PAPERS: index -->

**105 papers** grouped by their citations in §V.

<details>
<summary>V-A · Static support</summary>

**V-A1 · Architectural and structural patterns**

Avatar V, CogView, DALL·E, Hallo-Live, Helix4D, Image Transformer, JoyAI-Echo-1.5, LVSA, MM-Diffusion, MSC, NUWA-Infinity, NÜWA, Open-Sora, Open-Sora Plan, Radial Attention, Sculpt4D, Sparse Transformer, TalkingMachines, VideoGPT, W.A.L.T., Your Local GAN

**V-A2 · Calibrated templates**

CalibAtt, Compact Attention, DiTFastAttn, DiTFastAttnV2, Efficient-vDiT, LiteVAR, PAROAttention, ScalingAttention, Sparse-vDiT, STA

</details>

<details>
<summary>V-B · Dynamic support</summary>

**V-B1 · Source**

ADSA, DraftAttention, DSV, DynSparse, Focused Forcing, Input-Aware Sparse Attention, SpargeAttention, SVG2, WorldKV

**V-B2 · Evidence construction**

AdaCluster, BLADE, ClusterAttention, Direct3D-S2, DraftAttention, DSA, DSV, DynSparse, ElasticDiT, FAST-AR, FG-Attn, LongCat-Video, MoGA, MotionCraft, PSA, RainFusion, Reformer, Routing Transformer, SCOPE, SLA2, SpargeAttention, Sparse Sinkhorn, SparsePR, SVG, SVG2, SVOO, Token Radius Attention, VecAttention, Veda, VSA, XAttention

**V-B3 · Support specification**

ADSA, BSA, DraftAttention, DSV, DynSparse, FAST-AR, FG-Attn, HeadCast, High-Resolution Sparse Attention, Jenga, Light Forcing, Light Interaction, Log-linear Sparse Attention, MoGA, PASA, RainFusion, RainFusion2.0, Reformer, ReWorld, Routing Transformer, SCOPE, Sol-Attn, SpargeAttention, SpargeAttention2, SVG, SVG2, Token Radius Attention, USV, VecAttention, ViewRoPE, WorldKV, XAttention

</details>

<details>
<summary>V-C · Auxiliary mechanisms</summary>

**V-C1 · Reuse**

AdaCluster, AdaSpa, Chorus II, DFSAttn, HEART, LiteAttention, MOD-DiT, RAPID, SVG2, SVOO, Token Radius Attention

**V-C2 · Correction**

ClusterAttention, DiTFastAttn, HeadCast, LIVEditor-14B, PASA, PISA, QuantSparse, Re-ttention, Rectified SpaAttn, SLA, Sparse-vDiT, SparsePR, SparVAR, SVG-EAR

</details>

<details>
<summary>V-D · Algorithm–system co-design</summary>

**V-D1 · Static support**

CalibAtt, HilbertA, ScalingAttention, Sparse Transformer, Sparse-vDiT

**V-D2 · Dynamic support**

DSV, FAST-AR, FVAttn, HyperVAttention, Light Interaction, LIVEditor-14B, MoGA, Sol-Attn, SVG-EAR, SVG2

**V-D3 · General sparse execution**

BSA, CogView, DiSC, DSA, FG-Attn, FlashOmni, FPSAttention, Generalized Neighborhood Attention, GRAT, Jenga, Log-linear Sparse Attention, PAROAttention, PASA, PISA, PSA, ReWorld, SPADE, STA, Veda

**V-D4 · System feedback on algorithm design**

ClusterAttention, DFSAttn, DSA, DSV, DynSparse, FVAttn, Generalized Neighborhood Attention, GRAT, HEART, HyperVAttention, JoyAI-Echo-1.5, LongCat-Video, PAROAttention, PASA, PISA, ReWorld, Routing Transformer, Sol-Attn, Sparse Forcing, SparVAR, STA, Token Radius Attention, VecAttention, Veda, VSA

**V-D5 · Co-design across generation paradigms**

Focused Forcing, ReWorld, Sol-Attn, Sparse Forcing, STA, SVG, SVG2, VSA

</details>

<!-- END PAPERS: index -->

![From local image attention to tile-aware video attention and cluster-based execution](assets/sparse-attention-timeline.png)

## News

- **December 2026** · The explorer now includes 14 interactive attention patterns and a benchmark dashboard. The method profiles cover Section V of the survey.
- **November 2026** · The survey appeared on arXiv. It covers work through September 2026. The catalog also tracks newer papers.

## Recent papers

The six newest papers by first public date.

<!-- BEGIN PAPERS: recent -->

| Venue | Paper and resources |
| --- | --- |
| arXiv 2026 | [DreamFAR](https://arxiv.org/abs/2611.22001)<br>Models sustained interactions with diverse objects in real time. |
| arXiv 2026 | [Reference Forcing](https://arxiv.org/abs/2611.21559)<br>Corrects regional drift during long video generation using reference guidance. |
| arXiv 2026 | [ScoutCache](https://arxiv.org/abs/2611.21038)<br>Selects which cached information to read during few-step autoregressive video generation. |
| arXiv 2026 | [QASK-Edit](https://arxiv.org/abs/2611.20704)<br>Adapts video editing sparsity by query and key source. |
| arXiv 2026 | [PoCoAttn](https://arxiv.org/abs/2611.20307)<br>Resolves stable positional interactions offline and content-dependent interactions online. |
| arXiv 2026 | [dit.xpu](https://arxiv.org/abs/2611.19261) · [Code](https://github.com/IF-LAB-PKU/dit.xpu)<br>Schedules sparse diffusion inference across mobile processors. |

<!-- END PAPERS: recent -->

## The 4+1+3 framework

<details>
<summary>Where sparse attention fits among acceleration techniques (§II)</summary>

![Distillation, reuse, quantization, pruning and sparse attention](assets/acceleration-techniques.png)

Distillation can reduce the number of denoising steps. Caching reuses previous results, quantization lowers precision, and pruning removes model components. Sparse attention reduces the query–key interactions evaluated at each step.

When combining techniques, time attention again after each change. For example, a shorter sampling schedule gives a cached mask fewer steps over which to recover the cost of building it.

</details>

The **support** of an attention layer is the set of query–key pairs it evaluates directly. To compare two methods, follow one query from the selection rule to the GPU kernel.

| Design decision | Example |
| --- | --- |
| **4 · Construct the support** | DraftAttention groups the current queries and keys (**source**) into regions (**unit**), scores regions using their averages (**evidence**) and retains the top-ranked regions (**rule**). |
| **1 · Reuse or correct** | SVG2 reuses cluster centroids to reduce selection work. PISA estimates the contribution of skipped blocks with a Taylor approximation. |
| **3 · Execute the mask** | Check how tokens are arranged (**data organization**), how blocks are assigned to GPU workers (**execution**) and how keys and values reach those workers (**dataflow**). |

![Two masks with 16 selected pairs touch different numbers of GPU tiles](assets/framework-4plus1plus3.png)

**Why tile alignment matters.** Both masks in the figure keep 16 pairs. A kernel that evaluates each touched 2 × 2 tile in full processes 16 positions across four aligned tiles, or 56 positions across 14 scattered tiles. The scattered mask requires **3.5× as many positions** at the same sparsity.

**Counting sparsity.** Divide the number of skipped pairs by the number of pairs the dense model could attend to. In causal attention, future keys are already excluded. For an eight-token causal sequence, the denominator is 36 pairs. Keeping only the current and previous tokens retains 15 pairs, so logical sparsity is 21/36, or **58.3%**.

## 14 attention patterns

Each row represents a query and each column a key. Blue cells show the main connections, dark gray marks structural links and orange highlights additional or long-range links. Pale cells are skipped.

![Fourteen sparse attention masks, from local windows and axial links to cluster routing and hashing](assets/support-patterns.png)

| What should a query see? | Patterns in the figure |
| --- | --- |
| Nearby tokens | **Sliding windows** move with the query. **Causal windows** keep the current and preceding tokens. **Block diagonal** masks give every token in a block the same neighborhood. |
| Distant context | **Strided** links sample at regular intervals. **Global + local** shares a few tokens across neighborhoods. **Local + random + global** adds sampled shortcuts. |
| Space and time | **Axial** attention connects positions along an axis. **Radial** attention narrows the spatial window for distant frames. **Hilbert ordering** adds neighbors along a space-filling curve. |
| Shared keys | **Column + slash** combines shared columns with diagonal bands. **Clustered top-k** selects key clusters for each query cluster. **Hashing** connects tokens assigned to the same bucket. |
| A limited compute budget | **Block top-k** fixes how many blocks survive. A **threshold** accepts every score above a cutoff, so the workload can vary by query. |

## Methods by support type

**Static** masks follow a preset rule that can vary by head, layer or step. **Dynamic** masks depend on the current input or generation history. Either approach can work with or without additional training.

| Support | Examples with and without training |
| --- | --- |
| **Static** | **Training-free** · LVSA keeps nearby frames and periodically samples distant ones.<br>**Native** · Image Transformer uses fixed spatial neighborhoods. |
| **Dynamic** | **Training-free** · DraftAttention ranks regions using the current sample.<br>**Native** · VSA learns which video cubes deserve fine attention. |

### How a query chooses its keys

| Selection rule | What changes for the query? |
| --- | --- |
| **Top-k or top-p** | Top-k fixes the number of candidates. Top-p keeps enough candidates to cover a target share of estimated attention mass. Jenga reserves high-scoring blocks first, then adds blocks until it reaches the target. |
| **Threshold or membership** | Sol-Attn compares block scores with an estimated cutoff. Reformer routes tokens into hash buckets. Both can give different queries different amounts of work. |
| **Hierarchical selection** | Light Forcing retrieves frames before ranking blocks within them. A block in a discarded frame never reaches the second selection stage. |
| **Required context** | WorldKV keeps the initial context available alongside historical chunks retrieved by camera motion and actions. |

<details>
<summary>Reuse and correction (§V-C)</summary>

**Reuse** saves work on the next evaluation. A method can carry over the mask, the statistics used to construct it, or the output itself. SVG2 reuses cluster centroids. HEART monitors changes in pooled features to decide when to refresh its decisions.

**Correction** addresses what the sparse evaluation leaves out. Dropping keys removes their value contributions and changes the normalization of the remaining weights. DiTFastAttn reuses a dense–sparse residual from a reference step. PISA estimates omitted contributions with a Taylor approximation. A dense fallback can handle cases where the estimate is unreliable.

</details>

<details>
<summary>How the GPU executes a sparse mask (§V-D)</summary>

| Cost to inspect | Design response |
| --- | --- |
| Storing a fixed mask | CalibAtt represents contiguous key ranges as intervals. ScalingAttention encodes block membership in a bitmap. |
| Building a dynamic mask | DSV combines projected scoring with incremental top-k. Sol-Attn selects and evaluates blocks in the same kernel. |
| Filling tiles and balancing work | STA moves windows in whole tiles. HyperVAttention merges small query clusters based on the resulting tile cost. |
| Moving history into device memory | ReWorld keeps a bounded GPU working set and retrieves older landmarks from host memory using the camera pose. |

</details>

### Method summaries

Expand a group to compare methods alphabetically. Each entry includes the venue, publication year and main idea.

<!-- BEGIN PAPERS: methods -->

<details>
<summary>Static support (34)</summary>

| Venue | Method and key idea |
| --- | --- |
| arXiv 2026 | **Avatar V** · native training<br>Lets generated tokens read reference video while keeping the reference computation independent. |
| ECCV 2026 | **CalibAtt** · training-free<br>Calibrates a top-p mask for each layer and head, then encodes frequently selected blocks as intervals. |
| NeurIPS 2021 | **CogView** · native training<br>Combines local image blocks with text links and randomly sampled global pivots. |
| arXiv 2025 | **Compact Attention** · training unspecified<br>Contracts windows by minimizing attention recall lost per unit of computation saved. |
| ICML 2021 | **DALL·E** · native training<br>Alternates row, column and convolutional masks while keeping text visible to image tokens. |
| NeurIPS 2024 | **DiTFastAttn** · training-free<br>Selects windows by output error and reuses the dense-to-window residual from a reference step. |
| ICCV 2025 | **DiTFastAttnV2** · training unspecified<br>Combines per-head error and measured latency in a joint optimization of compression choices. |
| arXiv 2025 | **Efficient-vDiT** · training unspecified<br>Chooses the number of global frames using hidden-state error across sampled denoising steps. |
| arXiv 2025 | **Generalized Neighborhood Attention** · training-free<br>Simulates tile costs to choose how many adjacent queries can share a neighborhood. |
| arXiv 2025 | **GRAT** · training-free<br>Groups neighboring queries to share one structured key region sized for GPU execution. |
| arXiv 2026 | **Hallo-Live** · native training<br>Uses asymmetric audio windows to expose past, synchronous and provisional future speech. |
| arXiv 2026 | **Helix4D** · native training<br>Combines a local temporal window with a first-frame reference for consistent 4D meshes. |
| ICML 2026 | **HilbertA** · training unspecified<br>Keeps tokens in Hilbert order across layers so local windows follow spatial proximity. |
| ICML 2018 | **Image Transformer** · native training<br>Restricts image self-attention to one- or two-dimensional neighborhoods. |
| arXiv 2026 | **JoyAI-Echo-1.5** · native training<br>Keeps a persistent prefix and recent chunks in the causal audio-video model. |
| arXiv 2024 | **LiteVAR** · training-free<br>Calibrates windows by retained attention mass and reuses conditional attention outputs in the unconditional branch. |
| arXiv 2026 | **LVSA** · training-free<br>Retains nearby frames densely and periodically samples complete distant frames. |
| CVPR 2023 | **MM-Diffusion** · native training<br>Shifts local cross-modal windows to connect audio and video at different time offsets. |
| arXiv 2024 | **MSC** · native training<br>Keeps high-resolution attention local and samples a broader low-resolution context at temporal strides. |
| NeurIPS 2022 | **NUWA-Infinity** · native training<br>Conditions each new patch on neighboring patches that have already been generated. |
| ECCV 2022 | **NÜWA** · native training<br>Uses joint three-dimensional neighborhoods to connect nearby positions across space and time. |
| arXiv 2024 | **Open-Sora** · native training<br>Separates within-frame attention from temporal attention at matching spatial positions. |
| arXiv 2024 | **Open-Sora Plan** · native training<br>Alternates partitions of regularly spaced tokens and groups to extend spatial and temporal coverage. |
| NeurIPS 2025 | **PAROAttention** · training unspecified<br>Reorders tokens, thresholds calibrated block sums and reuses a common mask at later steps. |
| NeurIPS 2025 | **Radial Attention** · learned or tuned components<br>Narrows spatial attention bands as frame distance grows to thin out distant interactions. |
| arXiv 2026 | **ScalingAttention** · training-free<br>Estimates mask fidelity on sampled query rows and stores a calibrated topology as a bitmap. |
| arXiv 2026 | **Sculpt4D** · native training<br>Increases the stride between retained blocks with temporal separation during 4D generation. |
| arXiv 2019 | **Sparse Transformer** · native training<br>Combines local and strided factors and rearranges strided tokens for block execution. |
| arXiv 2025 | **Sparse-vDiT** · training unspecified<br>Compares diagonal and stripe templates with dense attention, then batches heads by selected mode. |
| ICML 2025 | **STA** · training-free and tuned options<br>Calibrates per-head 3D windows and slides them in whole tiles to avoid partial blocks. |
| arXiv 2025 | **TalkingMachines** · native training<br>Preserves the initial, previous and current chunks to stabilize a streaming talking avatar. |
| arXiv 2021 | **VideoGPT** · native training<br>Extends local and strided attention over a grid of discrete video latents. |
| ECCV 2024 | **W.A.L.T.** · native training<br>Alternates spatial and spatiotemporal windows to mix information across consecutive frames. |
| CVPR 2020 | **Your Local GAN** · native training<br>Orders image positions by Manhattan distance to preserve local propagation paths. |

</details>

<details>
<summary>Dynamic support · training-free (32)</summary>

| Venue | Method and key idea |
| --- | --- |
| CVPR 2026 | **AdaCluster**<br>Seeds query and key clustering with centroids from the preceding denoising step. |
| ICCV 2025 | **AdaSpa**<br>Reuses log-sum-exp values to normalize block scores during online mask searches. |
| arXiv 2025 | **ADSA**<br>Uses earlier value features to identify redundant context during autoregressive image generation. |
| arXiv 2026 | **ClusterAttention**<br>Splits tokens into fixed-size clusters and uses weighted means to compensate for unselected clusters. |
| ICML 2026 | **DFSAttn**<br>Pools queries and keys within sub-blocks, aggregates scores into block masks and reuses them across steps. |
| arXiv 2025 | **DraftAttention**<br>Averages regional queries and keys to rank regions before computing detailed attention. |
| arXiv 2026 | **DynSparse**<br>Compares a tile maximum with running normalization statistics to bound its attention contribution. |
| ICML 2026 | **FAST-AR**<br>Uses random projections and low-bit bucket matching to retrieve relevant autoregressive history. |
| arXiv 2026 | **Focused Forcing**<br>Scores historical frame keys against current queries to retrieve context during long rollouts. |
| arXiv 2026 | **FVAttn**<br>Expands budgets on lightly loaded devices and migrates work to reduce distributed stragglers. |
| arXiv 2026 | **HeadCast**<br>Tests restricted contexts after warm-up and retains sliding windows for heads that fail fidelity checks. |
| arXiv 2026 | **HEART**<br>Detects drift in pooled features to refresh masks and coordinates head decisions at the layer level. |
| NeurIPS 2026 | **HyperVAttention**<br>Merges small query clusters by estimating rounded tile costs and the union of their selected keys. |
| NeurIPS 2025 | **Jenga**<br>Keeps a minimum fraction of top blocks, adds blocks to meet a mass target and preserves text links. |
| ICML 2026 | **Light Forcing**<br>Retrieves relevant past frames before selecting individual blocks within those frames. |
| arXiv 2026 | **Light Interaction**<br>Preserves text context and fuses block layout conversion with pooling for interactive video. |
| arXiv 2026 | **PASA**<br>Perturbs block rankings and prefetches grouped Taylor statistics to compensate skipped blocks. |
| NeurIPS 2026 | **PISA**<br>Adds Taylor estimates for omitted blocks and shares first-order statistics to limit memory reads. |
| arXiv 2025 | **RainFusion**<br>Chooses between spatial, temporal and textural patterns online using estimated retained mass. |
| arXiv 2026 | **SCOPE**<br>Clusters keys in rotary subspaces and estimates a per-head minimum count for mass-based selection. |
| arXiv 2026 | **Sol-Attn**<br>Predicts a threshold from pooled key statistics and consumes selected blocks inside the same kernel. |
| DAC 2026 | **SPADE**<br>Chooses blocking schemes by head and batches heads that share a scheme into one launch. |
| ICML 2025 | **SpargeAttention**<br>Screens blocks with pooled features and skips further work using running softmax maxima. |
| arXiv 2026 | **SparsePR**<br>Uses sampled queries to group keys and fits a low-rank residual from a small set of exact attention outputs. |
| CVPR 2026 | **SparVAR**<br>Rounds token selections to blocks and upsamples a residual from an earlier image scale. |
| ICML 2025 | **SVG**<br>Tests spatial and temporal masks on sampled queries and makes temporal keys contiguous. |
| ECCV 2026 | **SVG-EAR**<br>Ranks blocks by expected compensation error per cost and estimates the rest with cluster means. |
| NeurIPS 2025 | **SVG2**<br>Reuses centroids, selects key clusters by cumulative mass and packs each cluster contiguously. |
| ICML 2026 | **SVOO**<br>Alternates query and key clustering and reuses group assignments between scheduled updates. |
| arXiv 2026 | **Token Radius Attention**<br>Estimates token budgets from entropy and reuses warm-up masks after rounding selections to blocks. |
| arXiv 2026 | **WorldKV**<br>Keeps the initial context and retrieves historical KV chunks by matching camera motion and actions. |
| ICML 2025 | **XAttention**<br>Estimates block importance from strided antidiagonals and keeps enough estimated attention mass. |

</details>

<details>
<summary>Dynamic support · native training (13)</summary>

| Venue | Method and key idea |
| --- | --- |
| arXiv 2025 | **BSA**<br>Derives an adaptive mass target from score statistics and stores selected KV indices per query block. |
| NeurIPS 2025 | **Direct3D-S2**<br>Learns sparse 3D convolutional descriptors to score spatial blocks in a sparse volume. |
| arXiv 2026 | **ElasticDiT**<br>Shifts image blocks across layers and masks the lowest-scoring blocks using mean-pooled queries and keys. |
| arXiv 2020 | **High-Resolution Sparse Attention**<br>Propagates reference-image matches between neighboring queries and searches near existing matches. |
| CVPR 2026 | **Log-linear Sparse Attention**<br>Recursively ranks descendants of coarse groups and builds reverse index lists for backpropagation. |
| arXiv 2025 | **LongCat-Video**<br>Pools 3D video blocks and fixes the key-block count per query block to balance training work. |
| ICLR 2026 | **MoGA**<br>Learns balanced token routes and packs queries, keys and values in the same group order. |
| arXiv 2026 | **MotionCraft**<br>Uses soft top-k during training to propagate gradients through selection based on pooled scores. |
| ICLR 2020 | **Reformer**<br>Hashes projected queries and keys into buckets so nearby features can attend together. |
| TACL 2021 | **Routing Transformer**<br>Routes tokens by online spherical k-means with a fixed capacity per centroid. |
| arXiv 2026 | **Sparse Forcing**<br>Keeps a fixed-capacity memory of salient blocks and updates it alongside local sparse attention. |
| ICML 2020 | **Sparse Sinkhorn**<br>Learns to reorder blocks with Sinkhorn normalization before local attention. |
| NeurIPS 2025 | **VSA**<br>Trains a coarse selector and evaluates fine attention inside selected video cubes aligned with tiles. |

</details>

<details>
<summary>Dynamic support · learned or tuned components (9)</summary>

| Venue | Method and key idea |
| --- | --- |
| ICLR 2026 | **BLADE**<br>Jointly trains adaptive block masks and a step-distilled video generator using sampled maxima to score blocks. |
| arXiv 2025 | **DSV**<br>Fuses projected scoring with incremental top-k and shares the center query's keys across a cube. |
| arXiv 2025 | **Input-Aware Sparse Attention**<br>Uses pose keypoints to direct attention to body regions that matter for co-speech motion. |
| arXiv 2026 | **ReWorld**<br>Retrieves landmarks near the current camera pose from host memory into a bounded GPU working set. |
| ICLR 2026 | **SLA**<br>Evaluates critical blocks exactly and learns a projection of linear attention over marginal blocks. |
| arXiv 2026 | **SLA2**<br>Learns projections of pooled queries and keys with relaxed top-k routing for sparse and linear branches. |
| arXiv 2026 | **SpargeAttention2**<br>Combines top-k and top-p masks from pooled attention scores to retain a minimum context and cover diffuse attention. |
| arXiv 2025 | **USV**<br>Allocates sparsity across layers using the entropy of their attention distributions. |
| ICML 2026 | **Veda**<br>Learns per-head tile scores and overlaps loading selected KV tiles with matrix multiplication. |

</details>

<details>
<summary>Dynamic support · training unspecified (15)</summary>

| Venue | Method and key idea |
| --- | --- |
| arXiv 2026 | **Chorus II**<br>Retrieves masks from earlier requests with similar image and text conditions. |
| arXiv 2026 | **DiSC**<br>Uses temporal similarity to reuse sparsity patterns and maps mixed dense and sparse work to memory banks. |
| ICLR 2026 | **DSA**<br>Votes on patterns using local sequence slices and exchanges only neighboring KV data and shared sinks. |
| arXiv 2025 | **FG-Attn**<br>Uses different query and key group sizes and schedules the longest KV lists first. |
| arXiv 2025 | **LiteAttention**<br>Carries tile-skip decisions across denoising steps and updates the mask as additional tiles qualify. |
| ICML 2026 | **LIVEditor-14B**<br>Packs selected context and routes queries with large estimated approximation error to exact attention. |
| arXiv 2026 | **MOD-DiT**<br>Updates an attention map with new scores and reuses stored entries at skipped positions. |
| arXiv 2025 | **PSA**<br>Uses sampled maxima to allocate higher-resolution KV representations to important regions. |
| ICLR 2026 | **QuantSparse**<br>Corrects quantized sparse outputs using cached residuals and their dominant inter-step changes. |
| arXiv 2025 | **RainFusion2.0**<br>Predicts masks with block means, reorders spatiotemporal tokens and preserves first-frame links in both directions. |
| CVPR 2026 | **RAPID**<br>Reuses block scores from warm-up to prune the mask again without another scoring pass. |
| NeurIPS 2025 | **Re-ttention**<br>Rescales retained weights with a cached denominator ratio and adds a reference residual. |
| arXiv 2025 | **Rectified SpaAttn**<br>Estimates retained attention mass from pooled full-context weights and rescales the sparse result. |
| CVPR 2026 | **VecAttention**<br>Scores keys individually against pooled queries and tests each score against the running maximum. |
| arXiv 2026 | **ViewRoPE**<br>Uses camera-ray geometry to retrieve past views while preserving complete within-frame attention. |

</details>

<details>
<summary>Multiple or unspecified support types (2)</summary>

| Venue | Method and key idea |
| --- | --- |
| arXiv 2025 | **FlashOmni** · training unspecified<br>Encodes block skipping and feature caching as symbols decoded by a shared attention kernel. |
| arXiv 2025 | **FPSAttention** · learned or tuned components<br>Scales queries and keys per sparse tile to run FP8 attention with higher-precision outputs. |

</details>

<!-- END PAPERS: methods -->

## How to compare speedups

**For diffusion**, measure the cost of rebuilding the mask across denoising steps. **For autoregressive video**, measure how much key–value history each new query reads and how much of that history fits on the GPU.

Suppose attention takes 60 ms of a 100 ms generation run. A 3× faster kernel reduces attention to 20 ms. If selecting and packing blocks takes another 10 ms, the full run takes **40 + 20 + 10 = 70 ms**, a **1.43× end-to-end speedup**.

When comparing papers, match the model, resolution, frame count, sampling steps, precision and hardware. Check generation quality against each method’s dense baseline and count selection costs only once.

<details>
<summary>Which quality benchmarks and runtime metrics should I report?</summary>

| Task | Benchmarks and quality checks |
| --- | --- |
| Text-to-image | **GenEval, T2I-CompBench**<br>Object counts, attributes and spatial relations |
| Image- or text-to-video | **VBench, VBench++, T2V-CompBench**<br>Motion, consistency across frames and prompt alignment |
| Long video | **VBench-Long**<br>Whether identity and motion remain consistent over long sequences |
| World models | **ViewBench**<br>Whether returning to a location reproduces its geometry and appearance |
| Video editing | **EditVerseBench, FiVE-Bench**<br>Whether the edit succeeds while preserving unrelated content across frames |

Report attention latency and full generation time separately. Include dense warm-up steps, peak device memory and data transfer costs. For streaming, separate time to first frame from steady-state frame latency.

</details>

## Open research questions

- **Mask refresh.** When a subject leaves the frame and reappears, what signal should trigger a wider search or a return to dense attention?
- **Hardware portability.** Can a runtime choose a tile layout and kernel as sequence length, device and workload change?
- **Combined acceleration.** Under a fixed quality target, how should a model divide its time between selecting blocks, refreshing the cache and correcting skipped contributions?

## Papers by topic

Each paper is listed once under its primary topic, newest first by initial release. The year beside the venue is the publication year. Select a title to read the paper.

<!-- BEGIN PAPERS: bibliography -->

### Structural patterns

- [TRACE: Trajectory Synchronization for Training-Free Resolution Extension in Video Generation](https://arxiv.org/abs/2611.15983) · *arXiv 2026* · [Project](https://github.com/libozhu03/TRACE)
- [Squaring-the-Sphere: Distortion-Free and Seamless Panorama Generation via CubeAtlas](https://arxiv.org/abs/2610.31565) · *arXiv 2026*
- **BASA** · [Backend-Agnostic Sparse Attention for Fast High-Resolution Visual Generation](https://arxiv.org/abs/2610.08772) · *arXiv 2026* · [Code](https://github.com/lama0110/BASA)
- [ReCaVSR: One-Step Streaming Diffusion Video Super-Resolution with Recycled Latents and Learned Cache Routing](https://arxiv.org/abs/2609.37831) · *arXiv 2026* · [Code](https://github.com/kopperx/ReCaVSR)
- [Vidu S2: Real-Time Interactive, Editable, and Spatial Video Generation](https://arxiv.org/abs/2609.11638) · *arXiv 2026*
- **JoyAI-Echo-1.5** · [Long-Horizon Audio-Visual Generation for Persistent Stories and Interactive Worlds](https://arxiv.org/abs/2608.23383) · *arXiv 2026*
- [Vorch-Streamer: Extending Human Audio-Visual Generation to Real-Time Long-Form Streaming](https://arxiv.org/abs/2608.05663) · *arXiv 2026*
- [Avatar V: Scaling Video-Reference Avatar Video Generation](https://arxiv.org/abs/2606.13872) · *arXiv 2026*
- [LVSA: Training-Free Sparse Attention for Long Video Diffusion](https://arxiv.org/abs/2605.31057) · *arXiv 2026* · [Code](https://github.com/JiusiServe/LongVideoSparseAttention)
- [OSP-Next: Efficient High-Quality Video Generation with Sparse Sequence Parallelism, HiF8 Quantization, and Reinforcement Learning](https://arxiv.org/abs/2605.28691) · *arXiv 2026*
- [Helix4D: Complex 4D Mesh Generation](https://arxiv.org/abs/2605.26109) · *arXiv 2026*
- [Hallo-Live: Real-Time Streaming Joint Audio-Video Avatar Generation with Asynchronous Dual-Stream and Human-Centric Preference Distillation](https://arxiv.org/abs/2604.23632) · *arXiv 2026*
- [Sculpt4D: Generating 4D Shapes via Sparse-Attention Diffusion Transformers](https://arxiv.org/abs/2604.21592) · *arXiv 2026*
- [FlashVSR: Towards Real-Time Diffusion-Based Streaming Video Super-Resolution](https://openaccess.thecvf.com/content/CVPR2026/html/Zhuang_FlashVSR_Towards_Real-time_Diffusion-Based_Streaming_Video_Super_Resolution_CVPR_2026_paper.html) · *CVPR 2026* · [Code](https://github.com/OpenImagingLab/FlashVSR)
- [HilbertA: Hilbert-Curve-Aligned Sparse Attention for 2D Structured Data](https://proceedings.mlr.press/v306/zheng26m.html) · *ICML 2026*
- [Radial Attention: O(n log n) Sparse Attention with Energy Decay for Long Video Generation](https://arxiv.org/abs/2506.19852) · *NeurIPS 2025* · [Code](https://github.com/mit-han-lab/radial-attention)
- [HMAR: Efficient Hierarchical Masked Auto-Regressive Image Generation](https://arxiv.org/abs/2506.04421) · *CVPR 2025*
- [TalkingMachines: Real-Time Audio-Driven FaceTime-Style Video via Autoregressive Diffusion Models](https://arxiv.org/abs/2506.03099) · *arXiv 2025*
- **GRAT** · [Grouping First, Attending Smartly: Training-Free Acceleration for Diffusion Transformers](https://arxiv.org/abs/2505.14687) · *arXiv 2025*
- [Generalized Neighborhood Attention: Multi-dimensional Sparse Attention at the Speed of Light](https://arxiv.org/abs/2504.16922) · *arXiv 2025* · [Code](https://github.com/SHI-Labs/NATTEN)
- [Open-Sora: Democratizing Efficient Video Production for All](https://arxiv.org/abs/2412.20404) · *arXiv 2024* · [Code](https://github.com/hpcaitech/Open-Sora)
- [MSC: Multi-Scale Spatio-Temporal Causal Attention for Autoregressive Video Diffusion](https://arxiv.org/abs/2412.09828) · *arXiv 2024*
- [Open-Sora Plan: Open-Source Large Video Generation Model](https://arxiv.org/abs/2412.00131) · *arXiv 2024* · [Code](https://github.com/PKU-YuanGroup/Open-Sora-Plan)
- [Qihoo-T2X: An Efficient Proxy-Tokenized Diffusion Transformer for Text-to-Any-Task](https://arxiv.org/abs/2409.04005) · *arXiv 2024*
- **W.A.L.T.** · [Photorealistic Video Generation with Diffusion Models](https://arxiv.org/abs/2312.06662) · *ECCV 2024*
- [Tune-A-Video: One-Shot Tuning of Image Diffusion Models for Text-to-Video Generation](https://arxiv.org/abs/2212.11565) · *ICCV 2023*
- [MM-Diffusion: Learning Multi-Modal Diffusion Models for Joint Audio and Video Generation](https://arxiv.org/abs/2212.09478) · *CVPR 2023* · [Code](https://github.com/researchmm/MM-Diffusion)
- [NUWA-Infinity: Autoregressive over Autoregressive Generation for Infinite Visual Synthesis](https://arxiv.org/abs/2207.09814) · *NeurIPS 2022* · [Project](https://github.com/microsoft/NUWA)
- [NÜWA: Visual Synthesis Pre-training for Neural visUal World creAtion](https://arxiv.org/abs/2111.12417) · *ECCV 2022* · [Project](https://github.com/microsoft/NUWA)
- [CogView: Mastering Text-to-Image Generation via Transformers](https://arxiv.org/abs/2105.13290) · *NeurIPS 2021*
- [GODIVA: Generating Open-DomaIn Videos from nAtural Descriptions](https://arxiv.org/abs/2104.14806) · *arXiv 2021*
- [VideoGPT: Video Generation using VQ-VAE and Transformers](https://arxiv.org/abs/2104.10157) · *arXiv 2021* · [Code](https://github.com/wilson1yan/VideoGPT)
- **DALL·E** · [Zero-Shot Text-to-Image Generation](https://arxiv.org/abs/2102.12092) · *ICML 2021* · [Project](https://github.com/openai/DALL-E)
- [Your Local GAN: Designing Two Dimensional Local Attention Mechanisms for Generative Models](https://arxiv.org/abs/1911.12287) · *CVPR 2020*
- [Generating Long Sequences with Sparse Transformers](https://arxiv.org/abs/1904.10509) · *arXiv 2019* · [Code](https://github.com/openai/sparse_attention)
- [Image Transformer](https://arxiv.org/abs/1802.05751) · *ICML 2018* · [Code](https://github.com/tensorflow/tensor2tensor)

### Calibrated templates

- [DecoupAttn: Decoupled Sparse Attention for Training-Free Acceleration of Video Diffusion](https://arxiv.org/abs/2611.05917) · *arXiv 2026*
- [Sink-Sparse Hybrid Attention for Efficient Inference in T2I/T2V Diffusion Transformers](https://arxiv.org/abs/2610.22975) · *arXiv 2026*
- [Parameterized Stripe Attention for Efficient Video Generation](https://arxiv.org/abs/2609.37001) · *arXiv 2026*
- [ScalingAttention: Discovering Intrinsic Sparse Attention Topology for Video Diffusion Transformers](https://arxiv.org/abs/2606.23019) · *arXiv 2026*
- **CalibAtt** · [Accelerating Text-to-Video Generation with Calibrated Sparse Attention](https://arxiv.org/abs/2603.05503) · *ECCV 2026* · [Code](https://github.com/apple-aiml-research/ml-calibatt)
- [SALAD: Achieve High-Sparsity Attention via Efficient Linear Attention Tuning for Video Diffusion Transformer](https://arxiv.org/abs/2601.16515) · *arXiv 2026*
- [Compact Attention: Exploiting Structured Spatio-Temporal Sparsity for Fast Video Generation](https://arxiv.org/abs/2508.12969) · *arXiv 2025*
- [PAROAttention: Pattern-Aware ReOrdering for Efficient Sparse and Quantized Attention in Visual Generation Models](https://arxiv.org/abs/2506.16054) · *NeurIPS 2025* · [Code](https://github.com/jamescsq47/PAROAtten)
- [Sparse-vDiT: Unleashing the Power of Sparse Attention to Accelerate Video Diffusion Transformers](https://arxiv.org/abs/2506.03065) · *arXiv 2025* · [Project](https://github.com/Peyton-Chen/Sparse-vDiT)
- [DiTFastAttnV2: Head-wise Attention Compression for Multi-Modality Diffusion Transformers](https://arxiv.org/abs/2503.22796) · *ICCV 2025*
- [Efficient-vDiT: Efficient Video Diffusion Transformers With Attention Tile](https://arxiv.org/abs/2502.06155) · *arXiv 2025*
- **STA** · [Fast Video Generation with Sliding Tile Attention](https://arxiv.org/abs/2502.04507) · *ICML 2025* · [Code](https://github.com/hao-ai-lab/FastVideo)
- [LiteVAR: Compressing Visual Autoregressive Modelling with Efficient Attention and Quantization](https://arxiv.org/abs/2411.17178) · *arXiv 2024*
- [DiTFastAttn: Attention Compression for Diffusion Transformer Models](https://arxiv.org/abs/2406.08552) · *NeurIPS 2024* · [Code](https://github.com/thu-nics/DiTFastAttn)

### Pooling and regional scoring

- [PARK: Accurate Block Retrieval for Sparse Attention in Video Diffusion Transformers](https://arxiv.org/abs/2609.38978) · *arXiv 2026*
- [DraftAttention2: Fast Video Diffusion with Low-Resolution-Guided Mixed-Precision Attention](https://arxiv.org/abs/2609.32628) · *arXiv 2026* · [Project](https://github.com/anemoi-project/anemoi)
- [MotionCraft: Latent World Modeling with Sparse Attention for Visual Upscaling](https://arxiv.org/abs/2608.08553) · *arXiv 2026*
- [Wonder: Video World Model Done Better](https://arxiv.org/abs/2607.26037) · *arXiv 2026*
- [Sol-Attn: Accelerating Video Generation Inference via On-the-Fly Attention Sparsification](https://arxiv.org/abs/2607.24027) · *arXiv 2026*
- [Light Interaction: Training-Free Inference Acceleration for Interactive Video World Models](https://arxiv.org/abs/2605.31158) · *arXiv 2026*
- [Veda: Scalable Video Diffusion via Distilled Sparse Attention](https://arxiv.org/abs/2605.30325) · *ICML 2026*
- [DFSAttn: Dynamic Fine-grained Sparse Attention for Efficient Video Generation](https://arxiv.org/abs/2605.23445) · *ICML 2026* · [Code](https://github.com/jessica-hujie/DFSAttn)
- **BA-Att** · [Efficient Long-Context Modeling in Diffusion Language Models via Block Approximate Sparse Attention](https://arxiv.org/abs/2605.19726) · *CVPR Findings 2026*
- [ElasticDiT: Efficient Diffusion Transformers via Elastic Architecture and Sparse Attention for High-Resolution Image Generation on Mobile Devices](https://arxiv.org/abs/2605.15684) · *arXiv 2026*
- [HEART: Exploiting Head Heterogeneity in Sparse Attention for Video Diffusion](https://arxiv.org/abs/2605.14513) · *arXiv 2026*
- [LIVEditor-14B: Lightning Unified Video Editing via In-Context Sparse Attention](https://arxiv.org/abs/2605.04569) · *ICML 2026* · [Code](https://github.com/xie-lab-ml/Lightning-Unified-Video-Editor-via-In-Context-Sparse-Attention)
- **PASA** · [Ride the Wave: Precision-Allocated Sparse Attention for Smooth Video Generation](https://arxiv.org/abs/2604.12219) · *arXiv 2026*
- [VecAttention: Vector-wise Sparse Attention for Accelerating Long Context Inference](https://arxiv.org/abs/2603.29494) · *CVPR 2026* · [Code](https://github.com/anminliu/VecAttention)
- [SpargeAttention2: Trainable Sparse Attention via Hybrid Top-k+Top-p Masking and Distillation Fine-Tuning](https://arxiv.org/abs/2602.13515) · *arXiv 2026*
- [SLA2: Sparse-Linear Attention with Learnable Routing and QAT](https://arxiv.org/abs/2602.12675) · *arXiv 2026*
- [PISA: Piecewise Sparse Attention Is Wiser for Efficient Diffusion Transformers](https://arxiv.org/abs/2602.01077) · *NeurIPS 2026* · [Code](https://github.com/xie-lab-ml/piecewise-sparse-attention)
- [RainFusion2.0: Temporal-Spatial Awareness and Hardware-Efficient Block-wise Sparse Attention](https://arxiv.org/abs/2512.24086) · *arXiv 2025*
- [PSA: Pyramid Sparse Attention for Efficient Video Understanding and Generation](https://arxiv.org/abs/2512.04025) · *arXiv 2025* · [Code](https://github.com/ziplab/Pyramid-Sparse-Attention)
- [Rectified SpaAttn: Revisiting Attention Sparsity for Efficient Video Generation](https://arxiv.org/abs/2511.19835) · *arXiv 2025* · [Code](https://github.com/BienLuky/Rectified-SpaAttn)
- [LongCat-Video Technical Report](https://arxiv.org/abs/2510.22200) · *arXiv 2025* · [Code](https://github.com/meituan-longcat/LongCat-Video)
- [SLA: Beyond Sparsity in Diffusion Transformers via Fine-Tunable Sparse-Linear Attention](https://arxiv.org/abs/2509.24006) · *ICLR 2026* · [Code](https://github.com/thu-ml/SLA)
- [FG-Attn: Leveraging Fine-Grained Sparse Attention in Video Diffusion Models](https://arxiv.org/abs/2509.16518) · *arXiv 2025*
- [Direct3D-S2: Gigascale 3D Generation Made Easy with Spatial Sparse Attention](https://arxiv.org/abs/2505.17412) · *NeurIPS 2025* · [Code](https://github.com/DreamTechAI/Direct3D-S2)
- [VSA: Faster Video Diffusion with Trainable Sparse Attention](https://arxiv.org/abs/2505.13389) · *NeurIPS 2025* · [Code](https://github.com/hao-ai-lab/FastVideo)
- [DraftAttention: Fast Video Diffusion via Low-Resolution Attention Guidance](https://arxiv.org/abs/2505.14708) · *arXiv 2025* · [Code](https://github.com/shawnricecake/draft-attention)
- [SpargeAttention: Accurate and Training-free Sparse Attention Accelerating Any Model Inference](https://arxiv.org/abs/2502.18137) · *ICML 2025* · [Code](https://github.com/thu-ml/SpargeAttn)

### Sampling and statistical scoring

- [InstaGen: Group-Shared Importance Sampling for Fast Video Generation](https://arxiv.org/abs/2611.08610) · *arXiv 2026*
- [AB-Attention: Accurate Block Attention for Accelerating Video Diffusion Transformers](https://arxiv.org/abs/2610.39663) · *arXiv 2026* · [Code](https://github.com/InfRec-Cardinal/AB-Attention)
- **GSRS** · [Sparse Attention for Video Generation Acceleration via Growing Sparsity and Reduced Search](https://arxiv.org/abs/2610.21129) · *arXiv 2026*
- [Competition Domains Matter: Selective Head Globalization for Training-Free Sparse Attention in Video Diffusion Transformers](https://arxiv.org/abs/2610.14672) · *arXiv 2026*
- **SparsePR** · [Partition the Support, Reconstruct the Residual: Training-Free Sparse Attention for Video Generation and World Models](https://arxiv.org/abs/2608.18484) · *arXiv 2026* · [Project](https://github.com/PardisTaghavi/SparsePR)
- [Token Radius Attention for Efficient Video Generation](https://arxiv.org/abs/2608.02504) · *arXiv 2026* · [Code](https://github.com/IF-LAB-PKU/Token-Radius-Attention)
- **Entropy-aware KV** · [Entropy-Aware Dynamic KV Cache Sparsification for Autoregressive Image Generation and Editing](https://proceedings.mlr.press/v306/tong26k.html) · *ICML 2026*
- **DynSparse** · [Training-free sparse attention based on cumulative energy filtering](https://arxiv.org/abs/2606.16317) · *arXiv 2026*
- [DSA: Efficient Inference For Video Generation Models via Distributed Sparse Attention](https://proceedings.iclr.cc/paper_files/paper/2026/file/c3728248f3c627d1f16ca5726cdf83f5-Paper-Conference.pdf) · *ICLR 2026*
- [BLADE: Block-Sparse Attention Meets Step Distillation for Efficient Video Generation](https://arxiv.org/abs/2508.10774) · *ICLR 2026*
- [RainFusion: Adaptive Video Generation Acceleration via Multi-Dimensional Visual Redundancy](https://arxiv.org/abs/2505.21036) · *arXiv 2025*
- [XAttention: Block Sparse Attention with Antidiagonal Scoring](https://arxiv.org/abs/2503.16428) · *ICML 2025* · [Code](https://github.com/mit-han-lab/x-attention)
- **SVG** · [Sparse VideoGen: Accelerating Video Diffusion Transformers with Spatial-Temporal Sparsity](https://arxiv.org/abs/2502.01776) · *ICML 2025* · [Code](https://github.com/svg-project/Sparse-VideoGen)
- [Semantic Layout Manipulation with High-Resolution Sparse Attention](https://arxiv.org/abs/2012.07288) · *arXiv 2020*

### Hashing, clustering and projection

- [Token2Tile: Token-Wise Sparse Attention with Tile Execution through a Low-Rank Space for Video DiTs](https://arxiv.org/abs/2611.17930) · *arXiv 2026*
- [ESTRA: Enabling Extreme Attention Sparsity for Training-Free Video Diffusion Acceleration](https://arxiv.org/abs/2611.10448) · *arXiv 2026*
- [CineMem: Attention-Aligned Fine-grained Memory Retrieval for Multi-Shot Long Video Generation](https://arxiv.org/abs/2610.17926) · *arXiv 2026*
- [iCATS: Fast Video Generation via Interaction-Aware Sparse Attention and Timestep-Adaptive Sparsity](https://arxiv.org/abs/2610.11302) · *NeurIPS 2026*
- [ClusterAttention: A training-free speedup of bidirectional attention](https://arxiv.org/abs/2608.26965) · *arXiv 2026*
- [SCOPE: Subspace Clustering with Online Per-Head Top-K Estimation for Sparse Video Attention](https://arxiv.org/abs/2608.12780) · *arXiv 2026*
- [HyperVAttention: Efficient Sparse Attention with Spatio-Temporal Clustering for Video Diffusion](https://arxiv.org/abs/2607.03012) · *NeurIPS 2026*
- [AdaCluster: Adaptive Query-Key Clustering for Sparse Attention in Video Generation](https://arxiv.org/abs/2604.18348) · *CVPR 2026* · [Code](https://github.com/USTC-MLSys/Adacluster)
- **SVOO** · [Attention Sparsity is Input-Stable: Training-Free Sparse Attention for Video Generation via Offline Sparsity Profiling and Online QK Co-Clustering](https://arxiv.org/abs/2603.18636) · *ICML 2026* · [Code](https://github.com/Mutual-Luo/SVOO)
- [SVG-EAR: Parameter-Free Linear Compensation for Sparse Video Generation via Error-aware Routing](https://arxiv.org/abs/2603.08982) · *ECCV 2026* · [Code](https://github.com/svg-project/Sparse-VideoGen)
- **FAST-AR** · [Fast Autoregressive Video Diffusion and World Models with Temporal Cache Compression and Sparse Attention](https://arxiv.org/abs/2602.01801) · *ICML 2026*
- **SVG2** · [Sparse VideoGen2: Accelerate Video Generation with Sparse Attention via Semantic-Aware Permutation](https://arxiv.org/abs/2505.18875) · *NeurIPS 2025* · [Code](https://github.com/svg-project/Sparse-VideoGen)
- [DSV: Exploiting Dynamic Sparsity to Accelerate Large-Scale Video DiT Training](https://arxiv.org/abs/2502.07590) · *arXiv 2025*
- [Efficient Content-Based Sparse Attention with Routing Transformers](https://arxiv.org/abs/2003.05997) · *TACL 2021*
- [Reformer: The Efficient Transformer](https://arxiv.org/abs/2001.04451) · *ICLR 2020* · [Code](https://github.com/google/trax)

### Learned scoring

- [Learning-to-Memorize: Dynamic Context Management for Long-Horizon Autoregressive Video Generation](https://arxiv.org/abs/2611.01858) · *NeurIPS 2026*
- [MosaiChunk: Compositing Spatio-Temporal Memory for Autoregressive Video Generation](https://arxiv.org/abs/2610.02153) · *arXiv 2026*
- [MoGA: Mixture-of-Groups Attention for End-to-End Long Video Generation](https://arxiv.org/abs/2510.18692) · *ICLR 2026*
- [Sparse Sinkhorn Attention](https://arxiv.org/abs/2002.11296) · *ICML 2020*

[↑ Paper index](#paper-index)

### Image generation

- [dit.xpu: Taming DiT Sparse Inference on Mobile SoCs](https://arxiv.org/abs/2611.19261) · *arXiv 2026* · [Code](https://github.com/IF-LAB-PKU/dit.xpu)
- [UniCache: Task- and Type-Aware KV Cache Compression for Unified Multimodal Models](https://arxiv.org/abs/2609.32831) · *arXiv 2026*
- **Diagonal sparsity** · [Understanding and Exploiting Diagonal Attention Sparsity in Autoregressive Image Generation](https://arxiv.org/abs/2609.19702) · *arXiv 2026*
- [DiSC: Resolution-Scalable Acceleration of Diffusion Models by Exploiting Sparsity and Cached Token Reuse with Hash-based Distribution](https://arxiv.org/abs/2605.25798) · *arXiv 2026*
- [AccelAes: Accelerating Diffusion Transformers for Training-Free Aesthetic-Enhanced Image Generation](https://arxiv.org/abs/2603.12575) · *ECCV 2026* · [Code](https://github.com/xuanhuayin/AccelAes)
- [SparVAR: Exploring Sparsity in Visual AutoRegressive Modeling for Training-Free Acceleration](https://arxiv.org/abs/2602.04361) · *CVPR 2026* · [Code](https://github.com/CAS-CLab/SparVAR)
- [Trainable Log-linear Sparse Attention for Efficient Diffusion Transformers](https://arxiv.org/abs/2512.16615) · *CVPR 2026* · [Code](https://github.com/SingleZombie/LLSA)
- **Hilbert Local Attention** · [Hilbert-Guided Sparse Local Attention](https://arxiv.org/abs/2511.05832) · *ICLR 2026*
- **ADSA** · [Make It Efficient: Dynamic Sparse Attention for Autoregressive Image Generation](https://arxiv.org/abs/2506.18226) · *arXiv 2025*
- [Chipmunk: Training-Free Acceleration of Diffusion Transformers with Dynamic Column-Sparse Deltas](https://arxiv.org/abs/2506.03275) · *arXiv 2025*
- [Re-ttention: Ultra Sparse Visual Generation via Attention Statistical Reshape](https://arxiv.org/abs/2505.22918) · *NeurIPS 2025* · [Code](https://github.com/cccrrrccc/Re-ttention)
- [PLADIS: Pushing the Limits of Attention in Diffusion Models at Inference Time by Leveraging Sparsity](https://arxiv.org/abs/2503.07677) · *ICCV 2025*
- [CLEAR: Conv-Like Linearization Revs Pre-Trained Diffusion Transformers Up](https://arxiv.org/abs/2412.16112) · *NeurIPS 2025* · [Code](https://github.com/Huage001/CLEAR)
- [DynaST: Dynamic Sparse Transformer for Exemplar-Guided Image Generation](https://arxiv.org/abs/2207.06124) · *ECCV 2022* · [Code](https://github.com/Huage001/DynaST)

### Video generation

- [PoCoAttn: Position-Content Collaborative Sparse Attention for Fast and High-Fidelity Video Generation](https://arxiv.org/abs/2611.20307) · *arXiv 2026*
- [OneReel: Efficient Multi-Scene Video Generation with Scene-Structured Attention](https://arxiv.org/abs/2611.10594) · *arXiv 2026*
- [Sparsity Should Be ALLOTted by Output: Training-Free Allocation of Block-Sparse Attention for Video Diffusion Transformers](https://arxiv.org/abs/2610.29441) · *arXiv 2026*
- [RECAP: Reciprocal Sparse Attention and Hierarchical Caching for Efficient Video Diffusion](https://arxiv.org/abs/2610.26244) · *arXiv 2026* · [Code](https://github.com/lyraxtg/RECAP)
- [MC-Sparse: Deconstructing and Closing the Dense-Sparse Attention Gap in Diffusion Transformers](https://arxiv.org/abs/2610.06801) · *arXiv 2026*
- [Carnator: Fast Text-to-Video Generation with Generation-Native Compatibility-Guided Cross-Request Reuse](https://arxiv.org/abs/2609.32420) · *arXiv 2026*
- [SparkDiffusion: Mitigating the High-Sparsity Trap — A Unified Framework for up to 265× Single-GPU Acceleration of Visual Generation](https://arxiv.org/abs/2609.23153) · *arXiv 2026* · [Project](https://github.com/AlibabaResearch/SparkDiffusion)
- **LoSA for video** · [LoSA: Near-Lossless Sparse Attention for Training-Free Video Diffusion Acceleration](https://arxiv.org/abs/2608.12032) · *arXiv 2026*
- [SPADE: An Input-Adaptive Sparse Attention Engine for Fast Video Diffusion Models Inference](https://arxiv.org/abs/2608.03335) · *DAC 2026* · [Code](https://github.com/6somehow/DAC-SPADE)
- [FVAttn: Adaptive Sparse Attention with Runtime Load Balancing for Video Generation](https://arxiv.org/abs/2607.16190) · *arXiv 2026*
- [RAPID: Reusing Attention Sparsity with Inter-step Adaptation for Efficient Video Diffusion](https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_RAPID_Reusing_Attention_Sparsity_with_Inter-step_Adaptation_for_Efficient_Video_CVPR_2026_paper.pdf) · *CVPR 2026*
- [VMonarch: Efficient Video Diffusion Transformers with Structured Attention](https://arxiv.org/abs/2601.22275) · *arXiv 2026* · [Code](https://github.com/EricLina/VMonarch)
- **MOD-DiT** · [Mixture of Distributions Matters: Dynamic Sparse Attention for Efficient Video Diffusion Transformers](https://arxiv.org/abs/2601.11641) · *arXiv 2026*
- [USV: Unified Sparsification for Accelerating Video Diffusion Models](https://arxiv.org/abs/2512.05754) · *arXiv 2025*
- [LiteAttention: A Temporal Sparse Attention for Diffusion Transformers](https://arxiv.org/abs/2511.11062) · *arXiv 2025* · [Code](https://github.com/moonmath-ai/LiteAttention)
- [QuantSparse: Comprehensively Compressing Video Diffusion Transformer with Model Quantization and Attention Sparsification](https://arxiv.org/abs/2509.23681) · *ICLR 2026* · [Project](https://github.com/wlfeng0509/QuantSparse)
- **BSA** · [Bidirectional Sparse Attention for Faster Video Diffusion Training](https://arxiv.org/abs/2509.01085) · *arXiv 2025*
- [FPSAttention: Training-Aware FP8 and Sparsity Co-Design for Fast Video Diffusion](https://arxiv.org/abs/2506.04648) · *arXiv 2025*
- [VORTA: Efficient Video Diffusion via Routing Sparse Attention](https://arxiv.org/abs/2505.18809) · *NeurIPS 2025* · [Code](https://github.com/wenhao728/VORTA)
- **Jenga** · [Training-Free Efficient Video Generation via Dynamic Token Carving](https://arxiv.org/abs/2505.16864) · *NeurIPS 2025* · [Code](https://github.com/JIA-Lab-research/Jenga)

### Long video

- [Reference Forcing: Long Video Generation with Region-Guided Drift Correction](https://arxiv.org/abs/2611.21559) · *arXiv 2026*
- [ScoutCache: Efficient Few-Step Autoregressive Video Diffusion via Conditional Readout and Selective Caching](https://arxiv.org/abs/2611.21038) · *arXiv 2026*
- **Semantic KV compression** · [Semantically Aligned KV Cache Compression for Efficient Agentic Autoregressive Video Generation](https://arxiv.org/abs/2611.11452) · *arXiv 2026*
- **DASA** · [Dynamics-Aware Sparse Attention for Efficient Autoregressive Video Diffusion](https://arxiv.org/abs/2610.26262) · *NeurIPS 2026*
- [Memory Forcing: Attendable Mid-Horizon History for Streaming Video Generation](https://arxiv.org/abs/2610.11756) · *arXiv 2026*
- [WaveAlign: Cache-Aware Query-Row Scheduling for Sparse Attention in Long-Video Generation](https://arxiv.org/abs/2609.34814) · *arXiv 2026*
- [DensityKV: Density-Guided KV Cache Compression for Long Video Generation](https://arxiv.org/abs/2608.27922) · *arXiv 2026* · [Code](https://github.com/ZhaoWQQ/DensityKV)
- [RECAP-Forcing: Retaining Content Appearances for Long Video Generation](https://arxiv.org/abs/2608.26671) · *arXiv 2026*
- [DynamicRad: Content-Adaptive Sparse Attention for Long Video Diffusion](https://arxiv.org/abs/2604.20470) · *NeurIPS 2026* · [Code](https://github.com/Adamlong3/DynamicRad)
- [HoloCine: Holistic Generation of Cinematic Multi-Shot Long Video Narratives](https://arxiv.org/abs/2510.20822) · *CVPR 2026*
- [Mixture of Contexts for Long Video Generation](https://arxiv.org/abs/2508.21058) · *arXiv 2025*
- [VMoBA: Mixture-of-Block Attention for Video Diffusion Models](https://arxiv.org/abs/2506.23858) · *arXiv 2025* · [Code](https://github.com/KlingAIResearch/VMoBA)
- **AdaSpa** · [Training-free and Adaptive Sparse Attention for Efficient Long Video Generation](https://arxiv.org/abs/2502.21079) · *ICCV 2025*

### Streaming

- [DeCoPrune: Efficient KV-Cache Pruning for Autoregressive Video Diffusion via Denoising Consistency](https://arxiv.org/abs/2609.39096) · *arXiv 2026* · [Code](https://github.com/DeCoPrune/CMBench)
- [UnStep: Training-Free Acceleration of Causal Video Diffusion with Fewer Steps Than Distillation](https://arxiv.org/abs/2609.32518) · *arXiv 2026*
- [SparSTAR: Sparse Attention for SpaceTime AutoRegressive Video Synthesis](https://arxiv.org/abs/2608.10519) · *arXiv 2026*
- [HeadCast: Casting Attention Heads for Efficient Autoregressive Video Generation](https://arxiv.org/abs/2607.20125) · *arXiv 2026* · [Code](https://github.com/sjlgaga/HeadCast)
- [Focused Forcing: Content-Aware Per-Frame KV Selection for Efficient Autoregressive Video Diffusion](https://arxiv.org/abs/2605.18346) · *arXiv 2026* · [Project](https://github.com/caipeiliang2004/Focused-Forcing)
- [Sparse Forcing: Native Trainable Sparse Attention for Real-time Autoregressive Diffusion Video Generation](https://arxiv.org/abs/2604.21221) · *arXiv 2026*
- [MonarchRT: Efficient Attention for Real-Time Video Generation](https://arxiv.org/abs/2602.12271) · *arXiv 2026*
- [Light Forcing: Accelerating Autoregressive Video Diffusion via Sparse Attention](https://arxiv.org/abs/2602.04789) · *ICML 2026* · [Code](https://github.com/chengtao-lv/LightForcing)

### Video editing

- [QASK-Edit: Adaptive Sparse Attention Across Queries and Key Sources for Efficient Video Editing](https://arxiv.org/abs/2611.20704) · *arXiv 2026*
- [Chorus II: Cross-Request Sparsity Reuse for Efficient Image-to-Video Generation](https://arxiv.org/abs/2606.25040) · *arXiv 2026*
- [Sol Video Inference Engine: Agent-Native Full-Stack Acceleration Framework for Efficient Video Generation](https://arxiv.org/abs/2606.23743) · *arXiv 2026*
- [SimInsert: Seamless Video Object Insertion via Regional Sparse Attention Fusion](https://arxiv.org/abs/2605.23245) · *ICME 2026*
- [SkyReels-V4: Multi-modal Video-Audio Generation, Inpainting and Editing model](https://arxiv.org/abs/2602.21818) · *arXiv 2026*
- [db-SP: Accelerating Sparse Attention for Visual Generative Models with Dual-Balanced Sequence Parallelism](https://arxiv.org/abs/2511.23113) · *arXiv 2025* · [Code](https://github.com/thu-nics/db-SP)
- [FlashOmni: A Unified Sparse Attention Engine for Diffusion Transformers](https://arxiv.org/abs/2509.25401) · *arXiv 2025*
- [DiTVR: Zero-Shot Diffusion Transformer for Video Restoration](https://arxiv.org/abs/2508.07811) · *arXiv 2025*

[↑ Paper index](#paper-index)

### World models

- [DreamFAR: Real-Time and Long-Horizon Interaction with Diverse Objects](https://arxiv.org/abs/2611.22001) · *arXiv 2026*
- [Velox: Spatial Memory Makes World Models Efficient](https://arxiv.org/abs/2610.22311) · *arXiv 2026*
- [WorldAttention: An Efficient Attention Architecture for Interactive Video World Models](https://arxiv.org/abs/2609.34606) · *arXiv 2026* · [Code](https://github.com/alibaba-damo-academy/WorldAttention)
- [ReWorld: An Interactive World Model with Long-Horizon Memory](https://arxiv.org/abs/2608.23565) · *arXiv 2026*
- [Gamma-World: Generative Multi-Agent World Modeling Beyond Two Players](https://arxiv.org/abs/2605.28816) · *arXiv 2026*
- [X-Foresight: A Joint Vision-Action Causal Forecasting Network via Predictive World Modeling](https://arxiv.org/abs/2605.24892) · *arXiv 2026*
- [WorldKV: Efficient World Memory with World Retrieval and Compression](https://arxiv.org/abs/2605.22718) · *arXiv 2026* · [Code](https://github.com/cvlab-kaist/WorldKV)
- **ViewRoPE** · [Geometry-Aware Rotary Position Embedding for Consistent Video World Model](https://arxiv.org/abs/2602.07854) · *arXiv 2026*
- [GigaWorld-0: World Models as Data Engine to Empower Embodied AI](https://arxiv.org/abs/2511.19861) · *arXiv 2025*

### 3D and 4D

- [Zebra3D: Efficient Hybrid Foundation Models For Scalable 3D Reconstruction](https://arxiv.org/abs/2610.12727) · *arXiv 2026*
- [UltraTex: Unleashing 2K Multi-View Diffusion for 3D Texturing](https://arxiv.org/abs/2609.23169) · *arXiv 2026*
- **Local-to-global 3D** · [Think Locally, Refine Globally for Memory-Efficient 3D Reconstruction](https://arxiv.org/abs/2609.21437) · *arXiv 2026*
- [Full-4D: Generating Full-Scope 4D Scenes from a Single-View Video](https://arxiv.org/abs/2605.25500) · *arXiv 2026*
- [Z-Order Transformer for Feed-Forward Gaussian Splatting](https://arxiv.org/abs/2605.13465) · *CVPR 2026*
- [AnyRecon: Arbitrary-View 3D Reconstruction with Video Diffusion Model](https://arxiv.org/abs/2604.19747) · *arXiv 2026*
- [LSRM: High-Fidelity Object-Centric Reconstruction via Scaled Context Windows](https://arxiv.org/abs/2604.05182) · *arXiv 2026*
- [Articulate That Object Part (ATOP): 3D Part Articulation via Text and Motion Personalization](https://arxiv.org/abs/2502.07278) · *ACM TOG 2026*

### Audio-visual generation

- **Synchrony-aware attention** · [Efficient Audio-Visual Generation via Synchrony-Aware Cross-Modal Sparse Attention](https://arxiv.org/abs/2608.15522) · *arXiv 2026*
- [Input-Aware Sparse Attention for Real-Time Co-Speech Video Generation](https://arxiv.org/abs/2510.02617) · *arXiv 2025*

[↑ Paper index](#paper-index)

### Systems and hardware

- [KPage: Cross-Block Page Compaction for Hardware-Efficient Sparse Attention](https://arxiv.org/abs/2610.28096) · *arXiv 2026*
- [SparSP: Exploiting Communication Sparsity for Sequence-Parallel Video DiTs](https://arxiv.org/abs/2609.32197) · *arXiv 2026*
- **Logical mask execution** · [Decoupling Logical Masks from GPU Execution for Dynamic Block-Sparse Attention](https://arxiv.org/abs/2609.25869) · *arXiv 2026*
- [FlashPrefill V2: Block-Sparse Prefill Attention for Long-Context LLM Serving](https://arxiv.org/abs/2608.19758) · *arXiv 2026*
- **Near-memory serving** · [Heterogeneous LLM Serving with General-Purpose Processing-Near-Memory for Retrieval-Based Sparse Attention](https://arxiv.org/abs/2608.03555) · *arXiv 2026*
- [CoSA: Accelerating Long-Context Inference via Proxy-Kernel Co-Designed Sparse Attention](https://arxiv.org/abs/2607.25291) · *arXiv 2026* · [Code](https://github.com/Tencent/AngelSlim)
- [RIS-Kernel: A Model-Agnostic Architecture for Long-Context LLM Inference via Sparse Attention](https://arxiv.org/abs/2607.21927) · *arXiv 2026*
- [DSTAR: Accelerating Diffusion Transformers via Spatial and Temporal Redundancy Reduction](https://arxiv.org/abs/2607.15846) · *MICRO 2026*
- [LiteTopK: Exploiting the Curse of Dimensionality for a Fused Indexer-TopK Kernel in Long-Context Sparse Attention](https://arxiv.org/abs/2607.11976) · *arXiv 2026*
- [Vortex: Efficient and Programmable Sparse Attention Serving for AI Agents](https://arxiv.org/abs/2606.06453) · *arXiv 2026*
- [Salca: A Sparsity-Aware Hardware Accelerator for Efficient Long-Context Attention Decoding](https://arxiv.org/abs/2604.24820) · *arXiv 2026*
- **DSA access patterns** · [Dynamic Sparse Attention: Access Patterns and Architecture](https://arxiv.org/abs/2603.13430) · *arXiv 2026*
- [IndexCache: Accelerating Sparse Attention via Cross-Layer Index Reuse](https://arxiv.org/abs/2603.12201) · *arXiv 2026*
- [FAST-Prefill: FPGA Accelerated Sparse Attention for Long Context LLM Prefill](https://arxiv.org/abs/2602.20515) · *arXiv 2026*
- [Designing Spatial Architectures for Sparse Attention: STAR Accelerator via Cross-Stage Tiling](https://arxiv.org/abs/2512.20198) · *arXiv 2025*
- [PADE: A Predictor-Free Sparse Attention Accelerator via Unified Execution and Stage Fusion](https://arxiv.org/abs/2512.14322) · *HPCA 2026*
- [BLASST: Dynamic BLocked Attention Sparsity via Softmax Thresholding](https://arxiv.org/abs/2512.12087) · *arXiv 2025*
- [MTraining: Distributed Dynamic Sparse Attention for Efficient Ultra-Long Context Training](https://arxiv.org/abs/2510.18830) · *arXiv 2025* · [Project](https://github.com/microsoft/MInference)
- [NOSA: Native and Offloadable Sparse Attention](https://arxiv.org/abs/2510.13602) · *EMNLP 2026* · [Code](https://github.com/thunlp/NOSA)
- [SparseServe: Unlocking Parallelism for Dynamic Sparse Attention in Long-Context LLM Serving](https://arxiv.org/abs/2509.24626) · *arXiv 2025*
- [FSA: An Alternative Efficient Implementation of Native Sparse Attention Kernel](https://arxiv.org/abs/2508.18224) · *arXiv 2025* · [Code](https://github.com/Relaxed-System-Lab/Flash-Sparse-Attention)
- [Fused3S: Fast Sparse Attention on Tensor Cores](https://arxiv.org/abs/2505.08098) · *arXiv 2025*
- [Progressive Sparse Attention: Algorithm and System Co-design for Efficient Attention in LLM Serving](https://arxiv.org/abs/2503.00392) · *arXiv 2025*
- [LServe: Efficient Long-sequence LLM Serving with Unified Sparse Attention](https://arxiv.org/abs/2502.14866) · *MLSys 2025* · [Code](https://github.com/mit-han-lab/omniserve)
- [SPLAT: A framework for optimised GPU code-generation for SParse reguLar ATtention](https://arxiv.org/abs/2407.16847) · *ASPLOS 2025*
- [CPSAA: Accelerating Sparse Attention using Crossbar-based Processing-In-Memory Architecture](https://arxiv.org/abs/2210.06696) · *arXiv 2022*
- [Adaptable Butterfly Accelerator for Attention-based NNs via Hardware and Algorithm Co-design](https://arxiv.org/abs/2209.09570) · *arXiv 2022*
- [Sparse Attention Acceleration with Synergistic In-Memory Pruning and On-Chip Recomputation](https://arxiv.org/abs/2209.00606) · *MICRO 2022*
- **Length-adaptive FPGA** · [A Length Adaptive Algorithm-Hardware Co-design of Transformer on FPGA Through Sparse Attention and Dynamic Pipelining](https://arxiv.org/abs/2208.03646) · *DAC 2022*
- [SALO: An Efficient Spatial Accelerator Enabling Hybrid Sparse Attention Mechanisms for Long Sequences](https://arxiv.org/abs/2206.14550) · *DAC 2022*
- [Accelerating Attention through Gradient-Based Learned Runtime Pruning](https://arxiv.org/abs/2204.03227) · *ISCA 2022*
- [DOTA: Detect and Omit Weak Attentions for Scalable Transformer Acceleration](https://researchportal.hkust.edu.hk/en/publications/dota-detect-and-omitweak-attentions-for-scalable-transformer-acce/) · *ASPLOS 2022*
- [Dynamic N:M Fine-grained Structured Sparse Attention Mechanism](https://arxiv.org/abs/2203.00091) · *arXiv 2022*
- [Transformer Acceleration with Dynamic Sparse Attention](https://arxiv.org/abs/2110.11299) · *arXiv 2021*
- [Energon: Towards Efficient Acceleration of Transformers Using Dynamic Sparse Attention](https://arxiv.org/abs/2110.09310) · *arXiv 2021*
- [Sanger: A Co-Design Framework for Enabling Sparse Attention using Reconfigurable Architecture](https://liqianglu-zju.github.io/files/conference/2021/MICRO_2021_Sanger.pdf) · *MICRO 2021*
- [ELSA: Hardware-Software Co-design for Efficient, Lightweight Self-Attention Mechanism in Neural Networks](https://taejunham.github.io/data/elsa_isca21.pdf) · *ISCA 2021*
- [A³: Accelerating Attention Mechanisms in Neural Networks with Approximation](https://arxiv.org/abs/2002.10941) · *HPCA 2020*

### Training-free algorithms

- [PulseCol: Periodically Refreshed Column-Sparse Attention for Accelerating Diffusion Language Models](https://arxiv.org/abs/2605.20813) · *arXiv 2026*
- **LoSA for language** · [LoSA: Locality Aware Sparse Attention for Block-Wise Diffusion Language Models](https://arxiv.org/abs/2604.12056) · *arXiv 2026*
- [RESA: Bringing Back What Sparse Attention Ignores with Residual Estimation](https://proceedings.iclr.cc/paper_files/paper/2026/file/89bd6217280d1417370c89ee493ba3c7-Paper-Conference.pdf) · *ICLR 2026*
- [SparseD: Sparse Attention for Diffusion Language Models](https://arxiv.org/abs/2509.24014) · *ICLR 2026* · [Code](https://github.com/INV-WZQ/SparseD)
- [Delta Attention: Fast and Accurate Sparse Attention Inference by Delta Correction](https://arxiv.org/abs/2505.11254) · *arXiv 2025*
- [FlexPrefill: A Context-Aware Sparse Attention Mechanism for Efficient Long-Sequence Inference](https://arxiv.org/abs/2502.20766) · *ICLR 2025*
- [Twilight: Adaptive Attention Sparsity with Hierarchical Top-p Pruning](https://arxiv.org/abs/2502.02770) · *NeurIPS 2025*
- [Post-Training Sparse Attention with Double Sparsity](https://arxiv.org/abs/2408.07092) · *arXiv 2024* · [Code](https://github.com/andy-yang-1/DoubleSparse)
- [MInference 1.0: Accelerating Pre-filling for Long-Context LLMs via Dynamic Sparse Attention](https://arxiv.org/abs/2407.02490) · *NeurIPS 2024* · [Code](https://github.com/microsoft/MInference)
- [SampleAttention: Near-Lossless Acceleration of Long Context LLM Inference with Adaptive Structured Sparse Attention](https://arxiv.org/abs/2406.15486) · *arXiv 2024*
- [Quest: Query-Aware Sparsity for Efficient Long-Context LLM Inference](https://arxiv.org/abs/2406.10774) · *ICML 2024* · [Code](https://github.com/mit-han-lab/Quest)

### Trainable and native algorithms

- [SA-DiffuSeq: Addressing Computational and Scalability Challenges in Long-Document Generation with Sparse Attention](https://arxiv.org/abs/2512.20724) · *arXiv 2025*
- [MoE-DiffuSeq: Enhancing Long-Document Diffusion Models with Sparse Attention and Mixture of Experts](https://arxiv.org/abs/2512.20604) · *arXiv 2025*
- **FlashMoBA** · [Optimizing Mixture of Block Attention](https://arxiv.org/abs/2511.11571) · *arXiv 2025* · [Code](https://github.com/mit-han-lab/flash-moba)
- [BSA: Ball Sparse Attention for Large-scale Geometries](https://arxiv.org/abs/2506.12541) · *ICML LCFM Workshop 2025* · [Code](https://github.com/britacatalin/bsa)
- **MoSA** · [Mixture of Sparse Attention: Content-Based Learnable Sparse Attention via Expert-Choice Routing](https://arxiv.org/abs/2505.00315) · *arXiv 2025*
- [MoBA: Mixture of Block Attention for Long-Context LLMs](https://arxiv.org/abs/2502.13189) · *arXiv 2025* · [Code](https://github.com/MoonshotAI/MoBA)
- **NSA** · [Native Sparse Attention: Hardware-Aligned and Natively Trainable Sparse Attention](https://arxiv.org/abs/2502.11089) · *arXiv 2025*
- [SeerAttention: Learning Intrinsic Sparse Attention in Your LLMs](https://arxiv.org/abs/2410.13276) · *arXiv 2024* · [Code](https://github.com/microsoft/SeerAttention)
- **SparseK** · [Sparser is Faster and Less is More: Efficient Sparse Attention for Long-Range Transformers](https://arxiv.org/abs/2406.16747) · *arXiv 2024*
- [LongNet: Scaling Transformers to 1,000,000,000 Tokens](https://arxiv.org/abs/2307.02486) · *arXiv 2023*
- [SwinBERT: End-to-End Transformers with Sparse Attention for Video Captioning](https://arxiv.org/abs/2111.13196) · *CVPR 2022* · [Code](https://github.com/microsoft/SwinBERT)
- [Combiner: Full Attention Transformer with Sparse Computation Cost](https://arxiv.org/abs/2107.05768) · *NeurIPS 2021*
- [Big Bird: Transformers for Longer Sequences](https://arxiv.org/abs/2007.14062) · *NeurIPS 2020* · [Code](https://github.com/google-research/bigbird)
- [ETC: Encoding Long and Structured Inputs in Transformers](https://arxiv.org/abs/2004.08483) · *EMNLP 2020*
- [Longformer: The Long-Document Transformer](https://arxiv.org/abs/2004.05150) · *arXiv 2020* · [Code](https://github.com/allenai/longformer)
- [Blockwise Self-Attention for Long Document Understanding](https://arxiv.org/abs/1911.02972) · *Findings of EMNLP 2020*
- **Adaptive Span** · [Adaptive Attention Span in Transformers](https://arxiv.org/abs/1905.07799) · *arXiv 2019* · [Code](https://github.com/facebookresearch/adaptive-span)

### Benchmarks and background

- [EditVerse: Unifying Image and Video Editing and Generation with In-Context Learning](https://openreview.net/forum?id=blJXE07r7I) · *ICLR 2026*
- [Wan: Open and Advanced Large-Scale Video Generative Models](https://arxiv.org/abs/2503.20314) · *arXiv 2025* · [Code](https://github.com/Wan-Video/Wan2.1)
- [FiVE-Bench: A Fine-grained Video Editing Benchmark for Evaluating Emerging Diffusion and Rectified Flow Models](https://doi.org/10.1109/ICCV51701.2025.01548) · *ICCV 2025*
- **FlexAttention** · [Flex Attention: A Programming Model for Generating Optimized Attention Kernels](https://arxiv.org/abs/2412.05496) · *arXiv 2024*
- [HunyuanVideo: A Systematic Framework for Large Video Generative Models](https://arxiv.org/abs/2412.03603) · *arXiv 2024* · [Code](https://github.com/Tencent-Hunyuan/HunyuanVideo)
- [VBench++: Comprehensive and Versatile Benchmark Suite for Video Generative Models](https://arxiv.org/abs/2411.13503) · *TPAMI 2026* · [Code](https://github.com/Vchitect/VBench)
- [T2V-CompBench: A Comprehensive Benchmark for Compositional Text-to-video Generation](https://arxiv.org/abs/2407.14505) · *CVPR 2025* · [Code](https://github.com/KaiyueSun98/T2V-CompBench)
- [FlashAttention-3: Fast and Accurate Attention with Asynchrony and Low-Precision](https://arxiv.org/abs/2407.08608) · *NeurIPS 2024* · [Code](https://github.com/Dao-AILab/flash-attention)
- [VBench: Comprehensive Benchmark Suite for Video Generative Models](https://arxiv.org/abs/2311.17982) · *CVPR 2024* · [Code](https://github.com/Vchitect/VBench)
- [GenEval: An Object-Focused Framework for Evaluating Text-to-Image Alignment](https://arxiv.org/abs/2310.11513) · *NeurIPS 2023* · [Code](https://github.com/djghosh13/geneval)
- [EvalCrafter: Benchmarking and Evaluating Large Video Generation Models](https://arxiv.org/abs/2310.11440) · *CVPR 2024* · [Code](https://github.com/evalcrafter/EvalCrafter)
- [T2I-CompBench: A Comprehensive Benchmark for Open-world Compositional Text-to-image Generation](https://proceedings.neurips.cc/paper_files/paper/2023/hash/f8ad010cdd9143dbb0e9308c093aff24-Abstract.html) · *NeurIPS 2023*
- [Swin Transformer: Hierarchical Vision Transformer Using Shifted Windows](https://arxiv.org/abs/2103.14030) · *ICCV 2021* · [Code](https://github.com/microsoft/Swin-Transformer)
- [Microsoft COCO: Common Objects in Context](https://arxiv.org/abs/1405.0312) · *ECCV 2014*

[↑ Paper index](#paper-index)

<!-- END PAPERS: bibliography -->

## Cite the survey

```bibtex
@misc{zhang2026savg,
  title =
    {Sparse Attention
    for Visual
    Generation:
    Toward
    Algorithm-System
    Co-Design},
  author =
    {Zhang, Majun and
    Guo, Yuan and
    Wu, Decheng and
    Xu, Jiayang and
    Pan, Changhao and
    Zhuo, Fan and
    Yang, Xiaoda and
    Gu, Zhengxuan and
    Wen, Chenyuhao
    and Zhao, Zhou},
  year = {2026},
  eprint =
    {2611.21029},
  archivePrefix =
    {arXiv},
  primaryClass =
    {cs.CV},
  doi = {10.48550/} #
    {arXiv.} #
    {2611.21029},
  url = {https://} #
    {arxiv.org/} #
    {abs/2611.21029}
}
```

[↑ Back to top](#sparse-attention-for-visual-generation)

<!-- BEGIN PAPERS: references -->



<!-- END PAPERS: references -->
