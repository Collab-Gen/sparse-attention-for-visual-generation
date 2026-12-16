# Survey guide

[Home](../README.md) · [All papers](papers.md) · [Method profiles](framework.md) · [Official code](implementations.md)

The revised survey covers work through September 2026. The lists by mechanism and application also include later papers. The section index tracks the text of §V only.

## Contents

- [Development timeline](#development-timeline)
- [Start here](#start-here)
- [Survey reading index](#survey-reading-index)
- [The 4+1+3 framework](#the-413-framework)
- [Support patterns](#support-patterns)
- [Static sparse attention](#static-sparse-attention)
- [Dynamic sparse attention](#dynamic-sparse-attention)
- [Auxiliary mechanisms](#auxiliary-mechanisms)
- [Algorithm–system co-design](#algorithmsystem-co-design)
- [Evaluation benchmarks and metrics](#evaluation-benchmarks-and-metrics)
- [HunyuanVideo results](#hunyuanvideo-results)
- [Open research questions](#open-research-questions)
- [Applications](#applications)
- [Additional references](#additional-references)
- [Cite the survey](../README.md#cite-the-survey)

## Development timeline

![Timeline of nine representative sparse-attention methods from 2019 to 2026, from locality-based algorithms to joint design of sparse support and hardware execution.](../assets/sparse-attention-timeline.png)

The timeline follows nine methods from [Your Local GAN][paper:arxiv:1911.12287] to [HyperVAttention][paper:arxiv:2607.03012]. The orange labels show where execution constraints enter the design, from tile alignment to the cost of merging clusters.

## Start here

These papers illustrate the main design choices in the [framework](#the-413-framework). For more releases, see the [implementation index](implementations.md).

<!-- BEGIN PAPERS: featured -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [WorldKV](https://arxiv.org/abs/2605.22718) | arXiv 2026 | Retrieval of historical KV chunks using camera and action correspondence | [WorldKV](https://github.com/cvlab-kaist/WorldKV) |
| [Light Forcing](https://arxiv.org/abs/2602.04789) | ICML 2026 | Frame retrieval followed by block selection in autoregressive video diffusion | [Light Forcing](https://github.com/chengtao-lv/LightForcing) |
| [PISA](https://arxiv.org/abs/2602.01077) | NeurIPS 2026 | Taylor approximation of contributions from unselected blocks | [PISA](https://github.com/xie-lab-ml/piecewise-sparse-attention) |
| [db-SP](https://arxiv.org/abs/2511.23113) | arXiv 2025 | Workload balancing across attention heads and blocks in sequence parallelism | [db-SP](https://github.com/thu-nics/db-SP) |
| [LiteAttention](https://arxiv.org/abs/2511.11062) | arXiv 2025 | Reuse of tile-skip decisions across denoising steps | [LiteAttention](https://github.com/moonmath-ai/LiteAttention) |
| [Sparse VideoGen2](https://arxiv.org/abs/2505.18875) | NeurIPS 2025 | Semantic clustering and token permutation for variable-length sparse blocks | [Sparse-VideoGen](https://github.com/svg-project/Sparse-VideoGen) |
| [Direct3D-S2](https://arxiv.org/abs/2505.17412) | NeurIPS 2025 | Spatial block selection in sparse 3D volumes | [Direct3D-S2](https://github.com/DreamTechAI/Direct3D-S2) |
| [VSA](https://arxiv.org/abs/2505.13389) | NeurIPS 2025 | End-to-end training with coarse selection and fine-grained attention inside selected tiles | [FastVideo](https://github.com/hao-ai-lab/FastVideo) |
| [DraftAttention](https://arxiv.org/abs/2505.14708) | arXiv 2025 | Pooled queries and keys estimate which regions to retain | [DraftAttention](https://github.com/shawnricecake/draft-attention) |
| [Generalized Neighborhood Attention](https://arxiv.org/abs/2504.16922) | arXiv 2025 | Kernel support for multidimensional sparse neighborhoods | [NATTEN](https://github.com/SHI-Labs/NATTEN) |
| [Sliding Tile Attention](https://arxiv.org/abs/2502.04507) | ICML 2025 | Prescribed spatiotemporal windows aligned to hardware tiles | [FastVideo](https://github.com/hao-ai-lab/FastVideo) |

<!-- END PAPERS: featured -->

## Survey reading index

Find a method by its role in §V, [compare the eight dimensions](framework.md), or browse the broader [application index](#applications). A paper can appear in several subsections. For instance, SVG2 clusters tokens to estimate relevance, reuses cluster centers across steps, and permutes tokens for block execution.

<!-- BEGIN PAPERS: index -->

<details>
<summary>106 papers discussed in the text of §V, grouped by subsection</summary>

| Section | Topic | Papers |
| --- | --- | --- |
| V-A1 | Architectural and structural patterns | [Avatar V](https://arxiv.org/abs/2606.13872), [CogView](https://arxiv.org/abs/2105.13290), [DALL·E](https://arxiv.org/abs/2102.12092), [Hallo-Live](https://arxiv.org/abs/2604.23632), [Helix4D](https://arxiv.org/abs/2605.26109), [Image Transformer](https://arxiv.org/abs/1802.05751), [JoyAI-Echo-1.5](https://arxiv.org/abs/2608.23383), [LVSA](https://arxiv.org/abs/2605.31057), [MM-Diffusion](https://arxiv.org/abs/2212.09478), [MSC](https://arxiv.org/abs/2412.09828), [NUWA-Infinity](https://arxiv.org/abs/2207.09814), [NÜWA](https://arxiv.org/abs/2111.12417), [Open-Sora](https://arxiv.org/abs/2412.20404), [Open-Sora Plan](https://arxiv.org/abs/2412.00131), [Radial Attention](https://arxiv.org/abs/2506.19852), [Sculpt4D](https://arxiv.org/abs/2604.21592), [Sparse Transformer](https://arxiv.org/abs/1904.10509), [TalkingMachines](https://arxiv.org/abs/2506.03099), [VideoGPT](https://arxiv.org/abs/2104.10157), [W.A.L.T.](https://arxiv.org/abs/2312.06662), [Your Local GAN](https://arxiv.org/abs/1911.12287) |
| V-A2 | Calibrated templates | [CalibAtt](https://arxiv.org/abs/2603.05503), [Compact Attention](https://arxiv.org/abs/2508.12969), [DiTFastAttn](https://arxiv.org/abs/2406.08552), [DiTFastAttnV2](https://arxiv.org/abs/2503.22796), [Efficient-vDiT](https://arxiv.org/abs/2502.06155), [LiteVAR](https://arxiv.org/abs/2411.17178), [PAROAttention](https://arxiv.org/abs/2506.16054), [ScalingAttention](https://arxiv.org/abs/2606.23019), [Sparse-vDiT](https://arxiv.org/abs/2506.03065), [STA](https://arxiv.org/abs/2502.04507) |
| V-B1 | Source | [ADSA](https://arxiv.org/abs/2506.18226), [DraftAttention](https://arxiv.org/abs/2505.14708), [DSV](https://arxiv.org/abs/2502.07590), [DynSparse](https://arxiv.org/abs/2606.16317), [Focused Forcing](https://arxiv.org/abs/2605.18346), [Input-Aware Sparse Attention](https://arxiv.org/abs/2510.02617), [SpargeAttention](https://arxiv.org/abs/2502.18137), [SVG2](https://arxiv.org/abs/2505.18875), [WorldKV](https://arxiv.org/abs/2605.22718) |
| V-B2 | Evidence construction | [AdaCluster](https://arxiv.org/abs/2604.18348), [BLADE](https://arxiv.org/abs/2508.10774), [ClusterAttention](https://arxiv.org/abs/2608.26965), [Direct3D-S2](https://arxiv.org/abs/2505.17412), [DraftAttention](https://arxiv.org/abs/2505.14708), [DSA](https://proceedings.iclr.cc/paper_files/paper/2026/file/c3728248f3c627d1f16ca5726cdf83f5-Paper-Conference.pdf), [DSV](https://arxiv.org/abs/2502.07590), [DynSparse](https://arxiv.org/abs/2606.16317), [ElasticDiT](https://arxiv.org/abs/2605.15684), [FAST-AR](https://arxiv.org/abs/2602.01801), [FG-Attn](https://arxiv.org/abs/2509.16518), [LongCat-Video](https://arxiv.org/abs/2510.22200), [MoGA](https://arxiv.org/abs/2510.18692), [MotionCraft](https://arxiv.org/abs/2608.08553), [PSA](https://arxiv.org/abs/2512.04025), [RainFusion](https://arxiv.org/abs/2505.21036), [Reformer](https://arxiv.org/abs/2001.04451), [Routing Transformer](https://arxiv.org/abs/2003.05997), [SCOPE](https://arxiv.org/abs/2608.12780), [SLA2](https://arxiv.org/abs/2602.12675), [SpargeAttention](https://arxiv.org/abs/2502.18137), [Sparse Sinkhorn](https://arxiv.org/abs/2002.11296), [SparsePR](https://arxiv.org/abs/2608.18484), [SVG](https://arxiv.org/abs/2502.01776), [SVG2](https://arxiv.org/abs/2505.18875), [SVOO](https://arxiv.org/abs/2603.18636), [Token Radius Attention](https://arxiv.org/abs/2608.02504), [VecAttention](https://arxiv.org/abs/2603.29494), [Veda](https://arxiv.org/abs/2605.30325), [VSA](https://arxiv.org/abs/2505.13389), [XAttention](https://arxiv.org/abs/2503.16428) |
| V-B3 | Support specification | [ADSA](https://arxiv.org/abs/2506.18226), [BSA](https://arxiv.org/abs/2509.01085), [DraftAttention](https://arxiv.org/abs/2505.14708), [DSV](https://arxiv.org/abs/2502.07590), [DynSparse](https://arxiv.org/abs/2606.16317), [FAST-AR](https://arxiv.org/abs/2602.01801), [FG-Attn](https://arxiv.org/abs/2509.16518), [HeadCast](https://arxiv.org/abs/2607.20125), [High-Resolution Sparse Attention](https://arxiv.org/abs/2012.07288), [Jenga](https://arxiv.org/abs/2505.16864), [Light Forcing](https://arxiv.org/abs/2602.04789), [Light Interaction](https://arxiv.org/abs/2605.31158), [Log-linear Sparse Attention](https://arxiv.org/abs/2512.16615), [MoGA](https://arxiv.org/abs/2510.18692), [PASA](https://arxiv.org/abs/2604.12219), [RainFusion](https://arxiv.org/abs/2505.21036), [RainFusion2.0](https://arxiv.org/abs/2512.24086), [Reformer](https://arxiv.org/abs/2001.04451), [ReWorld](https://arxiv.org/abs/2608.23565), [Routing Transformer](https://arxiv.org/abs/2003.05997), [SCOPE](https://arxiv.org/abs/2608.12780), [Sol-Attn](https://arxiv.org/abs/2607.24027), [SpargeAttention](https://arxiv.org/abs/2502.18137), [SpargeAttention2](https://arxiv.org/abs/2602.13515), [SVG](https://arxiv.org/abs/2502.01776), [SVG2](https://arxiv.org/abs/2505.18875), [Token Radius Attention](https://arxiv.org/abs/2608.02504), [USV](https://arxiv.org/abs/2512.05754), [VecAttention](https://arxiv.org/abs/2603.29494), [ViewRoPE](https://arxiv.org/abs/2602.07854), [Wonder](https://arxiv.org/abs/2607.26037), [XAttention](https://arxiv.org/abs/2503.16428) |
| V-C1 | Reuse | [AdaCluster](https://arxiv.org/abs/2604.18348), [AdaSpa](https://arxiv.org/abs/2502.21079), [Chorus II](https://arxiv.org/abs/2606.25040), [DFSAttn](https://arxiv.org/abs/2605.23445), [HEART](https://arxiv.org/abs/2605.14513), [LiteAttention](https://arxiv.org/abs/2511.11062), [MOD-DiT](https://arxiv.org/abs/2601.11641), [RAPID](https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_RAPID_Reusing_Attention_Sparsity_with_Inter-step_Adaptation_for_Efficient_Video_CVPR_2026_paper.pdf), [SVG2](https://arxiv.org/abs/2505.18875), [SVOO](https://arxiv.org/abs/2603.18636), [Token Radius Attention](https://arxiv.org/abs/2608.02504) |
| V-C2 | Correction | [ClusterAttention](https://arxiv.org/abs/2608.26965), [DiTFastAttn](https://arxiv.org/abs/2406.08552), [HeadCast](https://arxiv.org/abs/2607.20125), [LIVEditor-14B](https://arxiv.org/abs/2605.04569), [PASA](https://arxiv.org/abs/2604.12219), [PISA](https://arxiv.org/abs/2602.01077), [QuantSparse](https://arxiv.org/abs/2509.23681), [Re-ttention](https://arxiv.org/abs/2505.22918), [Rectified SpaAttn](https://arxiv.org/abs/2511.19835), [SLA](https://arxiv.org/abs/2509.24006), [Sparse-vDiT](https://arxiv.org/abs/2506.03065), [SparsePR](https://arxiv.org/abs/2608.18484), [SparVAR](https://arxiv.org/abs/2602.04361), [SVG-EAR](https://arxiv.org/abs/2603.08982) |
| V-D1 | Static support | [CalibAtt](https://arxiv.org/abs/2603.05503), [HilbertA](https://proceedings.mlr.press/v306/zheng26m.html), [ScalingAttention](https://arxiv.org/abs/2606.23019), [Sparse Transformer](https://arxiv.org/abs/1904.10509), [Sparse-vDiT](https://arxiv.org/abs/2506.03065) |
| V-D2 | Dynamic support | [DSV](https://arxiv.org/abs/2502.07590), [FAST-AR](https://arxiv.org/abs/2602.01801), [FVAttn](https://arxiv.org/abs/2607.16190), [HyperVAttention](https://arxiv.org/abs/2607.03012), [Light Interaction](https://arxiv.org/abs/2605.31158), [LIVEditor-14B](https://arxiv.org/abs/2605.04569), [MoGA](https://arxiv.org/abs/2510.18692), [Sol-Attn](https://arxiv.org/abs/2607.24027), [SVG-EAR](https://arxiv.org/abs/2603.08982), [SVG2](https://arxiv.org/abs/2505.18875) |
| V-D3 | General sparse execution | [BSA](https://arxiv.org/abs/2509.01085), [CogView](https://arxiv.org/abs/2105.13290), [DiSC](https://arxiv.org/abs/2605.25798), [DSA](https://proceedings.iclr.cc/paper_files/paper/2026/file/c3728248f3c627d1f16ca5726cdf83f5-Paper-Conference.pdf), [FG-Attn](https://arxiv.org/abs/2509.16518), [FlashOmni](https://arxiv.org/abs/2509.25401), [FPSAttention](https://arxiv.org/abs/2506.04648), [Generalized Neighborhood Attention](https://arxiv.org/abs/2504.16922), [GRAT](https://arxiv.org/abs/2505.14687), [Jenga](https://arxiv.org/abs/2505.16864), [Log-linear Sparse Attention](https://arxiv.org/abs/2512.16615), [PAROAttention](https://arxiv.org/abs/2506.16054), [PASA](https://arxiv.org/abs/2604.12219), [PISA](https://arxiv.org/abs/2602.01077), [PSA](https://arxiv.org/abs/2512.04025), [ReWorld](https://arxiv.org/abs/2608.23565), [SPADE](https://arxiv.org/abs/2608.03335), [STA](https://arxiv.org/abs/2502.04507), [Veda](https://arxiv.org/abs/2605.30325) |
| V-D4 | System feedback on algorithm design | [ClusterAttention](https://arxiv.org/abs/2608.26965), [DFSAttn](https://arxiv.org/abs/2605.23445), [DSA](https://proceedings.iclr.cc/paper_files/paper/2026/file/c3728248f3c627d1f16ca5726cdf83f5-Paper-Conference.pdf), [DSV](https://arxiv.org/abs/2502.07590), [DynSparse](https://arxiv.org/abs/2606.16317), [FVAttn](https://arxiv.org/abs/2607.16190), [Generalized Neighborhood Attention](https://arxiv.org/abs/2504.16922), [GRAT](https://arxiv.org/abs/2505.14687), [HEART](https://arxiv.org/abs/2605.14513), [HyperVAttention](https://arxiv.org/abs/2607.03012), [JoyAI-Echo-1.5](https://arxiv.org/abs/2608.23383), [LongCat-Video](https://arxiv.org/abs/2510.22200), [PAROAttention](https://arxiv.org/abs/2506.16054), [PASA](https://arxiv.org/abs/2604.12219), [PISA](https://arxiv.org/abs/2602.01077), [ReWorld](https://arxiv.org/abs/2608.23565), [Routing Transformer](https://arxiv.org/abs/2003.05997), [Sol-Attn](https://arxiv.org/abs/2607.24027), [Sparse Forcing](https://arxiv.org/abs/2604.21221), [SparVAR](https://arxiv.org/abs/2602.04361), [STA](https://arxiv.org/abs/2502.04507), [Token Radius Attention](https://arxiv.org/abs/2608.02504), [VecAttention](https://arxiv.org/abs/2603.29494), [Veda](https://arxiv.org/abs/2605.30325), [VSA](https://arxiv.org/abs/2505.13389) |
| V-D5 | Co-design across generation paradigms | [Focused Forcing](https://arxiv.org/abs/2605.18346), [ReWorld](https://arxiv.org/abs/2608.23565), [Sol-Attn](https://arxiv.org/abs/2607.24027), [Sparse Forcing](https://arxiv.org/abs/2604.21221), [STA](https://arxiv.org/abs/2502.04507), [SVG](https://arxiv.org/abs/2502.01776), [SVG2](https://arxiv.org/abs/2505.18875), [VSA](https://arxiv.org/abs/2505.13389) |

</details>

<!-- END PAPERS: index -->

<details>
<summary>How sparse attention fits alongside other acceleration methods (§II)</summary>

![Distillation, cache reuse, quantization, pruning, and sparse attention](../assets/acceleration-techniques.png)

Distillation can shorten the sampling trajectory. Caching reuses intermediate results across steps. Quantization lowers numerical precision, and pruning removes model components. Sparse attention changes which query–key interactions the model evaluates directly. When combining techniques, check how each changes the scores used for selection and how much time remains in attention.

</details>

## The 4+1+3 framework

**Sparse support** is the set of query–key pairs selected for direct evaluation. Constructing it has a cost, and its shape determines how much work can be skipped on hardware.

![The 4+1+3 framework connects support construction, reuse and correction, and system implementation. The illustrated tile-aligned and scattered patterns both select 16 cells, but require computing 16 and 56 cells respectively.](../assets/framework-4plus1plus3.png)

**Count pairs and tiles separately.** Logical sparsity is one minus the number of retained pairs divided by the number of admissible pairs. For causal attention, future keys are already excluded from the denominator. In the figure, both supports retain 16 pairs. With 2 × 2 tiles, the scattered mask touches 14 tiles (56 positions) and the aligned mask touches four (16 positions).

| Part | Dimensions | Questions to ask |
| --- | --- | --- |
| **4 · Support construction** | Source, evidence construction, granularity, support specification | What information is available? How is it turned into decision evidence? Are connections selected per token, block, cluster, frame, or chunk? Which rule produces the final support? |
| **1 · Auxiliary mechanisms** | Reuse and correction | What can be carried into a later evaluation? How are omitted contributions or changes to normalization approximated? |
| **3 · System implementation** | Data organization, execution, dataflow | How are connections and tensors represented? How is work partitioned and scheduled? How are operands accessed and transfers overlapped with computation? |

The algorithm sections are organized by whether support depends on runtime content. Training requirements are a separate property. For example, [Image Transformer][paper:arxiv:1802.05751] trains with prescribed windows, while [LVSA][paper:arxiv:2605.31057] applies a prescribed temporal pattern without retraining. [DraftAttention][paper:arxiv:2505.14708] builds a mask from the current sample at inference, while [VSA][paper:arxiv:2505.13389] trains with content-dependent sparse support.

<details>
<summary>Compare support construction and auxiliary mechanisms (Table III)</summary>

This table highlights the mechanisms selected for Table III. A dash marks an unlisted detail. The [method profiles](framework.md) include additional details from the text and original papers, such as DSV's dense fallback.

| Method | Source | Evidence | Unit | Selection | Reuse or correction |
| --- | --- | --- | --- | --- | --- |
| [Sparse Transformer][paper:arxiv:1904.10509] | Structural prior | — | Block | Local and strided | — |
| [VideoGPT][paper:arxiv:2104.10157] | Spacetime prior | — | Block | Local and strided | — |
| [DiTFastAttn][paper:arxiv:2406.08552] | Layer, head, calibration | Output error | Region | Window search | Reused output and residual |
| [Sparse-vDiT][paper:arxiv:2506.03065] | Layer, head, calibration | Head error | Block | Diagonal or stripe search | Dense fallback |
| [CalibAtt][paper:arxiv:2603.05503] | Layer, head, calibration | Pooled mass and frequency | Block | Top-p then frequency cutoff | — |
| [FAST-AR][paper:arxiv:2602.01801] | Query, history, text | Projection and hashing | Pair or bucket | Top-k and bucket membership | — |
| [DSV][paper:arxiv:2502.07590] | Hidden states | Low-rank projection | Region | Top-k | — |
| [SVG2][paper:arxiv:2505.18875] | Q/K and history | k-means and similarity | Cluster | Top-p | Reused centroids |
| [Sol-Attn][paper:arxiv:2607.24027] | Q/K/V | Mean pooling and similarity | Block | Adaptive threshold | Taylor correction |
| [HyperVAttention][paper:arxiv:2607.03012] | Locality, Q/K, history | k-means and similarity | Cluster | Top-p | Reused clustering state |

</details>

## Support patterns

![Fourteen support patterns including sliding windows, axial attention, radial bands, cluster routing and hashing](../assets/support-patterns.png)

Rows are queries and columns are keys. Pale cells are skipped. Blue shows primary support, dark gray marks structural connections, and orange shows auxiliary or long-range links. A pattern shows which pairs survive. To understand the execution cost, also check how the rows and columns are laid out.

<details>
<summary>Sources in figure order (Figure 5)</summary>

- **Top row** — [Longformer][paper:arxiv:2004.05150] (sliding window), [Sparse Transformer][paper:arxiv:1904.10509] (causal local), [Swin][paper:arxiv:2103.14030] (block diagonal), [Longformer][paper:arxiv:2004.05150] (strided and global + local), [Big Bird][paper:arxiv:2007.14062] (random links), [Open-Sora][paper:arxiv:2412.20404] (axial).
- **Bottom row** — [Radial Attention][paper:arxiv:2506.19852], [ClusterAttention][paper:arxiv:2608.26965], [HilbertA][paper:arxiv:2509.26538], [MInference][paper:arxiv:2407.02490], [VSA][paper:arxiv:2505.13389], [Sol-Attn][paper:arxiv:2607.24027], [Reformer][paper:arxiv:2001.04451].

</details>

The following paper lists draw from [the catalog](../data/papers.json). They sort by first public date, newest first, and display the bibliographic year. The two years can differ.

## Static sparse attention

Static support is independent of runtime content. Its geometry can vary by layer, head, or step according to a fixed configuration.

### Architectural and structural patterns

Spatial and temporal priors give rise to windows, strides, axial patterns, and multiscale neighborhoods. Conditioning, causal order, and reference identity can require specific connections to be retained. [Qihoo-T2X][paper:arxiv:2409.04005] combines local and shifted windows with a global proxy-token branch. [MSC][paper:arxiv:2412.09828] combines local high-resolution windows with broader, temporally strided low-resolution attention.

<!-- BEGIN PAPERS: mechanism-structural -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [TRACE: Trajectory Synchronization for Training-Free Resolution Extension in Video Generation](https://arxiv.org/abs/2611.15983) | arXiv 2026 | Synchronizes denoising trajectories to extend video resolution without training. | [Project only](https://github.com/libozhu03/TRACE) |
| [Squaring-the-Sphere: Distortion-Free and Seamless Panorama Generation via CubeAtlas](https://arxiv.org/abs/2610.31565) | arXiv 2026 | Arranges rotated cubemap faces on one canvas for seamless panoramas. | — |
| [Backend-Agnostic Sparse Attention for Fast High-Resolution Visual Generation](https://arxiv.org/abs/2610.08772) | arXiv 2026 | Uses backend-independent sparsity for high-resolution visual synthesis. | [BASA](https://github.com/lama0110/BASA) |
| [ReCaVSR: One-Step Streaming Diffusion Video Super-Resolution with Recycled Latents and Learned Cache Routing](https://arxiv.org/abs/2609.37831) | arXiv 2026 | Recycles latents and learns cache routing for streaming video super-resolution. | [ReCaVSR](https://github.com/kopperx/ReCaVSR) |
| [Vidu S2: Real-Time Interactive, Editable, and Spatial Video Generation](https://arxiv.org/abs/2609.11638) | arXiv 2026 | Supports interactive video synthesis with spatial control and editing. | — |
| [Long-Horizon Audio-Visual Generation for Persistent Stories and Interactive Worlds](https://arxiv.org/abs/2608.23383) | arXiv 2026 | Keeps a persistent prefix and recent chunks in the causal audio-video model. | — |
| [Vorch-Streamer: Extending Human Audio-Visual Generation to Real-Time Long-Form Streaming](https://arxiv.org/abs/2608.05663) | arXiv 2026 | Adapts bidirectional human video generation to long audio-visual streams. | — |
| [Avatar V: Scaling Video-Reference Avatar Video Generation](https://arxiv.org/abs/2606.13872) | arXiv 2026 | Lets generated tokens read reference video while keeping the reference computation independent. | — |
| [LVSA: Training-Free Sparse Attention for Long Video Diffusion](https://arxiv.org/abs/2605.31057) | arXiv 2026 | Retains nearby frames densely and periodically samples complete distant frames. | [LongVideoSparseAttention](https://github.com/JiusiServe/LongVideoSparseAttention) |
| [OSP-Next: Efficient High-Quality Video Generation with Sparse Sequence Parallelism, HiF8 Quantization, and Reinforcement Learning](https://arxiv.org/abs/2605.28691) | arXiv 2026 | Combines spatial sparsity and sequence parallelism with low-precision video generation. | — |
| [Helix4D: Complex 4D Mesh Generation](https://arxiv.org/abs/2605.26109) | arXiv 2026 | Combines a local temporal window with a first-frame reference for consistent 4D meshes. | — |
| [Hallo-Live: Real-Time Streaming Joint Audio-Video Avatar Generation with Asynchronous Dual-Stream and Human-Centric Preference Distillation](https://arxiv.org/abs/2604.23632) | arXiv 2026 | Uses asymmetric audio windows to expose past, synchronous and provisional future speech. | — |
| [Sculpt4D: Generating 4D Shapes via Sparse-Attention Diffusion Transformers](https://arxiv.org/abs/2604.21592) | arXiv 2026 | Increases the stride between retained blocks with temporal separation during 4D generation. | — |
| [FlashVSR: Towards Real-Time Diffusion-Based Streaming Video Super-Resolution](https://openaccess.thecvf.com/content/CVPR2026/html/Zhuang_FlashVSR_Towards_Real-time_Diffusion-Based_Streaming_Video_Super_Resolution_CVPR_2026_paper.html) | CVPR 2026 | Applies one-step streaming diffusion to video super-resolution. | [FlashVSR](https://github.com/OpenImagingLab/FlashVSR) |
| [HilbertA: Hilbert-Curve-Aligned Sparse Attention for 2D Structured Data](https://proceedings.mlr.press/v306/zheng26m.html) | ICML 2026 | Keeps tokens in Hilbert order across layers so local windows follow spatial proximity. | — |
| [Radial Attention: O(n log n) Sparse Attention with Energy Decay for Long Video Generation](https://arxiv.org/abs/2506.19852) | NeurIPS 2025 | Narrows spatial attention bands as frame distance grows to thin out distant interactions. | [radial-attention](https://github.com/mit-han-lab/radial-attention) |
| [HMAR: Efficient Hierarchical Masked Auto-Regressive Image Generation](https://arxiv.org/abs/2506.04421) | CVPR 2025 | Generates images using hierarchical masked autoregressive predictions. | — |
| [TalkingMachines: Real-Time Audio-Driven FaceTime-Style Video via Autoregressive Diffusion Models](https://arxiv.org/abs/2506.03099) | arXiv 2025 | Preserves the initial, previous and current chunks to stabilize a streaming talking avatar. | — |
| [Grouping First, Attending Smartly: Training-Free Acceleration for Diffusion Transformers](https://arxiv.org/abs/2505.14687) | arXiv 2025 | Groups neighboring queries to share one structured key region sized for GPU execution. | — |
| [Generalized Neighborhood Attention: Multi-dimensional Sparse Attention at the Speed of Light](https://arxiv.org/abs/2504.16922) | arXiv 2025 | Simulates tile costs to choose how many adjacent queries can share a neighborhood. | [NATTEN](https://github.com/SHI-Labs/NATTEN) |
| [Open-Sora: Democratizing Efficient Video Production for All](https://arxiv.org/abs/2412.20404) | arXiv 2024 | Separates within-frame attention from temporal attention at matching spatial positions. | [Open-Sora](https://github.com/hpcaitech/Open-Sora) |
| [MSC: Multi-Scale Spatio-Temporal Causal Attention for Autoregressive Video Diffusion](https://arxiv.org/abs/2412.09828) | arXiv 2024 | Keeps high-resolution attention local and samples a broader low-resolution context at temporal strides. | — |
| [Open-Sora Plan: Open-Source Large Video Generation Model](https://arxiv.org/abs/2412.00131) | arXiv 2024 | Alternates partitions of regularly spaced tokens and groups to extend spatial and temporal coverage. | [Open-Sora-Plan](https://github.com/PKU-YuanGroup/Open-Sora-Plan) |
| [Qihoo-T2X: An Efficient Proxy-Tokenized Diffusion Transformer for Text-to-Any-Task](https://arxiv.org/abs/2409.04005) | arXiv 2024 | Combines shifted local windows with proxy tokens for global communication. | — |
| [Photorealistic Video Generation with Diffusion Models](https://arxiv.org/abs/2312.06662) | ECCV 2024 | Alternates spatial and spatiotemporal windows to mix information across consecutive frames. | — |
| [Tune-A-Video: One-Shot Tuning of Image Diffusion Models for Text-to-Video Generation](https://arxiv.org/abs/2212.11565) | ICCV 2023 | Adapts a pretrained image diffusion model to a single video for text-guided editing. | — |
| [MM-Diffusion: Learning Multi-Modal Diffusion Models for Joint Audio and Video Generation](https://arxiv.org/abs/2212.09478) | CVPR 2023 | Shifts local cross-modal windows to connect audio and video at different time offsets. | [MM-Diffusion](https://github.com/researchmm/MM-Diffusion) |
| [NUWA-Infinity: Autoregressive over Autoregressive Generation for Infinite Visual Synthesis](https://arxiv.org/abs/2207.09814) | NeurIPS 2022 | Conditions each new patch on neighboring patches that have already been generated. | [Project only](https://github.com/microsoft/NUWA) |
| [NÜWA: Visual Synthesis Pre-training for Neural visUal World creAtion](https://arxiv.org/abs/2111.12417) | ECCV 2022 | Uses joint three-dimensional neighborhoods to connect nearby positions across space and time. | [Project only](https://github.com/microsoft/NUWA) |
| [CogView: Mastering Text-to-Image Generation via Transformers](https://arxiv.org/abs/2105.13290) | NeurIPS 2021 | Combines local image blocks with text links and randomly sampled global pivots. | — |
| [GODIVA: Generating Open-DomaIn Videos from nAtural Descriptions](https://arxiv.org/abs/2104.14806) | arXiv 2021 | Models text-conditioned video as autoregressive generation of discrete visual tokens. | — |
| [VideoGPT: Video Generation using VQ-VAE and Transformers](https://arxiv.org/abs/2104.10157) | arXiv 2021 | Extends local and strided attention over a grid of discrete video latents. | [VideoGPT](https://github.com/wilson1yan/VideoGPT) |
| [Zero-Shot Text-to-Image Generation](https://arxiv.org/abs/2102.12092) | ICML 2021 | Alternates row, column and convolutional masks while keeping text visible to image tokens. | [Project only](https://github.com/openai/DALL-E) |
| [Your Local GAN: Designing Two Dimensional Local Attention Mechanisms for Generative Models](https://arxiv.org/abs/1911.12287) | CVPR 2020 | Orders image positions by Manhattan distance to preserve local propagation paths. | — |
| [Generating Long Sequences with Sparse Transformers](https://arxiv.org/abs/1904.10509) | arXiv 2019 | Combines local and strided factors and rearranges strided tokens for block execution. | [sparse_attention](https://github.com/openai/sparse_attention) |
| [Image Transformer](https://arxiv.org/abs/1802.05751) | ICML 2018 | Restricts image self-attention to one- or two-dimensional neighborhoods. | [Tensor2Tensor](https://github.com/tensorflow/tensor2tensor) |

<!-- END PAPERS: mechanism-structural -->

### Calibrated templates

Offline traces guide the choice of templates or mask parameters using evidence such as attention mass, approximation error, or measured latency. [Sliding Tile Attention][paper:arxiv:2502.04507] searches over 3D window shapes using head-output error. [ScalingAttention][paper:arxiv:2606.23019] profiles the fidelity of masks constructed at different densities. [CalibAtt][paper:arxiv:2603.05503] fixes the final support by thresholding how frequently each block survives top-p selection across prompts.

<!-- BEGIN PAPERS: mechanism-calibrated -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [DecoupAttn: Decoupled Sparse Attention for Training-Free Acceleration of Video Diffusion](https://arxiv.org/abs/2611.05917) | arXiv 2026 | Separates attention computations to speed up pretrained video diffusion models. | — |
| [Sink-Sparse Hybrid Attention for Efficient Inference in T2I/T2V Diffusion Transformers](https://arxiv.org/abs/2610.22975) | arXiv 2026 | Combines persistent attention sinks with selective image and video attention. | — |
| [Parameterized Stripe Attention for Efficient Video Generation](https://arxiv.org/abs/2609.37001) | arXiv 2026 | Parameterizes stripe-shaped attention patterns for video diffusion. | — |
| [ScalingAttention: Discovering Intrinsic Sparse Attention Topology for Video Diffusion Transformers](https://arxiv.org/abs/2606.23019) | arXiv 2026 | Estimates mask fidelity on sampled query rows and stores a calibrated topology as a bitmap. | — |
| [Accelerating Text-to-Video Generation with Calibrated Sparse Attention](https://arxiv.org/abs/2603.05503) | ECCV 2026 | Calibrates a top-p mask for each layer and head, then encodes frequently selected blocks as intervals. | [ml-calibatt](https://github.com/apple-aiml-research/ml-calibatt) |
| [SALAD: Achieve High-Sparsity Attention via Efficient Linear Attention Tuning for Video Diffusion Transformer](https://arxiv.org/abs/2601.16515) | arXiv 2026 | Tunes a lightweight linear branch in parallel with sparse video attention. | — |
| [Compact Attention: Exploiting Structured Spatio-Temporal Sparsity for Fast Video Generation](https://arxiv.org/abs/2508.12969) | arXiv 2025 | Contracts windows by minimizing attention recall lost per unit of computation saved. | — |
| [PAROAttention: Pattern-Aware ReOrdering for Efficient Sparse and Quantized Attention in Visual Generation Models](https://arxiv.org/abs/2506.16054) | NeurIPS 2025 | Reorders tokens, thresholds calibrated block sums and reuses a common mask at later steps. | [Hardware kernels](https://github.com/jamescsq47/PAROAtten) |
| [Sparse-vDiT: Unleashing the Power of Sparse Attention to Accelerate Video Diffusion Transformers](https://arxiv.org/abs/2506.03065) | arXiv 2025 | Compares diagonal and stripe templates with dense attention, then batches heads by selected mode. | [Project only](https://github.com/Peyton-Chen/Sparse-vDiT) |
| [DiTFastAttnV2: Head-wise Attention Compression for Multi-Modality Diffusion Transformers](https://arxiv.org/abs/2503.22796) | ICCV 2025 | Combines per-head error and measured latency in a joint optimization of compression choices. | — |
| [Efficient-vDiT: Efficient Video Diffusion Transformers With Attention Tile](https://arxiv.org/abs/2502.06155) | arXiv 2025 | Chooses the number of global frames using hidden-state error across sampled denoising steps. | — |
| [Fast Video Generation with Sliding Tile Attention](https://arxiv.org/abs/2502.04507) | ICML 2025 | Calibrates per-head 3D windows and slides them in whole tiles to avoid partial blocks. | [FastVideo](https://github.com/hao-ai-lab/FastVideo) |
| [LiteVAR: Compressing Visual Autoregressive Modelling with Efficient Attention and Quantization](https://arxiv.org/abs/2411.17178) | arXiv 2024 | Calibrates windows by retained attention mass and reuses conditional attention outputs in the unconditional branch. | — |
| [DiTFastAttn: Attention Compression for Diffusion Transformer Models](https://arxiv.org/abs/2406.08552) | NeurIPS 2024 | Selects windows by output error and reuses the dense-to-window residual from a reference step. | [DiTFastAttn](https://github.com/thu-nics/DiTFastAttn) |

<!-- END PAPERS: mechanism-calibrated -->

An offline budget can still drive a dynamic selector. For example, [SVOO][paper:arxiv:2603.18636] profiles sparsity offline and groups queries and keys online.

## Dynamic sparse attention

Dynamic support depends on runtime content. A selector can draw on the current query and key features, online softmax statistics, generation history, or external conditioning. [Focused Forcing][paper:arxiv:2605.18346] scores historical frames using current queries. [WorldKV][paper:arxiv:2605.22718] uses camera and action correspondence to retrieve relevant history. [Input-Aware Sparse Attention][paper:arxiv:2510.02617] uses pose cues for co-speech video.

### Evidence construction

Pooling summarizes groups, sampling measures a subset of interactions, and statistical scoring can use quantities available inside attention. Clustering, hashing, and projections use feature similarity to construct groups or approximate scores. Learned scorers can be trained on dense attention targets or jointly with the generator.

The lists below include evidence used for selection, reuse and correction. For example, [Wonder][paper:arxiv:2607.26037] ranks historical chunks by pooled query–key similarity, [HEART][paper:arxiv:2605.14513] uses changes in pooled features to decide when to refresh a mask, and [Rectified SpaAttn][paper:arxiv:2511.19835] uses pooled weights to correct the sparse output.

<details>
<summary>Pooling and regional scoring</summary>

<!-- BEGIN PAPERS: mechanism-pooling -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [PARK: Accurate Block Retrieval for Sparse Attention in Video Diffusion Transformers](https://arxiv.org/abs/2609.38978) | arXiv 2026 | Retrieves high-importance blocks for sparse video diffusion attention. | — |
| [DraftAttention2: Fast Video Diffusion with Low-Resolution-Guided Mixed-Precision Attention](https://arxiv.org/abs/2609.32628) | arXiv 2026 | Uses low-resolution guidance to allocate precision across video attention computations. | [Project only](https://github.com/anemoi-project/anemoi) |
| [MotionCraft: Latent World Modeling with Sparse Attention for Visual Upscaling](https://arxiv.org/abs/2608.08553) | arXiv 2026 | Uses soft top-k during training to propagate gradients through selection based on pooled scores. | — |
| [Wonder: Video World Model Done Better](https://arxiv.org/abs/2607.26037) | arXiv 2026 | Keeps the first and most recent chunks and retrieves top-k historical chunks by pooled query–key similarity. | — |
| [Sol-Attn: Accelerating Video Generation Inference via On-the-Fly Attention Sparsification](https://arxiv.org/abs/2607.24027) | arXiv 2026 | Predicts a threshold from pooled key statistics and consumes selected blocks inside the same kernel. | — |
| [Light Interaction: Training-Free Inference Acceleration for Interactive Video World Models](https://arxiv.org/abs/2605.31158) | arXiv 2026 | Preserves text context and fuses block layout conversion with pooling for interactive video. | — |
| [Veda: Scalable Video Diffusion via Distilled Sparse Attention](https://arxiv.org/abs/2605.30325) | ICML 2026 | Learns per-head tile scores and overlaps loading selected KV tiles with matrix multiplication. | — |
| [DFSAttn: Dynamic Fine-grained Sparse Attention for Efficient Video Generation](https://arxiv.org/abs/2605.23445) | ICML 2026 | Pools queries and keys within sub-blocks, aggregates scores into block masks and reuses them across steps. | [DFSAttn](https://github.com/jessica-hujie/DFSAttn) |
| [Efficient Long-Context Modeling in Diffusion Language Models via Block Approximate Sparse Attention](https://arxiv.org/abs/2605.19726) | CVPR Findings 2026 | Scores downsampled blocks to select interactions in diffusion language models and tests the selector on Wan2.1 video generation. | — |
| [ElasticDiT: Efficient Diffusion Transformers via Elastic Architecture and Sparse Attention for High-Resolution Image Generation on Mobile Devices](https://arxiv.org/abs/2605.15684) | arXiv 2026 | Shifts image blocks across layers and masks the lowest-scoring blocks using mean-pooled queries and keys. | — |
| [HEART: Exploiting Head Heterogeneity in Sparse Attention for Video Diffusion](https://arxiv.org/abs/2605.14513) | arXiv 2026 | Detects drift in pooled features to refresh masks and coordinates head decisions at the layer level. | — |
| [LIVEditor-14B: Lightning Unified Video Editing via In-Context Sparse Attention](https://arxiv.org/abs/2605.04569) | ICML 2026 | Packs selected context and routes queries with large estimated approximation error to exact attention. | [LIVEditor-14B](https://github.com/xie-lab-ml/Lightning-Unified-Video-Editor-via-In-Context-Sparse-Attention) |
| [Ride the Wave: Precision-Allocated Sparse Attention for Smooth Video Generation](https://arxiv.org/abs/2604.12219) | arXiv 2026 | Perturbs block rankings and prefetches grouped Taylor statistics to compensate skipped blocks. | — |
| [VecAttention: Vector-wise Sparse Attention for Accelerating Long Context Inference](https://arxiv.org/abs/2603.29494) | CVPR 2026 | Scores keys individually against pooled queries and tests each score against the running maximum. | [VecAttention](https://github.com/anminliu/VecAttention) |
| [SpargeAttention2: Trainable Sparse Attention via Hybrid Top-k+Top-p Masking and Distillation Fine-Tuning](https://arxiv.org/abs/2602.13515) | arXiv 2026 | Combines top-k and top-p masks from pooled attention scores to retain a minimum context and cover diffuse attention. | — |
| [SLA2: Sparse-Linear Attention with Learnable Routing and QAT](https://arxiv.org/abs/2602.12675) | arXiv 2026 | Learns projections of pooled queries and keys with relaxed top-k routing for sparse and linear branches. | — |
| [PISA: Piecewise Sparse Attention Is Wiser for Efficient Diffusion Transformers](https://arxiv.org/abs/2602.01077) | NeurIPS 2026 | Adds Taylor estimates for omitted blocks and shares first-order statistics to limit memory reads. | [PISA](https://github.com/xie-lab-ml/piecewise-sparse-attention) |
| [RainFusion2.0: Temporal-Spatial Awareness and Hardware-Efficient Block-wise Sparse Attention](https://arxiv.org/abs/2512.24086) | arXiv 2025 | Predicts masks with block means, reorders spatiotemporal tokens and preserves first-frame links in both directions. | — |
| [PSA: Pyramid Sparse Attention for Efficient Video Understanding and Generation](https://arxiv.org/abs/2512.04025) | arXiv 2025 | Uses sampled maxima to allocate higher-resolution KV representations to important regions. | [Pyramid-Sparse-Attention](https://github.com/ziplab/Pyramid-Sparse-Attention) |
| [Rectified SpaAttn: Revisiting Attention Sparsity for Efficient Video Generation](https://arxiv.org/abs/2511.19835) | arXiv 2025 | Estimates retained attention mass from pooled full-context weights and rescales the sparse result. | [Rectified-SpaAttn](https://github.com/BienLuky/Rectified-SpaAttn) |
| [LongCat-Video Technical Report](https://arxiv.org/abs/2510.22200) | arXiv 2025 | Pools 3D video blocks and fixes the key-block count per query block to balance training work. | [LongCat-Video](https://github.com/meituan-longcat/LongCat-Video) |
| [SLA: Beyond Sparsity in Diffusion Transformers via Fine-Tunable Sparse-Linear Attention](https://arxiv.org/abs/2509.24006) | ICLR 2026 | Evaluates critical blocks exactly and learns a projection of linear attention over marginal blocks. | [SLA](https://github.com/thu-ml/SLA) |
| [FG-Attn: Leveraging Fine-Grained Sparse Attention in Video Diffusion Models](https://arxiv.org/abs/2509.16518) | arXiv 2025 | Uses different query and key group sizes and schedules the longest KV lists first. | — |
| [Direct3D-S2: Gigascale 3D Generation Made Easy with Spatial Sparse Attention](https://arxiv.org/abs/2505.17412) | NeurIPS 2025 | Learns sparse 3D convolutional descriptors to score spatial blocks in a sparse volume. | [Direct3D-S2](https://github.com/DreamTechAI/Direct3D-S2) |
| [VSA: Faster Video Diffusion with Trainable Sparse Attention](https://arxiv.org/abs/2505.13389) | NeurIPS 2025 | Trains a coarse selector and evaluates fine attention inside selected video cubes aligned with tiles. | [FastVideo](https://github.com/hao-ai-lab/FastVideo) |
| [DraftAttention: Fast Video Diffusion via Low-Resolution Attention Guidance](https://arxiv.org/abs/2505.14708) | arXiv 2025 | Averages regional queries and keys to rank regions before computing detailed attention. | [DraftAttention](https://github.com/shawnricecake/draft-attention) |
| [SpargeAttention: Accurate and Training-free Sparse Attention Accelerating Any Model Inference](https://arxiv.org/abs/2502.18137) | ICML 2025 | Screens blocks with pooled features and skips further work using running softmax maxima. | [SpargeAttn](https://github.com/thu-ml/SpargeAttn) |

<!-- END PAPERS: mechanism-pooling -->

</details>

<details>
<summary>Sampling and statistical scoring</summary>

<!-- BEGIN PAPERS: mechanism-sampling -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [InstaGen: Group-Shared Importance Sampling for Fast Video Generation](https://arxiv.org/abs/2611.08610) | arXiv 2026 | Shares importance samples across groups of video queries. | — |
| [AB-Attention: Accurate Block Attention for Accelerating Video Diffusion Transformers](https://arxiv.org/abs/2610.39663) | arXiv 2026 | Improves block selection accuracy in video diffusion transformers. | [AB-Attention](https://github.com/InfRec-Cardinal/AB-Attention) |
| [Sparse Attention for Video Generation Acceleration via Growing Sparsity and Reduced Search](https://arxiv.org/abs/2610.21129) | arXiv 2026 | Increases sparsity during denoising and reuses earlier selections to reduce search. | — |
| [Competition Domains Matter: Selective Head Globalization for Training-Free Sparse Attention in Video Diffusion Transformers](https://arxiv.org/abs/2610.14672) | arXiv 2026 | Shares a ranking pool across low-entropy heads while retaining local selection elsewhere. | — |
| [Partition the Support, Reconstruct the Residual: Training-Free Sparse Attention for Video Generation and World Models](https://arxiv.org/abs/2608.18484) | arXiv 2026 | Uses sampled queries to group keys and fits a low-rank residual from a small set of exact attention outputs. | [Project only](https://github.com/PardisTaghavi/SparsePR) |
| [Token Radius Attention for Efficient Video Generation](https://arxiv.org/abs/2608.02504) | arXiv 2026 | Estimates token budgets from entropy and reuses warm-up masks after rounding selections to blocks. | [Token-Radius-Attention](https://github.com/IF-LAB-PKU/Token-Radius-Attention) |
| [Entropy-Aware Dynamic KV Cache Sparsification for Autoregressive Image Generation and Editing](https://proceedings.mlr.press/v306/tong26k.html) | ICML 2026 | Adapts the KV budget to entropy during autoregressive image generation and editing. | — |
| [Training-free sparse attention based on cumulative energy filtering](https://arxiv.org/abs/2606.16317) | arXiv 2026 | Compares a tile maximum with running normalization statistics to bound its attention contribution. | — |
| [DSA: Efficient Inference For Video Generation Models via Distributed Sparse Attention](https://proceedings.iclr.cc/paper_files/paper/2026/file/c3728248f3c627d1f16ca5726cdf83f5-Paper-Conference.pdf) | ICLR 2026 | Votes on patterns using local sequence slices and exchanges only neighboring KV data and shared sinks. | — |
| [PSA: Pyramid Sparse Attention for Efficient Video Understanding and Generation](https://arxiv.org/abs/2512.04025) | arXiv 2025 | Uses sampled maxima to allocate higher-resolution KV representations to important regions. | [Pyramid-Sparse-Attention](https://github.com/ziplab/Pyramid-Sparse-Attention) |
| [BLADE: Block-Sparse Attention Meets Step Distillation for Efficient Video Generation](https://arxiv.org/abs/2508.10774) | ICLR 2026 | Jointly trains adaptive block masks and a step-distilled video generator using sampled maxima to score blocks. | — |
| [RainFusion: Adaptive Video Generation Acceleration via Multi-Dimensional Visual Redundancy](https://arxiv.org/abs/2505.21036) | arXiv 2025 | Chooses between spatial, temporal and textural patterns online using estimated retained mass. | — |
| [XAttention: Block Sparse Attention with Antidiagonal Scoring](https://arxiv.org/abs/2503.16428) | ICML 2025 | Estimates block importance from strided antidiagonals and keeps enough estimated attention mass. | [x-attention](https://github.com/mit-han-lab/x-attention) |
| [Sparse VideoGen: Accelerating Video Diffusion Transformers with Spatial-Temporal Sparsity](https://arxiv.org/abs/2502.01776) | ICML 2025 | Tests spatial and temporal masks on sampled queries and makes temporal keys contiguous. | [Sparse-VideoGen](https://github.com/svg-project/Sparse-VideoGen) |
| [Semantic Layout Manipulation with High-Resolution Sparse Attention](https://arxiv.org/abs/2012.07288) | arXiv 2020 | Propagates reference-image matches between neighboring queries and searches near existing matches. | — |

<!-- END PAPERS: mechanism-sampling -->

</details>

<details>
<summary>Hashing, clustering, and projection</summary>

<!-- BEGIN PAPERS: mechanism-clustering -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [Token2Tile: Token-Wise Sparse Attention with Tile Execution through a Low-Rank Space for Video DiTs](https://arxiv.org/abs/2611.17930) | arXiv 2026 | Maps token-level selection through a low-rank space to tile execution. | — |
| [ESTRA: Enabling Extreme Attention Sparsity for Training-Free Video Diffusion Acceleration](https://arxiv.org/abs/2611.10448) | arXiv 2026 | Concentrates exact computation on a small fraction of interactions and refines the approximation. | — |
| [CineMem: Attention-Aligned Fine-grained Memory Retrieval for Multi-Shot Long Video Generation](https://arxiv.org/abs/2610.17926) | arXiv 2026 | Retrieves fine-grained memories for consistency across shots. | — |
| [iCATS: Fast Video Generation via Interaction-Aware Sparse Attention and Timestep-Adaptive Sparsity](https://arxiv.org/abs/2610.11302) | NeurIPS 2026 | Adapts sparsity across denoising steps using interaction patterns. | — |
| [ClusterAttention: A training-free speedup of bidirectional attention](https://arxiv.org/abs/2608.26965) | arXiv 2026 | Splits tokens into fixed-size clusters and uses weighted means to compensate for unselected clusters. | — |
| [Partition the Support, Reconstruct the Residual: Training-Free Sparse Attention for Video Generation and World Models](https://arxiv.org/abs/2608.18484) | arXiv 2026 | Uses sampled queries to group keys and fits a low-rank residual from a small set of exact attention outputs. | [Project only](https://github.com/PardisTaghavi/SparsePR) |
| [SCOPE: Subspace Clustering with Online Per-Head Top-K Estimation for Sparse Video Attention](https://arxiv.org/abs/2608.12780) | arXiv 2026 | Clusters keys in rotary subspaces and estimates a per-head minimum count for mass-based selection. | — |
| [HyperVAttention: Efficient Sparse Attention with Spatio-Temporal Clustering for Video Diffusion](https://arxiv.org/abs/2607.03012) | NeurIPS 2026 | Merges small query clusters by estimating rounded tile costs and the union of their selected keys. | — |
| [AdaCluster: Adaptive Query-Key Clustering for Sparse Attention in Video Generation](https://arxiv.org/abs/2604.18348) | CVPR 2026 | Seeds query and key clustering with centroids from the preceding denoising step. | [Adacluster](https://github.com/USTC-MLSys/Adacluster) |
| [Attention Sparsity is Input-Stable: Training-Free Sparse Attention for Video Generation via Offline Sparsity Profiling and Online QK Co-Clustering](https://arxiv.org/abs/2603.18636) | ICML 2026 | Alternates query and key clustering and reuses group assignments between scheduled updates. | [SVOO](https://github.com/Mutual-Luo/SVOO) |
| [SVG-EAR: Parameter-Free Linear Compensation for Sparse Video Generation via Error-aware Routing](https://arxiv.org/abs/2603.08982) | ECCV 2026 | Ranks blocks by expected compensation error per cost and estimates the rest with cluster means. | [Sparse-VideoGen](https://github.com/svg-project/Sparse-VideoGen) |
| [SLA2: Sparse-Linear Attention with Learnable Routing and QAT](https://arxiv.org/abs/2602.12675) | arXiv 2026 | Learns projections of pooled queries and keys with relaxed top-k routing for sparse and linear branches. | — |
| [Fast Autoregressive Video Diffusion and World Models with Temporal Cache Compression and Sparse Attention](https://arxiv.org/abs/2602.01801) | ICML 2026 | Uses random projections and low-bit bucket matching to retrieve relevant autoregressive history. | — |
| [Sparse VideoGen2: Accelerate Video Generation with Sparse Attention via Semantic-Aware Permutation](https://arxiv.org/abs/2505.18875) | NeurIPS 2025 | Reuses centroids, selects key clusters by cumulative mass and packs each cluster contiguously. | [Sparse-VideoGen](https://github.com/svg-project/Sparse-VideoGen) |
| [DSV: Exploiting Dynamic Sparsity to Accelerate Large-Scale Video DiT Training](https://arxiv.org/abs/2502.07590) | arXiv 2025 | Fuses projected scoring with incremental top-k and shares the center query's keys across a cube. | — |
| [Efficient Content-Based Sparse Attention with Routing Transformers](https://arxiv.org/abs/2003.05997) | TACL 2021 | Routes tokens by online spherical k-means with a fixed capacity per centroid. | — |
| [Reformer: The Efficient Transformer](https://arxiv.org/abs/2001.04451) | ICLR 2020 | Hashes projected queries and keys into buckets so nearby features can attend together. | [Trax](https://github.com/google/trax) |

<!-- END PAPERS: mechanism-clustering -->

</details>

<details>
<summary>Learned scoring and grouping</summary>

<!-- BEGIN PAPERS: mechanism-learned -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [Learning-to-Memorize: Dynamic Context Management for Long-Horizon Autoregressive Video Generation](https://arxiv.org/abs/2611.01858) | NeurIPS 2026 | Manages retained history dynamically across long autoregressive rollouts. | — |
| [MosaiChunk: Compositing Spatio-Temporal Memory for Autoregressive Video Generation](https://arxiv.org/abs/2610.02153) | arXiv 2026 | Composes past spatial and temporal information into memory chunks. | — |
| [Veda: Scalable Video Diffusion via Distilled Sparse Attention](https://arxiv.org/abs/2605.30325) | ICML 2026 | Learns per-head tile scores and overlaps loading selected KV tiles with matrix multiplication. | — |
| [MoGA: Mixture-of-Groups Attention for End-to-End Long Video Generation](https://arxiv.org/abs/2510.18692) | ICLR 2026 | Learns balanced token routes and packs queries, keys and values in the same group order. | — |
| [Direct3D-S2: Gigascale 3D Generation Made Easy with Spatial Sparse Attention](https://arxiv.org/abs/2505.17412) | NeurIPS 2025 | Learns sparse 3D convolutional descriptors to score spatial blocks in a sparse volume. | [Direct3D-S2](https://github.com/DreamTechAI/Direct3D-S2) |
| [Sparse Sinkhorn Attention](https://arxiv.org/abs/2002.11296) | ICML 2020 | Learns to reorder blocks with Sinkhorn normalization before local attention. | — |

<!-- END PAPERS: mechanism-learned -->

</details>

### Support specification

Ranked selection retains a fixed count (top-k) or enough estimated attention mass (top-p). Thresholding tests each candidate against a cutoff. Membership rules test shared groups or routes. Template search chooses a structured pattern using runtime evidence, and mandatory links can preserve text, sink tokens, or reference frames.

| Rule | Examples |
| --- | --- |
| Top-k, top-p, and adaptive budgets | [ALLOT][paper:arxiv:2610.29441], [UltraTex][paper:arxiv:2609.23169], [ADSA][paper:arxiv:2506.18226], [Focused Forcing][paper:arxiv:2605.18346], [Mixture of Contexts][paper:arxiv:2508.21058], [Jenga][paper:arxiv:2505.16864], [SpargeAttention2][paper:arxiv:2602.13515], [BSA][paper:arxiv:2509.01085], [SCOPE][paper:arxiv:2608.12780], [USV][paper:arxiv:2512.05754] |
| Hierarchical selection | [VMoBA][paper:arxiv:2506.23858], [Log-linear Sparse Attention][paper:arxiv:2512.16615], [Light Forcing][paper:arxiv:2602.04789] |
| Thresholds | [VecAttention][paper:arxiv:2603.29494], [Sol-Attn][paper:arxiv:2607.24027], [SpargeAttention][paper:arxiv:2502.18137], [DynSparse][paper:arxiv:2606.16317] |
| Randomized search or selection | [DynaST][paper:arxiv:2207.06124], [High-Resolution Sparse Attention][paper:arxiv:2012.07288], [PASA][paper:arxiv:2604.12219] |
| Membership and routing | [Reformer][paper:arxiv:2001.04451], [Routing Transformer][paper:arxiv:2003.05997], [MoGA][paper:arxiv:2510.18692], [FAST-AR][paper:arxiv:2602.01801] |
| Template search and adaptive geometry | [Sparse VideoGen][paper:arxiv:2502.01776], [RainFusion][paper:arxiv:2505.21036], [HeadCast][paper:arxiv:2607.20125], [Token Radius Attention][paper:arxiv:2608.02504], [DynamicRad][paper:arxiv:2604.20470] |
| Required or retrieved context | [Velox][paper:arxiv:2610.22311], [WorldAttention][paper:arxiv:2609.34606], [Light Interaction][paper:arxiv:2605.31158], [RainFusion2.0][paper:arxiv:2512.24086], [ViewRoPE][paper:arxiv:2602.07854], [Wonder][paper:arxiv:2607.26037], [WorldKV][paper:arxiv:2605.22718], [ReWorld][paper:arxiv:2608.23565], [Sparse Forcing][paper:arxiv:2604.21221], [SparSTAR][paper:arxiv:2608.10519] |

Two masks with the same budget can cover different context. [Jenga][paper:arxiv:2505.16864] first reserves a fraction of the highest-scoring blocks and then adds blocks until it covers enough estimated mass. [Light Forcing][paper:arxiv:2602.04789] narrows the candidate set by retrieving frames before selecting individual blocks.

## Auxiliary mechanisms

### Reuse

Reuse carries forward masks, block scores, normalization statistics, group assignments, or attention outputs. Mask reuse can skip construction between periodic or state-dependent refreshes. Construction intermediates can also seed a later round of selection.

| What is reused | Examples |
| --- | --- |
| Support masks and skip decisions | [GSRS][paper:arxiv:2610.21129], [Token Radius Attention][paper:arxiv:2608.02504], [LiteAttention][paper:arxiv:2511.11062], [DFSAttn][paper:arxiv:2605.23445], [HEART][paper:arxiv:2605.14513], [Chorus II][paper:arxiv:2606.25040], [LoSA][paper:arxiv:2608.12032] |
| Scores, normalization statistics, or group assignments | [DecoupAttn][paper:arxiv:2611.05917], [RAPID][paper:venue:cvpr-2026-rapid], [MOD-DiT][paper:arxiv:2601.11641], [AdaSpa][paper:arxiv:2502.21079], [Sparse VideoGen2][paper:arxiv:2505.18875], [AdaCluster][paper:arxiv:2604.18348], [SVOO][paper:arxiv:2603.18636] |
| Outputs and execution state | [LiteVAR][paper:arxiv:2411.17178], [DiTFastAttn][paper:arxiv:2406.08552], [FlashOmni][paper:arxiv:2509.25401], [DiSC][paper:arxiv:2605.25798] |

### Correction

Restricting support omits value contributions and changes the normalization of retained weights. Correction estimates these effects or falls back to a more complete computation when approximation error is high.

| Mechanism | Examples |
| --- | --- |
| Estimate a dense–sparse output residual | [Re-ttention][paper:arxiv:2505.22918], [RECAP][paper:arxiv:2610.26244], [DiTFastAttn][paper:arxiv:2406.08552], [SparVAR][paper:arxiv:2602.04361], [QuantSparse][paper:arxiv:2509.23681], [SparsePR][paper:arxiv:2608.18484] |
| Rescale retained attention weights | [Re-ttention][paper:arxiv:2505.22918], [Rectified SpaAttn][paper:arxiv:2511.19835] |
| Recover omitted contributions with pooled, linear, or Taylor approximations | [PoCoAttn][paper:arxiv:2611.20307], [ESTRA][paper:arxiv:2611.10448], [DecoupAttn][paper:arxiv:2611.05917], [Sink-Sparse Hybrid Attention][paper:arxiv:2610.22975], [SLA][paper:arxiv:2509.24006], [SVG-EAR][paper:arxiv:2603.08982], [ClusterAttention][paper:arxiv:2608.26965], [PISA][paper:arxiv:2602.01077], [PASA][paper:arxiv:2604.12219] |
| Fall back to a fuller attention computation | [LIVEditor-14B][paper:arxiv:2605.04569], [Sparse-vDiT][paper:arxiv:2506.03065], [HeadCast][paper:arxiv:2607.20125] |

## Algorithm–system co-design

Irregular support can leave tiles partly filled and increase indexing, layout, and memory costs. A smaller support accelerates generation when enough of that work can be skipped or organized efficiently.

### Static support execution

Predetermined connectivity enables reusable layouts, compact metadata, and pattern-specific kernels. [CalibAtt][paper:arxiv:2603.05503] encodes contiguous key ranges as intervals, and [ScalingAttention][paper:arxiv:2606.23019] uses bitmaps for block membership. [Sparse Transformer][paper:arxiv:1904.10509] rearranges strided connectivity for block computation. [HilbertA][paper:arxiv:2509.26538] retains a Hilbert-ordered sequence across layers. [Sparse-vDiT][paper:arxiv:2506.03065] batches heads by calibrated pattern and dispatches them to specialized kernels.

### Dynamic support execution

The runtime must construct support and organize the resulting work. [DSV][paper:arxiv:2502.07590] fuses projected scoring and incremental top-k, and [Sol-Attn][paper:arxiv:2607.24027] fuses threshold selection with attention evaluation. [Light Interaction][paper:arxiv:2605.31158] fuses preparation and pooling, while [FAST-AR][paper:arxiv:2602.01801] uses low-bit matching. [Sparse VideoGen2][paper:arxiv:2505.18875], [MoGA][paper:arxiv:2510.18692], and [LIVEditor-14B][paper:arxiv:2605.04569] pack or reorder operands to improve locality. [HyperVAttention][paper:arxiv:2607.03012] merges query clusters using the cost of the resulting tiles, and [FVAttn][paper:arxiv:2607.16190] migrates work between devices based on observed load.

### General sparse execution

| System dimension | Common optimizations | Examples |
| --- | --- | --- |
| Data organization | Sparse index lists, implicit indexing, stride remapping, and bank mapping | [BSA][paper:arxiv:2509.01085], [Log-linear Sparse Attention][paper:arxiv:2512.16615], [Sliding Tile Attention][paper:arxiv:2502.04507], [Generalized Neighborhood Attention][paper:arxiv:2504.16922], [CogView][paper:arxiv:2105.13290], [DiSC][paper:arxiv:2605.25798] |
| Execution | Specialized and fused operators, tiled work, sparse mixed precision, batching, and persistent scheduling | [Jenga][paper:arxiv:2505.16864], [FlashOmni][paper:arxiv:2509.25401], [PISA][paper:arxiv:2602.01077], [FPSAttention][paper:arxiv:2506.04648], [PAROAttention][paper:arxiv:2506.16054], [PSA][paper:arxiv:2512.04025], [GRAT][paper:arxiv:2505.14687], [SPADE][paper:arxiv:2608.03335], [FG-Attn][paper:arxiv:2509.16518] |
| Dataflow | Cooperative gathers, selective communication, prefetching, asynchronous transfer, double buffering, and warp specialization | [DSA][paper:venue:iclr-2026-dsa], [FG-Attn][paper:arxiv:2509.16518], [ReWorld][paper:arxiv:2608.23565], [Veda][paper:arxiv:2605.30325], [PAROAttention][paper:arxiv:2506.16054], [Sliding Tile Attention][paper:arxiv:2502.04507], [PASA][paper:arxiv:2604.12219] |

<details>
<summary>Compare system implementations (Table IV)</summary>

As in Table III, a dash marks an unlisted detail. For example, §V-D3 describes how FG-Attn schedules work by KV-list length, so its [method profile](framework.md#auxiliary-mechanisms-and-systems) includes a list.

| Support | Method | Data organization | Execution | Dataflow |
| --- | --- | --- | --- | --- |
| Static | [Sparse Transformer][paper:arxiv:1904.10509] | Permutation | Specialized kernel | — |
| Static | [STA][paper:arxiv:2502.04507] | Implicit indexing and permutation | Tiled kernel | Asynchronous transfers and warp specialization |
| Static | [PAROAttention][paper:arxiv:2506.16054] | Bitmap and permutation | Mixed-precision tiles | Prefetching and double buffering |
| Static | [Sparse-vDiT][paper:arxiv:2506.03065] | — | Batched specialized kernels | — |
| Static | [CalibAtt][paper:arxiv:2603.05503] | Interval encoding | Tiled kernel | — |
| Dynamic | [DraftAttention][paper:arxiv:2505.14708] | Permutation | Tiling | — |
| Dynamic | [DSV][paper:arxiv:2502.07590] | — | Query grouping, fused kernel and cost-based dispatch | Selective communication |
| Dynamic | [FG-Attn][paper:arxiv:2509.16518] | — | Query grouping, cost-based dispatch and persistent scheduling | Cooperative gathers and asynchronous transfers |
| Dynamic | [SVG2][paper:arxiv:2505.18875] | Permutation | Variable block sizes | — |
| Dynamic | [HyperVAttention][paper:arxiv:2607.03012] | Permutation | Query grouping and kernel optimization | — |

</details>

### How system costs shape the algorithm

| Constraint | Design response |
| --- | --- |
| Available history | [ReWorld][paper:arxiv:2608.23565] bounds the GPU working set and retrieves older landmarks from host memory. |
| Tile size | [STA][paper:arxiv:2502.04507] moves windows in whole tiles. [HyperVAttention][paper:arxiv:2607.03012] merges small query clusters and shares their selected keys. |
| Sorting and memory traffic | [VecAttention][paper:arxiv:2603.29494] tests each score against the running maximum. [Sol-Attn][paper:arxiv:2607.24027] predicts a threshold from pooled key statistics. |
| Refresh and correction cost | [HEART][paper:arxiv:2605.14513] detects drift on pooled features. [PISA][paper:arxiv:2602.01077] shares a first-order statistic across blocks to reduce memory reads. |

**Bidirectional diffusion** repeatedly evaluates the full sequence of queries. Measure how much tile work the mask eliminates and how often the selector runs. **Autoregressive decoding** may issue very few queries against a long KV history. Check how much history fits on the device and how much data each retrieval moves.

## Evaluation benchmarks and metrics

Compare generation quality and speed under matched conditions. Fix the backbone, input shape, sampling schedule, precision, hardware and dense backend. Report how much work remains dense, including any warm-up steps.

### Generation quality

| Task | Benchmarks in Table V | What to measure |
| --- | --- | --- |
| Text-to-image | [GenEval][paper:arxiv:2310.11513], [T2I-CompBench][paper:arxiv:2307.06350] | Objects, counts, attributes, spatial relations and composition |
| Text- and image-to-video | [VBench][paper:arxiv:2311.17982], [VBench++][paper:arxiv:2411.13503], [T2V-CompBench][paper:arxiv:2407.14505] | Visual quality, motion, temporal consistency and prompt alignment |
| Long and autoregressive video | [VBench-Long][paper:arxiv:2411.13503] | Subject and motion consistency over long rollouts |
| World models | [ViewBench (ViewRoPE)][paper:arxiv:2602.07854] | Revisit fidelity, loop closure and geometric drift |
| Video editing | [EditVerseBench][paper:arxiv:2509.20360], [FiVE-Bench][paper:arxiv:2503.13684] | Edit accuracy, source preservation and temporal quality |

Use PSNR, SSIM or LPIPS with paired references or dense outputs. FID and FVD compare feature distributions, while IS measures classifier confidence and sample diversity. CLIPScore measures text alignment, and Chamfer distance compares point sets for 3D and 4D tasks.

The broader collection includes [MS-COCO][paper:arxiv:1405.0312], [EvalCrafter][paper:arxiv:2310.11440], [3D reconstruction with Google Scanned Objects][paper:arxiv:2604.05182] and [co-speech evaluation on TalkShow][paper:arxiv:2510.02617]. For video backbones such as [Wan][paper:arxiv:2503.20314], specify the model variant and frame count.

### Acceleration efficiency

| Measurement | What to report |
| --- | --- |
| Sparsity and FLOPs | Fraction of admissible edges or blocks skipped, plus attention and full-model FLOPs |
| Attention | Dense and sparse operator latency at the same shape, their ratio, and which preparation costs are included |
| End-to-end | Complete generation latency including selection, indexing, layout changes and the rest of the model |
| Throughput and streaming | Samples or frames per second, time to first frame and steady-state frame latency |
| Deployment | Peak device memory, feasible context length and inter-device communication volume |

Let **α** be the fraction of dense generation time spent in the replaced kernels, **r** their aggregate speedup, and **ω** the extra time outside them divided by dense generation time. If the remaining work is unchanged, end-to-end speedup is **1 / (1 − α + α/r + ω)**. Acceleration requires **α(1 − 1/r) > ω**. Count fused selection costs inside the kernel timing only once.

### HunyuanVideo results

Table VII compares five methods on [HunyuanVideo][paper:arxiv:2412.03603] at **720p on one H100**. The configurations use sparse attention at every denoising step without FP8. The [CSV](../data/hunyuanvideo.csv) contains measurements reported by [STA][paper:arxiv:2502.04507] and [SVG2][paper:arxiv:2505.18875]. Compare each row with the dense baseline **in its own source**. FLOPs reduction and speedup are dense-to-sparse ratios. ΔVBench is sparse minus dense in percentage points.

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

- **Same backend, different masks.** [CLEAR][paper:arxiv:2412.16112] and [Swin][paper:arxiv:2103.14030] both run on [FlexAttention][paper:arxiv:2412.05496]. At about 56% sparsity, CLEAR runs at 0.37× and large-window Swin at 1.24×. CLEAR's circular windows leave partially occupied tiles. The VBench losses are 0.3 and 3.7 points respectively.
- **Same mask, different kernels.** At 91% sparsity, [STA][paper:arxiv:2502.04507] reports **10.45× attention speedup** with its kernel built on [FlashAttention-3][paper:arxiv:2407.08608] and **7.30×** with FlexAttention. The dedicated kernel yields **3.53× end-to-end**. Shrinking the window raises the VBench loss from 0.3 to 2.1 points.
- **Different layouts.** [SVG][paper:arxiv:2502.01776] makes temporal keys contiguous in frame order. [SVG2][paper:arxiv:2505.18875] packs clusters into variable-size blocks. In the SVG2 study, the two achieve 2.48× and 2.69× end-to-end speedup at similar sparsity.

<details>
<summary>View the sparsity, FLOPs and speedup plot (Figure 6)</summary>

![Seven HunyuanVideo configurations projected onto pairs of axes for attention sparsity, model FLOPs reduction and end-to-end speedup](../assets/sparsity-flops-speedup.png)

The sparsity axis uses the reciprocal of the retained fraction. The axes use logarithmic spacing, compressed below 1× on the speedup axis. Solid gray diagonals indicate equal factors. The dashed line shows a least-squares fit to the projected measurements.

</details>

## Open research questions

- **Reliable support as content changes.** Which confidence signals should trigger a larger budget, a mask refresh or a dense fallback?
- **Portable dynamic sparsity.** How can a selector, compiler and runtime choose a layout and switch kernels as the sequence shape, hardware and load change?
- **Compositional acceleration.** How should a model share its error, latency and memory budgets across support selection, precision, cache refresh and correction?

## Applications

Use this index to find papers by generation task. It includes the repository's broader collection alongside examples from the survey.

<details>
<summary>Image generation and editing</summary>

<!-- BEGIN PAPERS: application-image -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [dit.xpu: Taming DiT Sparse Inference on Mobile SoCs](https://arxiv.org/abs/2611.19261) | arXiv 2026 | Schedules sparse diffusion inference across mobile processors. | [dit.xpu](https://github.com/IF-LAB-PKU/dit.xpu) |
| [Squaring-the-Sphere: Distortion-Free and Seamless Panorama Generation via CubeAtlas](https://arxiv.org/abs/2610.31565) | arXiv 2026 | Arranges rotated cubemap faces on one canvas for seamless panoramas. | — |
| [Sink-Sparse Hybrid Attention for Efficient Inference in T2I/T2V Diffusion Transformers](https://arxiv.org/abs/2610.22975) | arXiv 2026 | Combines persistent attention sinks with selective image and video attention. | — |
| [Backend-Agnostic Sparse Attention for Fast High-Resolution Visual Generation](https://arxiv.org/abs/2610.08772) | arXiv 2026 | Uses backend-independent sparsity for high-resolution visual synthesis. | [BASA](https://github.com/lama0110/BASA) |
| [UniCache: Task- and Type-Aware KV Cache Compression for Unified Multimodal Models](https://arxiv.org/abs/2609.32831) | arXiv 2026 | Conditions cache compression on the task and token type. | — |
| [Understanding and Exploiting Diagonal Attention Sparsity in Autoregressive Image Generation](https://arxiv.org/abs/2609.19702) | arXiv 2026 | Studies which near-diagonal interactions matter for autoregressive image generation. | — |
| [Entropy-Aware Dynamic KV Cache Sparsification for Autoregressive Image Generation and Editing](https://proceedings.mlr.press/v306/tong26k.html) | ICML 2026 | Adapts the KV budget to entropy during autoregressive image generation and editing. | — |
| [DiSC: Resolution-Scalable Acceleration of Diffusion Models by Exploiting Sparsity and Cached Token Reuse with Hash-based Distribution](https://arxiv.org/abs/2605.25798) | arXiv 2026 | Uses temporal similarity to reuse sparsity patterns and maps mixed dense and sparse work to memory banks. | — |
| [ElasticDiT: Efficient Diffusion Transformers via Elastic Architecture and Sparse Attention for High-Resolution Image Generation on Mobile Devices](https://arxiv.org/abs/2605.15684) | arXiv 2026 | Shifts image blocks across layers and masks the lowest-scoring blocks using mean-pooled queries and keys. | — |
| [AccelAes: Accelerating Diffusion Transformers for Training-Free Aesthetic-Enhanced Image Generation](https://arxiv.org/abs/2603.12575) | ECCV 2026 | Adapts spatiotemporal computation to aesthetic importance in image synthesis. | [AccelAes](https://github.com/xuanhuayin/AccelAes) |
| [SparVAR: Exploring Sparsity in Visual AutoRegressive Modeling for Training-Free Acceleration](https://arxiv.org/abs/2602.04361) | CVPR 2026 | Rounds token selections to blocks and upsamples a residual from an earlier image scale. | [SparVAR](https://github.com/CAS-CLab/SparVAR) |
| [PISA: Piecewise Sparse Attention Is Wiser for Efficient Diffusion Transformers](https://arxiv.org/abs/2602.01077) | NeurIPS 2026 | Adds Taylor estimates for omitted blocks and shares first-order statistics to limit memory reads. | [PISA](https://github.com/xie-lab-ml/piecewise-sparse-attention) |
| [RainFusion2.0: Temporal-Spatial Awareness and Hardware-Efficient Block-wise Sparse Attention](https://arxiv.org/abs/2512.24086) | arXiv 2025 | Predicts masks with block means, reorders spatiotemporal tokens and preserves first-frame links in both directions. | — |
| [Trainable Log-linear Sparse Attention for Efficient Diffusion Transformers](https://arxiv.org/abs/2512.16615) | CVPR 2026 | Recursively ranks descendants of coarse groups and builds reverse index lists for backpropagation. | [LLSA](https://github.com/SingleZombie/LLSA) |
| [Hilbert-Guided Sparse Local Attention](https://arxiv.org/abs/2511.05832) | ICLR 2026 | Orders tokens along a Hilbert curve to form local attention groups. | — |
| [HilbertA: Hilbert-Curve-Aligned Sparse Attention for 2D Structured Data](https://proceedings.mlr.press/v306/zheng26m.html) | ICML 2026 | Keeps tokens in Hilbert order across layers so local windows follow spatial proximity. | — |
| [Make It Efficient: Dynamic Sparse Attention for Autoregressive Image Generation](https://arxiv.org/abs/2506.18226) | arXiv 2025 | Uses earlier value features to identify redundant context during autoregressive image generation. | — |
| [HMAR: Efficient Hierarchical Masked Auto-Regressive Image Generation](https://arxiv.org/abs/2506.04421) | CVPR 2025 | Generates images using hierarchical masked autoregressive predictions. | — |
| [Chipmunk: Training-Free Acceleration of Diffusion Transformers with Dynamic Column-Sparse Deltas](https://arxiv.org/abs/2506.03275) | arXiv 2025 | Updates selected columns of cached activations as denoising progresses. | — |
| [Re-ttention: Ultra Sparse Visual Generation via Attention Statistical Reshape](https://arxiv.org/abs/2505.22918) | NeurIPS 2025 | Rescales retained weights with a cached denominator ratio and adds a reference residual. | [Re-ttention](https://github.com/cccrrrccc/Re-ttention) |
| [Grouping First, Attending Smartly: Training-Free Acceleration for Diffusion Transformers](https://arxiv.org/abs/2505.14687) | arXiv 2025 | Groups neighboring queries to share one structured key region sized for GPU execution. | — |
| [PLADIS: Pushing the Limits of Attention in Diffusion Models at Inference Time by Leveraging Sparsity](https://arxiv.org/abs/2503.07677) | ICCV 2025 | Exploits attention sparsity at inference time in pretrained diffusion models. | — |
| [CLEAR: Conv-Like Linearization Revs Pre-Trained Diffusion Transformers Up](https://arxiv.org/abs/2412.16112) | NeurIPS 2025 | Limits each image query to a circular neighborhood in a pretrained diffusion model. | [CLEAR](https://github.com/Huage001/CLEAR) |
| [LiteVAR: Compressing Visual Autoregressive Modelling with Efficient Attention and Quantization](https://arxiv.org/abs/2411.17178) | arXiv 2024 | Calibrates windows by retained attention mass and reuses conditional attention outputs in the unconditional branch. | — |
| [DynaST: Dynamic Sparse Transformer for Exemplar-Guided Image Generation](https://arxiv.org/abs/2207.06124) | ECCV 2022 | Learns sparse correspondences across image domains for exemplar-guided translation. | [DynaST](https://github.com/Huage001/DynaST) |
| [CogView: Mastering Text-to-Image Generation via Transformers](https://arxiv.org/abs/2105.13290) | NeurIPS 2021 | Combines local image blocks with text links and randomly sampled global pivots. | — |
| [Zero-Shot Text-to-Image Generation](https://arxiv.org/abs/2102.12092) | ICML 2021 | Alternates row, column and convolutional masks while keeping text visible to image tokens. | [Project only](https://github.com/openai/DALL-E) |
| [Semantic Layout Manipulation with High-Resolution Sparse Attention](https://arxiv.org/abs/2012.07288) | arXiv 2020 | Propagates reference-image matches between neighboring queries and searches near existing matches. | — |
| [Efficient Content-Based Sparse Attention with Routing Transformers](https://arxiv.org/abs/2003.05997) | TACL 2021 | Routes tokens by online spherical k-means with a fixed capacity per centroid. | — |
| [Sparse Sinkhorn Attention](https://arxiv.org/abs/2002.11296) | ICML 2020 | Learns to reorder blocks with Sinkhorn normalization before local attention. | — |
| [Your Local GAN: Designing Two Dimensional Local Attention Mechanisms for Generative Models](https://arxiv.org/abs/1911.12287) | CVPR 2020 | Orders image positions by Manhattan distance to preserve local propagation paths. | — |
| [Generating Long Sequences with Sparse Transformers](https://arxiv.org/abs/1904.10509) | arXiv 2019 | Combines local and strided factors and rearranges strided tokens for block execution. | [sparse_attention](https://github.com/openai/sparse_attention) |
| [Image Transformer](https://arxiv.org/abs/1802.05751) | ICML 2018 | Restricts image self-attention to one- or two-dimensional neighborhoods. | [Tensor2Tensor](https://github.com/tensorflow/tensor2tensor) |

<!-- END PAPERS: application-image -->

</details>

<details>
<summary>General video generation</summary>

<!-- BEGIN PAPERS: application-video -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [PoCoAttn: Position-Content Collaborative Sparse Attention for Fast and High-Fidelity Video Generation](https://arxiv.org/abs/2611.20307) | arXiv 2026 | Resolves stable positional interactions offline and content-dependent interactions online. | — |
| [Token2Tile: Token-Wise Sparse Attention with Tile Execution through a Low-Rank Space for Video DiTs](https://arxiv.org/abs/2611.17930) | arXiv 2026 | Maps token-level selection through a low-rank space to tile execution. | — |
| [TRACE: Trajectory Synchronization for Training-Free Resolution Extension in Video Generation](https://arxiv.org/abs/2611.15983) | arXiv 2026 | Synchronizes denoising trajectories to extend video resolution without training. | [Project only](https://github.com/libozhu03/TRACE) |
| [OneReel: Efficient Multi-Scene Video Generation with Scene-Structured Attention](https://arxiv.org/abs/2611.10594) | arXiv 2026 | Structures attention around scene boundaries in multi-scene generation. | — |
| [ESTRA: Enabling Extreme Attention Sparsity for Training-Free Video Diffusion Acceleration](https://arxiv.org/abs/2611.10448) | arXiv 2026 | Concentrates exact computation on a small fraction of interactions and refines the approximation. | — |
| [InstaGen: Group-Shared Importance Sampling for Fast Video Generation](https://arxiv.org/abs/2611.08610) | arXiv 2026 | Shares importance samples across groups of video queries. | — |
| [DecoupAttn: Decoupled Sparse Attention for Training-Free Acceleration of Video Diffusion](https://arxiv.org/abs/2611.05917) | arXiv 2026 | Separates attention computations to speed up pretrained video diffusion models. | — |
| [AB-Attention: Accurate Block Attention for Accelerating Video Diffusion Transformers](https://arxiv.org/abs/2610.39663) | arXiv 2026 | Improves block selection accuracy in video diffusion transformers. | [AB-Attention](https://github.com/InfRec-Cardinal/AB-Attention) |
| [Sparsity Should Be ALLOTted by Output: Training-Free Allocation of Block-Sparse Attention for Video Diffusion Transformers](https://arxiv.org/abs/2610.29441) | arXiv 2026 | Allocates block budgets according to their effect on attention outputs. | — |
| [RECAP: Reciprocal Sparse Attention and Hierarchical Caching for Efficient Video Diffusion](https://arxiv.org/abs/2610.26244) | arXiv 2026 | Couples reciprocal sparse attention with hierarchical caching. | [RECAP](https://github.com/lyraxtg/RECAP) |
| [Sink-Sparse Hybrid Attention for Efficient Inference in T2I/T2V Diffusion Transformers](https://arxiv.org/abs/2610.22975) | arXiv 2026 | Combines persistent attention sinks with selective image and video attention. | — |
| [Sparse Attention for Video Generation Acceleration via Growing Sparsity and Reduced Search](https://arxiv.org/abs/2610.21129) | arXiv 2026 | Increases sparsity during denoising and reuses earlier selections to reduce search. | — |
| [Competition Domains Matter: Selective Head Globalization for Training-Free Sparse Attention in Video Diffusion Transformers](https://arxiv.org/abs/2610.14672) | arXiv 2026 | Shares a ranking pool across low-entropy heads while retaining local selection elsewhere. | — |
| [iCATS: Fast Video Generation via Interaction-Aware Sparse Attention and Timestep-Adaptive Sparsity](https://arxiv.org/abs/2610.11302) | NeurIPS 2026 | Adapts sparsity across denoising steps using interaction patterns. | — |
| [Backend-Agnostic Sparse Attention for Fast High-Resolution Visual Generation](https://arxiv.org/abs/2610.08772) | arXiv 2026 | Uses backend-independent sparsity for high-resolution visual synthesis. | [BASA](https://github.com/lama0110/BASA) |
| [MC-Sparse: Deconstructing and Closing the Dense-Sparse Attention Gap in Diffusion Transformers](https://arxiv.org/abs/2610.06801) | arXiv 2026 | Studies the gap between dense and sparse attention in diffusion transformers. | — |
| [PARK: Accurate Block Retrieval for Sparse Attention in Video Diffusion Transformers](https://arxiv.org/abs/2609.38978) | arXiv 2026 | Retrieves high-importance blocks for sparse video diffusion attention. | — |
| [Parameterized Stripe Attention for Efficient Video Generation](https://arxiv.org/abs/2609.37001) | arXiv 2026 | Parameterizes stripe-shaped attention patterns for video diffusion. | — |
| [DraftAttention2: Fast Video Diffusion with Low-Resolution-Guided Mixed-Precision Attention](https://arxiv.org/abs/2609.32628) | arXiv 2026 | Uses low-resolution guidance to allocate precision across video attention computations. | [Project only](https://github.com/anemoi-project/anemoi) |
| [Carnator: Fast Text-to-Video Generation with Generation-Native Compatibility-Guided Cross-Request Reuse](https://arxiv.org/abs/2609.32420) | arXiv 2026 | Evaluates whether past computations can be reused for a new generation request. | — |
| [SparkDiffusion: Mitigating the High-Sparsity Trap — A Unified Framework for up to 265× Single-GPU Acceleration of Visual Generation](https://arxiv.org/abs/2609.23153) | arXiv 2026 | Addresses quality degradation at high sparsity in single-GPU diffusion inference. | [Project only](https://github.com/AlibabaResearch/SparkDiffusion) |
| [SCOPE: Subspace Clustering with Online Per-Head Top-K Estimation for Sparse Video Attention](https://arxiv.org/abs/2608.12780) | arXiv 2026 | Clusters keys in rotary subspaces and estimates a per-head minimum count for mass-based selection. | — |
| [LoSA: Near-Lossless Sparse Attention for Training-Free Video Diffusion Acceleration](https://arxiv.org/abs/2608.12032) | arXiv 2026 | Limits attention reconstruction loss while pruning video diffusion blocks. | — |
| [SPADE: An Input-Adaptive Sparse Attention Engine for Fast Video Diffusion Models Inference](https://arxiv.org/abs/2608.03335) | DAC 2026 | Chooses blocking schemes by head and batches heads that share a scheme into one launch. | [DAC-SPADE](https://github.com/6somehow/DAC-SPADE) |
| [Token Radius Attention for Efficient Video Generation](https://arxiv.org/abs/2608.02504) | arXiv 2026 | Estimates token budgets from entropy and reuses warm-up masks after rounding selections to blocks. | [Token-Radius-Attention](https://github.com/IF-LAB-PKU/Token-Radius-Attention) |
| [Sol-Attn: Accelerating Video Generation Inference via On-the-Fly Attention Sparsification](https://arxiv.org/abs/2607.24027) | arXiv 2026 | Predicts a threshold from pooled key statistics and consumes selected blocks inside the same kernel. | — |
| [FVAttn: Adaptive Sparse Attention with Runtime Load Balancing for Video Generation](https://arxiv.org/abs/2607.16190) | arXiv 2026 | Expands budgets on lightly loaded devices and migrates work to reduce distributed stragglers. | — |
| [ScalingAttention: Discovering Intrinsic Sparse Attention Topology for Video Diffusion Transformers](https://arxiv.org/abs/2606.23019) | arXiv 2026 | Estimates mask fidelity on sampled query rows and stores a calibrated topology as a bitmap. | — |
| [Training-free sparse attention based on cumulative energy filtering](https://arxiv.org/abs/2606.16317) | arXiv 2026 | Compares a tile maximum with running normalization statistics to bound its attention contribution. | — |
| [RAPID: Reusing Attention Sparsity with Inter-step Adaptation for Efficient Video Diffusion](https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_RAPID_Reusing_Attention_Sparsity_with_Inter-step_Adaptation_for_Efficient_Video_CVPR_2026_paper.pdf) | CVPR 2026 | Reuses block scores from warm-up to prune the mask again without another scoring pass. | — |
| [OSP-Next: Efficient High-Quality Video Generation with Sparse Sequence Parallelism, HiF8 Quantization, and Reinforcement Learning](https://arxiv.org/abs/2605.28691) | arXiv 2026 | Combines spatial sparsity and sequence parallelism with low-precision video generation. | — |
| [DFSAttn: Dynamic Fine-grained Sparse Attention for Efficient Video Generation](https://arxiv.org/abs/2605.23445) | ICML 2026 | Pools queries and keys within sub-blocks, aggregates scores into block masks and reuses them across steps. | [DFSAttn](https://github.com/jessica-hujie/DFSAttn) |
| [Efficient Long-Context Modeling in Diffusion Language Models via Block Approximate Sparse Attention](https://arxiv.org/abs/2605.19726) | CVPR Findings 2026 | Scores downsampled blocks to select interactions in diffusion language models and tests the selector on Wan2.1 video generation. | — |
| [HEART: Exploiting Head Heterogeneity in Sparse Attention for Video Diffusion](https://arxiv.org/abs/2605.14513) | arXiv 2026 | Detects drift in pooled features to refresh masks and coordinates head decisions at the layer level. | — |
| [AdaCluster: Adaptive Query-Key Clustering for Sparse Attention in Video Generation](https://arxiv.org/abs/2604.18348) | CVPR 2026 | Seeds query and key clustering with centroids from the preceding denoising step. | [Adacluster](https://github.com/USTC-MLSys/Adacluster) |
| [Ride the Wave: Precision-Allocated Sparse Attention for Smooth Video Generation](https://arxiv.org/abs/2604.12219) | arXiv 2026 | Perturbs block rankings and prefetches grouped Taylor statistics to compensate skipped blocks. | — |
| [Attention Sparsity is Input-Stable: Training-Free Sparse Attention for Video Generation via Offline Sparsity Profiling and Online QK Co-Clustering](https://arxiv.org/abs/2603.18636) | ICML 2026 | Alternates query and key clustering and reuses group assignments between scheduled updates. | [SVOO](https://github.com/Mutual-Luo/SVOO) |
| [SVG-EAR: Parameter-Free Linear Compensation for Sparse Video Generation via Error-aware Routing](https://arxiv.org/abs/2603.08982) | ECCV 2026 | Ranks blocks by expected compensation error per cost and estimates the rest with cluster means. | [Sparse-VideoGen](https://github.com/svg-project/Sparse-VideoGen) |
| [Accelerating Text-to-Video Generation with Calibrated Sparse Attention](https://arxiv.org/abs/2603.05503) | ECCV 2026 | Calibrates a top-p mask for each layer and head, then encodes frequently selected blocks as intervals. | [ml-calibatt](https://github.com/apple-aiml-research/ml-calibatt) |
| [PISA: Piecewise Sparse Attention Is Wiser for Efficient Diffusion Transformers](https://arxiv.org/abs/2602.01077) | NeurIPS 2026 | Adds Taylor estimates for omitted blocks and shares first-order statistics to limit memory reads. | [PISA](https://github.com/xie-lab-ml/piecewise-sparse-attention) |
| [VMonarch: Efficient Video Diffusion Transformers with Structured Attention](https://arxiv.org/abs/2601.22275) | arXiv 2026 | Factorizes spatiotemporal attention to capture both within-frame and cross-frame dependencies. | [VMonarch](https://github.com/EricLina/VMonarch) |
| [SALAD: Achieve High-Sparsity Attention via Efficient Linear Attention Tuning for Video Diffusion Transformer](https://arxiv.org/abs/2601.16515) | arXiv 2026 | Tunes a lightweight linear branch in parallel with sparse video attention. | — |
| [Mixture of Distributions Matters: Dynamic Sparse Attention for Efficient Video Diffusion Transformers](https://arxiv.org/abs/2601.11641) | arXiv 2026 | Updates an attention map with new scores and reuses stored entries at skipped positions. | — |
| [RainFusion2.0: Temporal-Spatial Awareness and Hardware-Efficient Block-wise Sparse Attention](https://arxiv.org/abs/2512.24086) | arXiv 2025 | Predicts masks with block means, reorders spatiotemporal tokens and preserves first-frame links in both directions. | — |
| [USV: Unified Sparsification for Accelerating Video Diffusion Models](https://arxiv.org/abs/2512.05754) | arXiv 2025 | Allocates sparsity across layers using the entropy of their attention distributions. | — |
| [Rectified SpaAttn: Revisiting Attention Sparsity for Efficient Video Generation](https://arxiv.org/abs/2511.19835) | arXiv 2025 | Estimates retained attention mass from pooled full-context weights and rescales the sparse result. | [Rectified-SpaAttn](https://github.com/BienLuky/Rectified-SpaAttn) |
| [LiteAttention: A Temporal Sparse Attention for Diffusion Transformers](https://arxiv.org/abs/2511.11062) | arXiv 2025 | Carries tile-skip decisions across denoising steps and updates the mask as additional tiles qualify. | [LiteAttention](https://github.com/moonmath-ai/LiteAttention) |
| [SLA: Beyond Sparsity in Diffusion Transformers via Fine-Tunable Sparse-Linear Attention](https://arxiv.org/abs/2509.24006) | ICLR 2026 | Evaluates critical blocks exactly and learns a projection of linear attention over marginal blocks. | [SLA](https://github.com/thu-ml/SLA) |
| [QuantSparse: Comprehensively Compressing Video Diffusion Transformer with Model Quantization and Attention Sparsification](https://arxiv.org/abs/2509.23681) | ICLR 2026 | Corrects quantized sparse outputs using cached residuals and their dominant inter-step changes. | [Project only](https://github.com/wlfeng0509/QuantSparse) |
| [FG-Attn: Leveraging Fine-Grained Sparse Attention in Video Diffusion Models](https://arxiv.org/abs/2509.16518) | arXiv 2025 | Uses different query and key group sizes and schedules the longest KV lists first. | — |
| [Bidirectional Sparse Attention for Faster Video Diffusion Training](https://arxiv.org/abs/2509.01085) | arXiv 2025 | Derives an adaptive mass target from score statistics and stores selected KV indices per query block. | — |
| [BLADE: Block-Sparse Attention Meets Step Distillation for Efficient Video Generation](https://arxiv.org/abs/2508.10774) | ICLR 2026 | Jointly trains adaptive block masks and a step-distilled video generator using sampled maxima to score blocks. | — |
| [FPSAttention: Training-Aware FP8 and Sparsity Co-Design for Fast Video Diffusion](https://arxiv.org/abs/2506.04648) | arXiv 2025 | Scales queries and keys per sparse tile to run FP8 attention with higher-precision outputs. | — |
| [Sparse-vDiT: Unleashing the Power of Sparse Attention to Accelerate Video Diffusion Transformers](https://arxiv.org/abs/2506.03065) | arXiv 2025 | Compares diagonal and stripe templates with dense attention, then batches heads by selected mode. | [Project only](https://github.com/Peyton-Chen/Sparse-vDiT) |
| [Re-ttention: Ultra Sparse Visual Generation via Attention Statistical Reshape](https://arxiv.org/abs/2505.22918) | NeurIPS 2025 | Rescales retained weights with a cached denominator ratio and adds a reference residual. | [Re-ttention](https://github.com/cccrrrccc/Re-ttention) |
| [RainFusion: Adaptive Video Generation Acceleration via Multi-Dimensional Visual Redundancy](https://arxiv.org/abs/2505.21036) | arXiv 2025 | Chooses between spatial, temporal and textural patterns online using estimated retained mass. | — |
| [Sparse VideoGen2: Accelerate Video Generation with Sparse Attention via Semantic-Aware Permutation](https://arxiv.org/abs/2505.18875) | NeurIPS 2025 | Reuses centroids, selects key clusters by cumulative mass and packs each cluster contiguously. | [Sparse-VideoGen](https://github.com/svg-project/Sparse-VideoGen) |
| [VORTA: Efficient Video Diffusion via Routing Sparse Attention](https://arxiv.org/abs/2505.18809) | NeurIPS 2025 | Routes attention to selected regions in video diffusion transformers. | [VORTA](https://github.com/wenhao728/VORTA) |
| [Training-Free Efficient Video Generation via Dynamic Token Carving](https://arxiv.org/abs/2505.16864) | NeurIPS 2025 | Keeps a minimum fraction of top blocks, adds blocks to meet a mass target and preserves text links. | [Jenga](https://github.com/JIA-Lab-research/Jenga) |
| [Grouping First, Attending Smartly: Training-Free Acceleration for Diffusion Transformers](https://arxiv.org/abs/2505.14687) | arXiv 2025 | Groups neighboring queries to share one structured key region sized for GPU execution. | — |
| [VSA: Faster Video Diffusion with Trainable Sparse Attention](https://arxiv.org/abs/2505.13389) | NeurIPS 2025 | Trains a coarse selector and evaluates fine attention inside selected video cubes aligned with tiles. | [FastVideo](https://github.com/hao-ai-lab/FastVideo) |
| [DraftAttention: Fast Video Diffusion via Low-Resolution Attention Guidance](https://arxiv.org/abs/2505.14708) | arXiv 2025 | Averages regional queries and keys to rank regions before computing detailed attention. | [DraftAttention](https://github.com/shawnricecake/draft-attention) |
| [DiTFastAttnV2: Head-wise Attention Compression for Multi-Modality Diffusion Transformers](https://arxiv.org/abs/2503.22796) | ICCV 2025 | Combines per-head error and measured latency in a joint optimization of compression choices. | — |
| [Efficient-vDiT: Efficient Video Diffusion Transformers With Attention Tile](https://arxiv.org/abs/2502.06155) | arXiv 2025 | Chooses the number of global frames using hidden-state error across sampled denoising steps. | — |
| [Fast Video Generation with Sliding Tile Attention](https://arxiv.org/abs/2502.04507) | ICML 2025 | Calibrates per-head 3D windows and slides them in whole tiles to avoid partial blocks. | [FastVideo](https://github.com/hao-ai-lab/FastVideo) |
| [Sparse VideoGen: Accelerating Video Diffusion Transformers with Spatial-Temporal Sparsity](https://arxiv.org/abs/2502.01776) | ICML 2025 | Tests spatial and temporal masks on sampled queries and makes temporal keys contiguous. | [Sparse-VideoGen](https://github.com/svg-project/Sparse-VideoGen) |
| [Open-Sora: Democratizing Efficient Video Production for All](https://arxiv.org/abs/2412.20404) | arXiv 2024 | Separates within-frame attention from temporal attention at matching spatial positions. | [Open-Sora](https://github.com/hpcaitech/Open-Sora) |
| [Qihoo-T2X: An Efficient Proxy-Tokenized Diffusion Transformer for Text-to-Any-Task](https://arxiv.org/abs/2409.04005) | arXiv 2024 | Combines shifted local windows with proxy tokens for global communication. | — |
| [DiTFastAttn: Attention Compression for Diffusion Transformer Models](https://arxiv.org/abs/2406.08552) | NeurIPS 2024 | Selects windows by output error and reuses the dense-to-window residual from a reference step. | [DiTFastAttn](https://github.com/thu-nics/DiTFastAttn) |
| [Photorealistic Video Generation with Diffusion Models](https://arxiv.org/abs/2312.06662) | ECCV 2024 | Alternates spatial and spatiotemporal windows to mix information across consecutive frames. | — |
| [Tune-A-Video: One-Shot Tuning of Image Diffusion Models for Text-to-Video Generation](https://arxiv.org/abs/2212.11565) | ICCV 2023 | Adapts a pretrained image diffusion model to a single video for text-guided editing. | — |

<!-- END PAPERS: application-video -->

</details>

<details>
<summary>Long video generation</summary>

<!-- BEGIN PAPERS: application-long-video -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [Reference Forcing: Long Video Generation with Region-Guided Drift Correction](https://arxiv.org/abs/2611.21559) | arXiv 2026 | Corrects regional drift during long video generation using reference guidance. | — |
| [ScoutCache: Efficient Few-Step Autoregressive Video Diffusion via Conditional Readout and Selective Caching](https://arxiv.org/abs/2611.21038) | arXiv 2026 | Selects which cached information to read during few-step autoregressive video generation. | — |
| [Semantically Aligned KV Cache Compression for Efficient Agentic Autoregressive Video Generation](https://arxiv.org/abs/2611.11452) | arXiv 2026 | Preserves semantically relevant history for agent-driven video rollouts. | — |
| [Learning-to-Memorize: Dynamic Context Management for Long-Horizon Autoregressive Video Generation](https://arxiv.org/abs/2611.01858) | NeurIPS 2026 | Manages retained history dynamically across long autoregressive rollouts. | — |
| [Dynamics-Aware Sparse Attention for Efficient Autoregressive Video Diffusion](https://arxiv.org/abs/2610.26262) | NeurIPS 2026 | Uses motion dynamics to guide sparse autoregressive video diffusion. | — |
| [CineMem: Attention-Aligned Fine-grained Memory Retrieval for Multi-Shot Long Video Generation](https://arxiv.org/abs/2610.17926) | arXiv 2026 | Retrieves fine-grained memories for consistency across shots. | — |
| [Memory Forcing: Attendable Mid-Horizon History for Streaming Video Generation](https://arxiv.org/abs/2610.11756) | arXiv 2026 | Makes intermediate-range history available during streaming synthesis. | — |
| [MosaiChunk: Compositing Spatio-Temporal Memory for Autoregressive Video Generation](https://arxiv.org/abs/2610.02153) | arXiv 2026 | Composes past spatial and temporal information into memory chunks. | — |
| [WaveAlign: Cache-Aware Query-Row Scheduling for Sparse Attention in Long-Video Generation](https://arxiv.org/abs/2609.34814) | arXiv 2026 | Reorders query rows to improve cache reuse in sparse video attention. | — |
| [DensityKV: Density-Guided KV Cache Compression for Long Video Generation](https://arxiv.org/abs/2608.27922) | arXiv 2026 | Compresses video KV history using density estimates. | [DensityKV](https://github.com/ZhaoWQQ/DensityKV) |
| [RECAP-Forcing: Retaining Content Appearances for Long Video Generation](https://arxiv.org/abs/2608.26671) | arXiv 2026 | Retains novel appearances to preserve earlier content in long videos. | — |
| [HyperVAttention: Efficient Sparse Attention with Spatio-Temporal Clustering for Video Diffusion](https://arxiv.org/abs/2607.03012) | NeurIPS 2026 | Merges small query clusters by estimating rounded tile costs and the union of their selected keys. | — |
| [LVSA: Training-Free Sparse Attention for Long Video Diffusion](https://arxiv.org/abs/2605.31057) | arXiv 2026 | Retains nearby frames densely and periodically samples complete distant frames. | [LongVideoSparseAttention](https://github.com/JiusiServe/LongVideoSparseAttention) |
| [Veda: Scalable Video Diffusion via Distilled Sparse Attention](https://arxiv.org/abs/2605.30325) | ICML 2026 | Learns per-head tile scores and overlaps loading selected KV tiles with matrix multiplication. | — |
| [DynamicRad: Content-Adaptive Sparse Attention for Long Video Diffusion](https://arxiv.org/abs/2604.20470) | NeurIPS 2026 | Constrains content-adaptive block selection with a radial locality prior. | [DynamicRad](https://github.com/Adamlong3/DynamicRad) |
| [LongCat-Video Technical Report](https://arxiv.org/abs/2510.22200) | arXiv 2025 | Pools 3D video blocks and fixes the key-block count per query block to balance training work. | [LongCat-Video](https://github.com/meituan-longcat/LongCat-Video) |
| [HoloCine: Holistic Generation of Cinematic Multi-Shot Long Video Narratives](https://arxiv.org/abs/2510.20822) | CVPR 2026 | Coordinates multiple shots within a shared long-form video narrative. | — |
| [MoGA: Mixture-of-Groups Attention for End-to-End Long Video Generation](https://arxiv.org/abs/2510.18692) | ICLR 2026 | Learns balanced token routes and packs queries, keys and values in the same group order. | — |
| [Mixture of Contexts for Long Video Generation](https://arxiv.org/abs/2508.21058) | arXiv 2025 | Combines different context ranges for long video generation. | — |
| [Compact Attention: Exploiting Structured Spatio-Temporal Sparsity for Fast Video Generation](https://arxiv.org/abs/2508.12969) | arXiv 2025 | Contracts windows by minimizing attention recall lost per unit of computation saved. | — |
| [VMoBA: Mixture-of-Block Attention for Video Diffusion Models](https://arxiv.org/abs/2506.23858) | arXiv 2025 | Adapts mixture-of-block routing to video diffusion. | [VMoBA](https://github.com/KlingAIResearch/VMoBA) |
| [Radial Attention: O(n log n) Sparse Attention with Energy Decay for Long Video Generation](https://arxiv.org/abs/2506.19852) | NeurIPS 2025 | Narrows spatial attention bands as frame distance grows to thin out distant interactions. | [radial-attention](https://github.com/mit-han-lab/radial-attention) |
| [Training-free and Adaptive Sparse Attention for Efficient Long Video Generation](https://arxiv.org/abs/2502.21079) | ICCV 2025 | Reuses log-sum-exp values to normalize block scores during online mask searches. | — |
| [Open-Sora Plan: Open-Source Large Video Generation Model](https://arxiv.org/abs/2412.00131) | arXiv 2024 | Alternates partitions of regularly spaced tokens and groups to extend spatial and temporal coverage. | [Open-Sora-Plan](https://github.com/PKU-YuanGroup/Open-Sora-Plan) |

<!-- END PAPERS: application-long-video -->

</details>

<details>
<summary>Autoregressive and streaming video</summary>

<!-- BEGIN PAPERS: application-streaming -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [Reference Forcing: Long Video Generation with Region-Guided Drift Correction](https://arxiv.org/abs/2611.21559) | arXiv 2026 | Corrects regional drift during long video generation using reference guidance. | — |
| [ScoutCache: Efficient Few-Step Autoregressive Video Diffusion via Conditional Readout and Selective Caching](https://arxiv.org/abs/2611.21038) | arXiv 2026 | Selects which cached information to read during few-step autoregressive video generation. | — |
| [Semantically Aligned KV Cache Compression for Efficient Agentic Autoregressive Video Generation](https://arxiv.org/abs/2611.11452) | arXiv 2026 | Preserves semantically relevant history for agent-driven video rollouts. | — |
| [Dynamics-Aware Sparse Attention for Efficient Autoregressive Video Diffusion](https://arxiv.org/abs/2610.26262) | NeurIPS 2026 | Uses motion dynamics to guide sparse autoregressive video diffusion. | — |
| [Memory Forcing: Attendable Mid-Horizon History for Streaming Video Generation](https://arxiv.org/abs/2610.11756) | arXiv 2026 | Makes intermediate-range history available during streaming synthesis. | — |
| [DeCoPrune: Efficient KV-Cache Pruning for Autoregressive Video Diffusion via Denoising Consistency](https://arxiv.org/abs/2609.39096) | arXiv 2026 | Prunes the video KV cache using consistency across denoising steps. | [CMBench](https://github.com/DeCoPrune/CMBench) |
| [UnStep: Training-Free Acceleration of Causal Video Diffusion with Fewer Steps Than Distillation](https://arxiv.org/abs/2609.32518) | arXiv 2026 | Reduces inference steps in pretrained few-step causal video generators. | — |
| [SparSTAR: Sparse Attention for SpaceTime AutoRegressive Video Synthesis](https://arxiv.org/abs/2608.10519) | arXiv 2026 | Selects context across space and time for autoregressive video synthesis. | — |
| [HeadCast: Casting Attention Heads for Efficient Autoregressive Video Generation](https://arxiv.org/abs/2607.20125) | arXiv 2026 | Tests restricted contexts after warm-up and retains sliding windows for heads that fail fidelity checks. | [HeadCast](https://github.com/sjlgaga/HeadCast) |
| [Focused Forcing: Content-Aware Per-Frame KV Selection for Efficient Autoregressive Video Diffusion](https://arxiv.org/abs/2605.18346) | arXiv 2026 | Scores historical frame keys against current queries to retrieve context during long rollouts. | [Project only](https://github.com/caipeiliang2004/Focused-Forcing) |
| [Sparse Forcing: Native Trainable Sparse Attention for Real-time Autoregressive Diffusion Video Generation](https://arxiv.org/abs/2604.21221) | arXiv 2026 | Keeps a fixed-capacity memory of salient blocks and updates it alongside local sparse attention. | — |
| [MonarchRT: Efficient Attention for Real-Time Video Generation](https://arxiv.org/abs/2602.12271) | arXiv 2026 | Pairs structured attention with tuned Triton kernels for real-time generation. | — |
| [Light Forcing: Accelerating Autoregressive Video Diffusion via Sparse Attention](https://arxiv.org/abs/2602.04789) | ICML 2026 | Retrieves relevant past frames before selecting individual blocks within those frames. | [Light Forcing](https://github.com/chengtao-lv/LightForcing) |
| [MSC: Multi-Scale Spatio-Temporal Causal Attention for Autoregressive Video Diffusion](https://arxiv.org/abs/2412.09828) | arXiv 2024 | Keeps high-resolution attention local and samples a broader low-resolution context at temporal strides. | — |
| [NUWA-Infinity: Autoregressive over Autoregressive Generation for Infinite Visual Synthesis](https://arxiv.org/abs/2207.09814) | NeurIPS 2022 | Conditions each new patch on neighboring patches that have already been generated. | [Project only](https://github.com/microsoft/NUWA) |
| [GODIVA: Generating Open-DomaIn Videos from nAtural Descriptions](https://arxiv.org/abs/2104.14806) | arXiv 2021 | Models text-conditioned video as autoregressive generation of discrete visual tokens. | — |
| [VideoGPT: Video Generation using VQ-VAE and Transformers](https://arxiv.org/abs/2104.10157) | arXiv 2021 | Extends local and strided attention over a grid of discrete video latents. | [VideoGPT](https://github.com/wilson1yan/VideoGPT) |

<!-- END PAPERS: application-streaming -->

</details>

<details>
<summary>Video editing, restoration, and related systems</summary>

<!-- BEGIN PAPERS: application-video-editing -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [QASK-Edit: Adaptive Sparse Attention Across Queries and Key Sources for Efficient Video Editing](https://arxiv.org/abs/2611.20704) | arXiv 2026 | Adapts video editing sparsity by query and key source. | — |
| [ReCaVSR: One-Step Streaming Diffusion Video Super-Resolution with Recycled Latents and Learned Cache Routing](https://arxiv.org/abs/2609.37831) | arXiv 2026 | Recycles latents and learns cache routing for streaming video super-resolution. | [ReCaVSR](https://github.com/kopperx/ReCaVSR) |
| [Vidu S2: Real-Time Interactive, Editable, and Spatial Video Generation](https://arxiv.org/abs/2609.11638) | arXiv 2026 | Supports interactive video synthesis with spatial control and editing. | — |
| [Chorus II: Cross-Request Sparsity Reuse for Efficient Image-to-Video Generation](https://arxiv.org/abs/2606.25040) | arXiv 2026 | Retrieves masks from earlier requests with similar image and text conditions. | — |
| [Sol Video Inference Engine: Agent-Native Full-Stack Acceleration Framework for Efficient Video Generation](https://arxiv.org/abs/2606.23743) | arXiv 2026 | Coordinates acceleration choices across the video inference stack. | — |
| [SimInsert: Seamless Video Object Insertion via Regional Sparse Attention Fusion](https://arxiv.org/abs/2605.23245) | ICME 2026 | Fuses attention within selected regions for video object insertion. | — |
| [LIVEditor-14B: Lightning Unified Video Editing via In-Context Sparse Attention](https://arxiv.org/abs/2605.04569) | ICML 2026 | Packs selected context and routes queries with large estimated approximation error to exact attention. | [LIVEditor-14B](https://github.com/xie-lab-ml/Lightning-Unified-Video-Editor-via-In-Context-Sparse-Attention) |
| [DSA: Efficient Inference For Video Generation Models via Distributed Sparse Attention](https://proceedings.iclr.cc/paper_files/paper/2026/file/c3728248f3c627d1f16ca5726cdf83f5-Paper-Conference.pdf) | ICLR 2026 | Votes on patterns using local sequence slices and exchanges only neighboring KV data and shared sinks. | — |
| [VecAttention: Vector-wise Sparse Attention for Accelerating Long Context Inference](https://arxiv.org/abs/2603.29494) | CVPR 2026 | Scores keys individually against pooled queries and tests each score against the running maximum. | [VecAttention](https://github.com/anminliu/VecAttention) |
| [SkyReels-V4: Multi-modal Video-Audio Generation, Inpainting and Editing model](https://arxiv.org/abs/2602.21818) | arXiv 2026 | Combines multimodal instructions and in-context video generation for editing and inpainting. | — |
| [PSA: Pyramid Sparse Attention for Efficient Video Understanding and Generation](https://arxiv.org/abs/2512.04025) | arXiv 2025 | Uses sampled maxima to allocate higher-resolution KV representations to important regions. | [Pyramid-Sparse-Attention](https://github.com/ziplab/Pyramid-Sparse-Attention) |
| [db-SP: Accelerating Sparse Attention for Visual Generative Models with Dual-Balanced Sequence Parallelism](https://arxiv.org/abs/2511.23113) | arXiv 2025 | Balances both head and block workloads across sequence-parallel devices. | [db-SP](https://github.com/thu-nics/db-SP) |
| [FlashVSR: Towards Real-Time Diffusion-Based Streaming Video Super-Resolution](https://openaccess.thecvf.com/content/CVPR2026/html/Zhuang_FlashVSR_Towards_Real-time_Diffusion-Based_Streaming_Video_Super_Resolution_CVPR_2026_paper.html) | CVPR 2026 | Applies one-step streaming diffusion to video super-resolution. | [FlashVSR](https://github.com/OpenImagingLab/FlashVSR) |
| [FlashOmni: A Unified Sparse Attention Engine for Diffusion Transformers](https://arxiv.org/abs/2509.25401) | arXiv 2025 | Encodes block skipping and feature caching as symbols decoded by a shared attention kernel. | — |
| [DiTVR: Zero-Shot Diffusion Transformer for Video Restoration](https://arxiv.org/abs/2508.07811) | arXiv 2025 | Combines trajectory-aware attention with a flow-consistent sampler for video restoration. | — |
| [DSV: Exploiting Dynamic Sparsity to Accelerate Large-Scale Video DiT Training](https://arxiv.org/abs/2502.07590) | arXiv 2025 | Fuses projected scoring with incremental top-k and shares the center query's keys across a cube. | — |
| [NÜWA: Visual Synthesis Pre-training for Neural visUal World creAtion](https://arxiv.org/abs/2111.12417) | ECCV 2022 | Uses joint three-dimensional neighborhoods to connect nearby positions across space and time. | [Project only](https://github.com/microsoft/NUWA) |

<!-- END PAPERS: application-video-editing -->

</details>

<details>
<summary>World models and interactive visual generation</summary>

<!-- BEGIN PAPERS: application-world-models -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [DreamFAR: Real-Time and Long-Horizon Interaction with Diverse Objects](https://arxiv.org/abs/2611.22001) | arXiv 2026 | Models sustained interactions with diverse objects in real time. | — |
| [Velox: Spatial Memory Makes World Models Efficient](https://arxiv.org/abs/2610.22311) | arXiv 2026 | Maintains spatial memory for efficient world model generation. | — |
| [MosaiChunk: Compositing Spatio-Temporal Memory for Autoregressive Video Generation](https://arxiv.org/abs/2610.02153) | arXiv 2026 | Composes past spatial and temporal information into memory chunks. | — |
| [DeCoPrune: Efficient KV-Cache Pruning for Autoregressive Video Diffusion via Denoising Consistency](https://arxiv.org/abs/2609.39096) | arXiv 2026 | Prunes the video KV cache using consistency across denoising steps. | [CMBench](https://github.com/DeCoPrune/CMBench) |
| [WorldAttention: An Efficient Attention Architecture for Interactive Video World Models](https://arxiv.org/abs/2609.34606) | arXiv 2026 | Combines global linear attention with head-specific sparse attention and retrieves semantically indexed KV pages. | [WorldAttention](https://github.com/alibaba-damo-academy/WorldAttention) |
| [ReWorld: An Interactive World Model with Long-Horizon Memory](https://arxiv.org/abs/2608.23565) | arXiv 2026 | Retrieves landmarks near the current camera pose from host memory into a bounded GPU working set. | — |
| [Partition the Support, Reconstruct the Residual: Training-Free Sparse Attention for Video Generation and World Models](https://arxiv.org/abs/2608.18484) | arXiv 2026 | Uses sampled queries to group keys and fits a low-rank residual from a small set of exact attention outputs. | [Project only](https://github.com/PardisTaghavi/SparsePR) |
| [MotionCraft: Latent World Modeling with Sparse Attention for Visual Upscaling](https://arxiv.org/abs/2608.08553) | arXiv 2026 | Uses soft top-k during training to propagate gradients through selection based on pooled scores. | — |
| [Wonder: Video World Model Done Better](https://arxiv.org/abs/2607.26037) | arXiv 2026 | Keeps the first and most recent chunks and retrieves top-k historical chunks by pooled query–key similarity. | — |
| [Light Interaction: Training-Free Inference Acceleration for Interactive Video World Models](https://arxiv.org/abs/2605.31158) | arXiv 2026 | Preserves text context and fuses block layout conversion with pooling for interactive video. | — |
| [Gamma-World: Generative Multi-Agent World Modeling Beyond Two Players](https://arxiv.org/abs/2605.28816) | arXiv 2026 | Encodes agent identities to support world simulation with more than two players. | — |
| [X-Foresight: A Joint Vision-Action Causal Forecasting Network via Predictive World Modeling](https://arxiv.org/abs/2605.24892) | arXiv 2026 | Learns a predictive world model alongside visual action forecasting. | — |
| [WorldKV: Efficient World Memory with World Retrieval and Compression](https://arxiv.org/abs/2605.22718) | arXiv 2026 | Matches camera motion and actions to retrieve historical KV chunks in a world model. | [WorldKV](https://github.com/cvlab-kaist/WorldKV) |
| [Geometry-Aware Rotary Position Embedding for Consistent Video World Model](https://arxiv.org/abs/2602.07854) | arXiv 2026 | Uses camera-ray geometry to retrieve past views while preserving complete within-frame attention. | — |
| [Fast Autoregressive Video Diffusion and World Models with Temporal Cache Compression and Sparse Attention](https://arxiv.org/abs/2602.01801) | ICML 2026 | Uses random projections and low-bit bucket matching to retrieve relevant autoregressive history. | — |
| [GigaWorld-0: World Models as Data Engine to Empower Embodied AI](https://arxiv.org/abs/2511.19861) | arXiv 2025 | Uses generative world models to produce embodied training data. | — |

<!-- END PAPERS: application-world-models -->

</details>

<details>
<summary>3D and 4D generation</summary>

<!-- BEGIN PAPERS: application-3d-4d -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [Zebra3D: Efficient Hybrid Foundation Models For Scalable 3D Reconstruction](https://arxiv.org/abs/2610.12727) | arXiv 2026 | Combines complementary modeling approaches for scalable 3D reconstruction. | — |
| [MC-Sparse: Deconstructing and Closing the Dense-Sparse Attention Gap in Diffusion Transformers](https://arxiv.org/abs/2610.06801) | arXiv 2026 | Studies the gap between dense and sparse attention in diffusion transformers. | — |
| [UltraTex: Unleashing 2K Multi-View Diffusion for 3D Texturing](https://arxiv.org/abs/2609.23169) | arXiv 2026 | Drops background tokens and sparsifies attention for high-resolution multi-view texturing. | — |
| [Think Locally, Refine Globally for Memory-Efficient 3D Reconstruction](https://arxiv.org/abs/2609.21437) | arXiv 2026 | Inserts cross-window attention in selected layers of a local 3D reconstruction model. | — |
| [Helix4D: Complex 4D Mesh Generation](https://arxiv.org/abs/2605.26109) | arXiv 2026 | Combines a local temporal window with a first-frame reference for consistent 4D meshes. | — |
| [Full-4D: Generating Full-Scope 4D Scenes from a Single-View Video](https://arxiv.org/abs/2605.25500) | arXiv 2026 | Fuses time and viewpoint attention to infer a dynamic scene from one video. | — |
| [Z-Order Transformer for Feed-Forward Gaussian Splatting](https://arxiv.org/abs/2605.13465) | CVPR 2026 | Orders spatial tokens along a Z-curve for feed-forward Gaussian splatting. | — |
| [Sculpt4D: Generating 4D Shapes via Sparse-Attention Diffusion Transformers](https://arxiv.org/abs/2604.21592) | arXiv 2026 | Increases the stride between retained blocks with temporal separation during 4D generation. | — |
| [AnyRecon: Arbitrary-View 3D Reconstruction with Video Diffusion Model](https://arxiv.org/abs/2604.19747) | arXiv 2026 | Couples arbitrary-view generation with 3D reconstruction. | — |
| [LSRM: High-Fidelity Object-Centric Reconstruction via Scaled Context Windows](https://arxiv.org/abs/2604.05182) | arXiv 2026 | Studies how larger transformer contexts affect object-centric 3D reconstruction. | — |
| [Direct3D-S2: Gigascale 3D Generation Made Easy with Spatial Sparse Attention](https://arxiv.org/abs/2505.17412) | NeurIPS 2025 | Learns sparse 3D convolutional descriptors to score spatial blocks in a sparse volume. | [Direct3D-S2](https://github.com/DreamTechAI/Direct3D-S2) |
| [Articulate That Object Part (ATOP): 3D Part Articulation via Text and Motion Personalization](https://arxiv.org/abs/2502.07278) | ACM TOG 2026 | Controls how individual 3D object parts move through text and motion personalization. | — |

<!-- END PAPERS: application-3d-4d -->

</details>

<details>
<summary>Portrait and audio-visual generation</summary>

<!-- BEGIN PAPERS: application-audio-visual -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [Vidu S2: Real-Time Interactive, Editable, and Spatial Video Generation](https://arxiv.org/abs/2609.11638) | arXiv 2026 | Supports interactive video synthesis with spatial control and editing. | — |
| [Long-Horizon Audio-Visual Generation for Persistent Stories and Interactive Worlds](https://arxiv.org/abs/2608.23383) | arXiv 2026 | Keeps a persistent prefix and recent chunks in the causal audio-video model. | — |
| [Efficient Audio-Visual Generation via Synchrony-Aware Cross-Modal Sparse Attention](https://arxiv.org/abs/2608.15522) | arXiv 2026 | Preserves audio-video timing when sparsifying cross-modal interactions. | — |
| [Vorch-Streamer: Extending Human Audio-Visual Generation to Real-Time Long-Form Streaming](https://arxiv.org/abs/2608.05663) | arXiv 2026 | Adapts bidirectional human video generation to long audio-visual streams. | — |
| [Avatar V: Scaling Video-Reference Avatar Video Generation](https://arxiv.org/abs/2606.13872) | arXiv 2026 | Lets generated tokens read reference video while keeping the reference computation independent. | — |
| [Hallo-Live: Real-Time Streaming Joint Audio-Video Avatar Generation with Asynchronous Dual-Stream and Human-Centric Preference Distillation](https://arxiv.org/abs/2604.23632) | arXiv 2026 | Uses asymmetric audio windows to expose past, synchronous and provisional future speech. | — |
| [SkyReels-V4: Multi-modal Video-Audio Generation, Inpainting and Editing model](https://arxiv.org/abs/2602.21818) | arXiv 2026 | Combines multimodal instructions and in-context video generation for editing and inpainting. | — |
| [Input-Aware Sparse Attention for Real-Time Co-Speech Video Generation](https://arxiv.org/abs/2510.02617) | arXiv 2025 | Uses pose keypoints to direct attention to body regions that matter for co-speech motion. | — |
| [TalkingMachines: Real-Time Audio-Driven FaceTime-Style Video via Autoregressive Diffusion Models](https://arxiv.org/abs/2506.03099) | arXiv 2025 | Preserves the initial, previous and current chunks to stabilize a streaming talking avatar. | — |
| [MM-Diffusion: Learning Multi-Modal Diffusion Models for Joint Audio and Video Generation](https://arxiv.org/abs/2212.09478) | CVPR 2023 | Shifts local cross-modal windows to connect audio and video at different time offsets. | [MM-Diffusion](https://github.com/researchmm/MM-Diffusion) |

<!-- END PAPERS: application-audio-visual -->

</details>

## Additional references

These papers extend the reading list with further visual methods and work on sparse attention for language models, operators, distributed execution, and accelerators.

<details>
<summary>Training-free algorithms</summary>

<!-- BEGIN PAPERS: related-training-free -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [Efficient Audio-Visual Generation via Synchrony-Aware Cross-Modal Sparse Attention](https://arxiv.org/abs/2608.15522) | arXiv 2026 | Preserves audio-video timing when sparsifying cross-modal interactions. | — |
| [SimInsert: Seamless Video Object Insertion via Regional Sparse Attention Fusion](https://arxiv.org/abs/2605.23245) | ICME 2026 | Fuses attention within selected regions for video object insertion. | — |
| [PulseCol: Periodically Refreshed Column-Sparse Attention for Accelerating Diffusion Language Models](https://arxiv.org/abs/2605.20813) | arXiv 2026 | Refreshes selected attention columns periodically during text denoising. | — |
| [LoSA: Locality Aware Sparse Attention for Block-Wise Diffusion Language Models](https://arxiv.org/abs/2604.12056) | arXiv 2026 | Uses locality between denoising steps in blockwise diffusion language models. | — |
| [RESA: Bringing Back What Sparse Attention Ignores with Residual Estimation](https://proceedings.iclr.cc/paper_files/paper/2026/file/89bd6217280d1417370c89ee493ba3c7-Paper-Conference.pdf) | ICLR 2026 | Estimates a residual to recover contributions missing from sparse attention. | — |
| [SparseD: Sparse Attention for Diffusion Language Models](https://arxiv.org/abs/2509.24014) | ICLR 2026 | Adapts sparse attention to the denoising process in diffusion language models. | [SparseD](https://github.com/INV-WZQ/SparseD) |
| [DiTVR: Zero-Shot Diffusion Transformer for Video Restoration](https://arxiv.org/abs/2508.07811) | arXiv 2025 | Combines trajectory-aware attention with a flow-consistent sampler for video restoration. | — |
| [Delta Attention: Fast and Accurate Sparse Attention Inference by Delta Correction](https://arxiv.org/abs/2505.11254) | arXiv 2025 | Corrects differences introduced by sparse attention during inference. | — |
| [FlexPrefill: A Context-Aware Sparse Attention Mechanism for Efficient Long-Sequence Inference](https://arxiv.org/abs/2502.20766) | ICLR 2025 | Adapts sparse prefill patterns and computation budgets to the input context. | — |
| [Twilight: Adaptive Attention Sparsity with Hierarchical Top-p Pruning](https://arxiv.org/abs/2502.02770) | NeurIPS 2025 | Prunes attention hierarchically under an adaptive cumulative probability budget. | — |
| [Post-Training Sparse Attention with Double Sparsity](https://arxiv.org/abs/2408.07092) | arXiv 2024 | Uses a subset of feature channels to identify important tokens after training. | [DoubleSparse](https://github.com/andy-yang-1/DoubleSparse) |
| [MInference 1.0: Accelerating Pre-filling for Long-Context LLMs via Dynamic Sparse Attention](https://arxiv.org/abs/2407.02490) | NeurIPS 2024 | Chooses among sparse patterns to accelerate long-context prompt processing. | [MInference](https://github.com/microsoft/MInference) |
| [SampleAttention: Near-Lossless Acceleration of Long Context LLM Inference with Adaptive Structured Sparse Attention](https://arxiv.org/abs/2406.15486) | arXiv 2024 | Samples attention to locate important columns and preserves local context. | — |
| [Quest: Query-Aware Sparsity for Efficient Long-Context LLM Inference](https://arxiv.org/abs/2406.10774) | ICML 2024 | Uses query-dependent page scores to retrieve relevant KV cache entries. | [Quest](https://github.com/mit-han-lab/Quest) |

<!-- END PAPERS: related-training-free -->

</details>

<details>
<summary>Trainable and native algorithms</summary>

<!-- BEGIN PAPERS: related-trainable -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [Gamma-World: Generative Multi-Agent World Modeling Beyond Two Players](https://arxiv.org/abs/2605.28816) | arXiv 2026 | Encodes agent identities to support world simulation with more than two players. | — |
| [Full-4D: Generating Full-Scope 4D Scenes from a Single-View Video](https://arxiv.org/abs/2605.25500) | arXiv 2026 | Fuses time and viewpoint attention to infer a dynamic scene from one video. | — |
| [X-Foresight: A Joint Vision-Action Causal Forecasting Network via Predictive World Modeling](https://arxiv.org/abs/2605.24892) | arXiv 2026 | Learns a predictive world model alongside visual action forecasting. | — |
| [Z-Order Transformer for Feed-Forward Gaussian Splatting](https://arxiv.org/abs/2605.13465) | CVPR 2026 | Orders spatial tokens along a Z-curve for feed-forward Gaussian splatting. | — |
| [AnyRecon: Arbitrary-View 3D Reconstruction with Video Diffusion Model](https://arxiv.org/abs/2604.19747) | arXiv 2026 | Couples arbitrary-view generation with 3D reconstruction. | — |
| [MonarchRT: Efficient Attention for Real-Time Video Generation](https://arxiv.org/abs/2602.12271) | arXiv 2026 | Pairs structured attention with tuned Triton kernels for real-time generation. | — |
| [VMonarch: Efficient Video Diffusion Transformers with Structured Attention](https://arxiv.org/abs/2601.22275) | arXiv 2026 | Factorizes spatiotemporal attention to capture both within-frame and cross-frame dependencies. | [VMonarch](https://github.com/EricLina/VMonarch) |
| [SA-DiffuSeq: Addressing Computational and Scalability Challenges in Long-Document Generation with Sparse Attention](https://arxiv.org/abs/2512.20724) | arXiv 2025 | Couples sparse attention with a soft absorbing state for text diffusion. | — |
| [MoE-DiffuSeq: Enhancing Long-Document Diffusion Models with Sparse Attention and Mixture of Experts](https://arxiv.org/abs/2512.20604) | arXiv 2025 | Combines sparse attention and expert routing for long-document diffusion. | — |
| [GigaWorld-0: World Models as Data Engine to Empower Embodied AI](https://arxiv.org/abs/2511.19861) | arXiv 2025 | Uses generative world models to produce embodied training data. | — |
| [Optimizing Mixture of Block Attention](https://arxiv.org/abs/2511.11571) | arXiv 2025 | Studies block size and key preprocessing for mixture-of-block attention. | [flash-moba](https://github.com/mit-han-lab/flash-moba) |
| [Hilbert-Guided Sparse Local Attention](https://arxiv.org/abs/2511.05832) | ICLR 2026 | Orders tokens along a Hilbert curve to form local attention groups. | — |
| [HoloCine: Holistic Generation of Cinematic Multi-Shot Long Video Narratives](https://arxiv.org/abs/2510.20822) | CVPR 2026 | Coordinates multiple shots within a shared long-form video narrative. | — |
| [BSA: Ball Sparse Attention for Large-scale Geometries](https://arxiv.org/abs/2506.12541) | ICML LCFM Workshop 2025 | Adapts block selection to unordered 3D point sets using spatial neighborhoods. | [bsa](https://github.com/britacatalin/bsa) |
| [VORTA: Efficient Video Diffusion via Routing Sparse Attention](https://arxiv.org/abs/2505.18809) | NeurIPS 2025 | Routes attention to selected regions in video diffusion transformers. | [VORTA](https://github.com/wenhao728/VORTA) |
| [Mixture of Sparse Attention: Content-Based Learnable Sparse Attention via Expert-Choice Routing](https://arxiv.org/abs/2505.00315) | arXiv 2025 | Lets individual attention heads select tokens through expert-choice routing. | — |
| [MoBA: Mixture of Block Attention for Long-Context LLMs](https://arxiv.org/abs/2502.13189) | arXiv 2025 | Routes queries to a subset of key-value blocks in long-context transformers. | [MoBA](https://github.com/MoonshotAI/MoBA) |
| [Native Sparse Attention: Hardware-Aligned and Natively Trainable Sparse Attention](https://arxiv.org/abs/2502.11089) | arXiv 2025 | Trains compression, selective retrieval and local attention branches together. | — |
| [Articulate That Object Part (ATOP): 3D Part Articulation via Text and Motion Personalization](https://arxiv.org/abs/2502.07278) | ACM TOG 2026 | Controls how individual 3D object parts move through text and motion personalization. | — |
| [SeerAttention: Learning Intrinsic Sparse Attention in Your LLMs](https://arxiv.org/abs/2410.13276) | arXiv 2024 | Learns a gate to predict which blocks matter for long-context attention. | [SeerAttention](https://github.com/microsoft/SeerAttention) |
| [Sparser is Faster and Less is More: Efficient Sparse Attention for Long-Range Transformers](https://arxiv.org/abs/2406.16747) | arXiv 2024 | Trains a scoring network with differentiable top-k to limit the KV budget. | — |
| [LongNet: Scaling Transformers to 1,000,000,000 Tokens](https://arxiv.org/abs/2307.02486) | arXiv 2023 | Increases the dilation of attention as the context expands. | — |
| [SwinBERT: End-to-End Transformers with Sparse Attention for Video Captioning](https://arxiv.org/abs/2111.13196) | CVPR 2022 | Learns sparse attention over video tokens for end-to-end captioning. | [SwinBERT](https://github.com/microsoft/SwinBERT) |
| [Combiner: Full Attention Transformer with Sparse Computation Cost](https://arxiv.org/abs/2107.05768) | NeurIPS 2021 | Summarizes distant groups while keeping local token interactions explicit. | — |
| [Big Bird: Transformers for Longer Sequences](https://arxiv.org/abs/2007.14062) | NeurIPS 2020 | Connects local windows with random edges and global tokens. | [bigbird](https://github.com/google-research/bigbird) |
| [ETC: Encoding Long and Structured Inputs in Transformers](https://arxiv.org/abs/2004.08483) | EMNLP 2020 | Routes long-input interactions through global tokens alongside local neighborhoods. | — |
| [Longformer: The Long-Document Transformer](https://arxiv.org/abs/2004.05150) | arXiv 2020 | Combines sliding windows with a small set of globally accessible tokens. | [longformer](https://github.com/allenai/longformer) |
| [Blockwise Self-Attention for Long Document Understanding](https://arxiv.org/abs/1911.02972) | Findings of EMNLP 2020 | Processes long documents in blocks to reduce the cost of self-attention. | — |
| [Adaptive Attention Span in Transformers](https://arxiv.org/abs/1905.07799) | arXiv 2019 | Learns how far each attention head needs to look back. | [adaptive-span](https://github.com/facebookresearch/adaptive-span) |

<!-- END PAPERS: related-trainable -->

</details>

<details>
<summary>Systems and hardware</summary>

<!-- BEGIN PAPERS: related-systems -->

| Paper | Venue | Key idea | Code or project |
| --- | --- | --- | --- |
| [dit.xpu: Taming DiT Sparse Inference on Mobile SoCs](https://arxiv.org/abs/2611.19261) | arXiv 2026 | Schedules sparse diffusion inference across mobile processors. | [dit.xpu](https://github.com/IF-LAB-PKU/dit.xpu) |
| [Token2Tile: Token-Wise Sparse Attention with Tile Execution through a Low-Rank Space for Video DiTs](https://arxiv.org/abs/2611.17930) | arXiv 2026 | Maps token-level selection through a low-rank space to tile execution. | — |
| [OneReel: Efficient Multi-Scene Video Generation with Scene-Structured Attention](https://arxiv.org/abs/2611.10594) | arXiv 2026 | Structures attention around scene boundaries in multi-scene generation. | — |
| [KPage: Cross-Block Page Compaction for Hardware-Efficient Sparse Attention](https://arxiv.org/abs/2610.28096) | arXiv 2026 | Compacts pages across block boundaries to improve sparse hardware utilization. | — |
| [WaveAlign: Cache-Aware Query-Row Scheduling for Sparse Attention in Long-Video Generation](https://arxiv.org/abs/2609.34814) | arXiv 2026 | Reorders query rows to improve cache reuse in sparse video attention. | — |
| [WorldAttention: An Efficient Attention Architecture for Interactive Video World Models](https://arxiv.org/abs/2609.34606) | arXiv 2026 | Combines global linear attention with head-specific sparse attention and retrieves semantically indexed KV pages. | [WorldAttention](https://github.com/alibaba-damo-academy/WorldAttention) |
| [Carnator: Fast Text-to-Video Generation with Generation-Native Compatibility-Guided Cross-Request Reuse](https://arxiv.org/abs/2609.32420) | arXiv 2026 | Evaluates whether past computations can be reused for a new generation request. | — |
| [SparSP: Exploiting Communication Sparsity for Sequence-Parallel Video DiTs](https://arxiv.org/abs/2609.32197) | arXiv 2026 | Routes only required communication between sequence-parallel video workers. | — |
| [Decoupling Logical Masks from GPU Execution for Dynamic Block-Sparse Attention](https://arxiv.org/abs/2609.25869) | arXiv 2026 | Separates block selection from scheduling sparse work on the GPU. | — |
| [FlashPrefill V2: Block-Sparse Prefill Attention for Long-Context LLM Serving](https://arxiv.org/abs/2608.19758) | arXiv 2026 | Adapts block-sparse prompt processing to long-context serving workloads. | — |
| [Heterogeneous LLM Serving with General-Purpose Processing-Near-Memory for Retrieval-Based Sparse Attention](https://arxiv.org/abs/2608.03555) | arXiv 2026 | Moves retrieval work closer to memory in a heterogeneous inference system. | — |
| [CoSA: Accelerating Long-Context Inference via Proxy-Kernel Co-Designed Sparse Attention](https://arxiv.org/abs/2607.25291) | arXiv 2026 | Designs proxy scoring and the sparse execution kernel together. | [AngelSlim](https://github.com/Tencent/AngelSlim) |
| [RIS-Kernel: A Model-Agnostic Architecture for Long-Context LLM Inference via Sparse Attention](https://arxiv.org/abs/2607.21927) | arXiv 2026 | Studies model-independent sparse sampling for long-context inference. | — |
| [DSTAR: Accelerating Diffusion Transformers via Spatial and Temporal Redundancy Reduction](https://arxiv.org/abs/2607.15846) | MICRO 2026 | Exploits redundancy across both spatial positions and diffusion steps. | — |
| [LiteTopK: Exploiting the Curse of Dimensionality for a Fused Indexer-TopK Kernel in Long-Context Sparse Attention](https://arxiv.org/abs/2607.11976) | arXiv 2026 | Fuses candidate indexing and top-k selection for sparse long-context attention. | — |
| [Sol Video Inference Engine: Agent-Native Full-Stack Acceleration Framework for Efficient Video Generation](https://arxiv.org/abs/2606.23743) | arXiv 2026 | Coordinates acceleration choices across the video inference stack. | — |
| [Vortex: Efficient and Programmable Sparse Attention Serving for AI Agents](https://arxiv.org/abs/2606.06453) | arXiv 2026 | Exposes a page-based abstraction for programmable sparse attention serving. | — |
| [DiSC: Resolution-Scalable Acceleration of Diffusion Models by Exploiting Sparsity and Cached Token Reuse with Hash-based Distribution](https://arxiv.org/abs/2605.25798) | arXiv 2026 | Uses temporal similarity to reuse sparsity patterns and maps mixed dense and sparse work to memory banks. | — |
| [Salca: A Sparsity-Aware Hardware Accelerator for Efficient Long-Context Attention Decoding](https://arxiv.org/abs/2604.24820) | arXiv 2026 | Maps sparse long-context decoding to dedicated attention hardware. | — |
| [Dynamic Sparse Attention: Access Patterns and Architecture](https://arxiv.org/abs/2603.13430) | arXiv 2026 | Measures how dynamic selection changes KV access patterns across layers. | — |
| [IndexCache: Accelerating Sparse Attention via Cross-Layer Index Reuse](https://arxiv.org/abs/2603.12201) | arXiv 2026 | Reuses sparse routing indices across layers to skip repeated selection. | — |
| [FAST-Prefill: FPGA Accelerated Sparse Attention for Long Context LLM Prefill](https://arxiv.org/abs/2602.20515) | arXiv 2026 | Accelerates sparse prompt processing with an FPGA matrix unit. | — |
| [Designing Spatial Architectures for Sparse Attention: STAR Accelerator via Cross-Stage Tiling](https://arxiv.org/abs/2512.20198) | arXiv 2025 | Tiles work across stages to reduce the cost of predicting and executing sparse attention. | — |
| [PADE: A Predictor-Free Sparse Attention Accelerator via Unified Execution and Stage Fusion](https://arxiv.org/abs/2512.14322) | HPCA 2026 | Fuses attention stages in an accelerator that avoids a separate sparsity predictor. | — |
| [BLASST: Dynamic BLocked Attention Sparsity via Softmax Thresholding](https://arxiv.org/abs/2512.12087) | arXiv 2025 | Uses softmax thresholds to skip entire blocks dynamically. | — |
| [db-SP: Accelerating Sparse Attention for Visual Generative Models with Dual-Balanced Sequence Parallelism](https://arxiv.org/abs/2511.23113) | arXiv 2025 | Balances both head and block workloads across sequence-parallel devices. | [db-SP](https://github.com/thu-nics/db-SP) |
| [MTraining: Distributed Dynamic Sparse Attention for Efficient Ultra-Long Context Training](https://arxiv.org/abs/2510.18830) | arXiv 2025 | Distributes dynamic sparse attention for training on very long contexts. | [Project only](https://github.com/microsoft/MInference) |
| [NOSA: Native and Offloadable Sparse Attention](https://arxiv.org/abs/2510.13602) | EMNLP 2026 | Trains a sparse attention mechanism around an offloadable KV cache. | [NOSA](https://github.com/thunlp/NOSA) |
| [SparseServe: Unlocking Parallelism for Dynamic Sparse Attention in Long-Context LLM Serving](https://arxiv.org/abs/2509.24626) | arXiv 2025 | Uses hierarchical KV storage to increase serving parallelism under dynamic sparsity. | — |
| [FSA: An Alternative Efficient Implementation of Native Sparse Attention Kernel](https://arxiv.org/abs/2508.18224) | arXiv 2025 | Implements the native sparse attention operator with alternative GPU kernels. | [Flash-Sparse-Attention](https://github.com/Relaxed-System-Lab/Flash-Sparse-Attention) |
| [Fused3S: Fast Sparse Attention on Tensor Cores](https://arxiv.org/abs/2505.08098) | arXiv 2025 | Fuses sparse attention operations to use GPU tensor cores efficiently. | — |
| [Generalized Neighborhood Attention: Multi-dimensional Sparse Attention at the Speed of Light](https://arxiv.org/abs/2504.16922) | arXiv 2025 | Simulates tile costs to choose how many adjacent queries can share a neighborhood. | [NATTEN](https://github.com/SHI-Labs/NATTEN) |
| [Progressive Sparse Attention: Algorithm and System Co-design for Efficient Attention in LLM Serving](https://arxiv.org/abs/2503.00392) | arXiv 2025 | Progressively narrows attention candidates during language model serving. | — |
| [LServe: Efficient Long-sequence LLM Serving with Unified Sparse Attention](https://arxiv.org/abs/2502.14866) | MLSys 2025 | Combines quantization and sparse attention for long-context language model serving. | [omniserve](https://github.com/mit-han-lab/omniserve) |
| [SPLAT: A framework for optimised GPU code-generation for SParse reguLar ATtention](https://arxiv.org/abs/2407.16847) | ASPLOS 2025 | Generates optimized GPU code for structured sparse attention patterns. | — |
| [CPSAA: Accelerating Sparse Attention using Crossbar-based Processing-In-Memory Architecture](https://arxiv.org/abs/2210.06696) | arXiv 2022 | Moves sparse attention operations into memory to reduce data movement. | — |
| [Adaptable Butterfly Accelerator for Attention-based NNs via Hardware and Algorithm Co-design](https://arxiv.org/abs/2209.09570) | arXiv 2022 | Maps structured butterfly interactions to configurable attention hardware. | — |
| [Sparse Attention Acceleration with Synergistic In-Memory Pruning and On-Chip Recomputation](https://arxiv.org/abs/2209.00606) | MICRO 2022 | Combines in-memory candidate pruning with on-chip recomputation. | — |
| [A Length Adaptive Algorithm-Hardware Co-design of Transformer on FPGA Through Sparse Attention and Dynamic Pipelining](https://arxiv.org/abs/2208.03646) | DAC 2022 | Adapts sparse transformer execution to different sequence lengths on an FPGA. | — |
| [SALO: An Efficient Spatial Accelerator Enabling Hybrid Sparse Attention Mechanisms for Long Sequences](https://arxiv.org/abs/2206.14550) | DAC 2022 | Maps hybrid sparse attention to a spatial accelerator for long sequences. | — |
| [Accelerating Attention through Gradient-Based Learned Runtime Pruning](https://arxiv.org/abs/2204.03227) | ISCA 2022 | Trains a predictor with gradients to prune attention at runtime. | — |
| [DOTA: Detect and Omit Weak Attentions for Scalable Transformer Acceleration](https://researchportal.hkust.edu.hk/en/publications/dota-detect-and-omitweak-attentions-for-scalable-transformer-acce/) | ASPLOS 2022 | Detects weak attention interactions early to avoid computing them in full. | — |
| [Dynamic N:M Fine-grained Structured Sparse Attention Mechanism](https://arxiv.org/abs/2203.00091) | arXiv 2022 | Selects a fixed number of entries within each small group for structured sparsity. | — |
| [Transformer Acceleration with Dynamic Sparse Attention](https://arxiv.org/abs/2110.11299) | arXiv 2021 | Accelerates transformer inference by adapting attention sparsity to the input. | — |
| [Energon: Towards Efficient Acceleration of Transformers Using Dynamic Sparse Attention](https://arxiv.org/abs/2110.09310) | arXiv 2021 | Filters candidates at progressively higher precision before evaluating attention. | — |
| [Sanger: A Co-Design Framework for Enabling Sparse Attention using Reconfigurable Architecture](https://liqianglu-zju.github.io/files/conference/2021/MICRO_2021_Sanger.pdf) | MICRO 2021 | Maps predicted sparse attention to a reconfigurable accelerator. | — |
| [ELSA: Hardware-Software Co-design for Efficient, Lightweight Self-Attention Mechanism in Neural Networks](https://taejunham.github.io/data/elsa_isca21.pdf) | ISCA 2021 | Co-designs lightweight self-attention with dedicated accelerator hardware. | — |
| [A³: Accelerating Attention Mechanisms in Neural Networks with Approximation](https://arxiv.org/abs/2002.10941) | HPCA 2020 | Uses approximate candidate selection to reduce attention work in a hardware accelerator. | — |

<!-- END PAPERS: related-systems -->

</details>

<!-- BEGIN PAPERS: references -->

[paper:arxiv:1405.0312]: <https://arxiv.org/abs/1405.0312>
[paper:arxiv:1802.05751]: <https://arxiv.org/abs/1802.05751>
[paper:arxiv:1904.10509]: <https://arxiv.org/abs/1904.10509>
[paper:arxiv:1911.12287]: <https://arxiv.org/abs/1911.12287>
[paper:arxiv:2001.04451]: <https://arxiv.org/abs/2001.04451>
[paper:arxiv:2003.05997]: <https://arxiv.org/abs/2003.05997>
[paper:arxiv:2004.05150]: <https://arxiv.org/abs/2004.05150>
[paper:arxiv:2007.14062]: <https://arxiv.org/abs/2007.14062>
[paper:arxiv:2012.07288]: <https://arxiv.org/abs/2012.07288>
[paper:arxiv:2103.14030]: <https://arxiv.org/abs/2103.14030>
[paper:arxiv:2104.10157]: <https://arxiv.org/abs/2104.10157>
[paper:arxiv:2105.13290]: <https://arxiv.org/abs/2105.13290>
[paper:arxiv:2207.06124]: <https://arxiv.org/abs/2207.06124>
[paper:arxiv:2307.06350]: <https://proceedings.neurips.cc/paper_files/paper/2023/hash/f8ad010cdd9143dbb0e9308c093aff24-Abstract.html>
[paper:arxiv:2310.11440]: <https://arxiv.org/abs/2310.11440>
[paper:arxiv:2310.11513]: <https://arxiv.org/abs/2310.11513>
[paper:arxiv:2311.17982]: <https://arxiv.org/abs/2311.17982>
[paper:arxiv:2406.08552]: <https://arxiv.org/abs/2406.08552>
[paper:arxiv:2407.02490]: <https://arxiv.org/abs/2407.02490>
[paper:arxiv:2407.08608]: <https://arxiv.org/abs/2407.08608>
[paper:arxiv:2407.14505]: <https://arxiv.org/abs/2407.14505>
[paper:arxiv:2409.04005]: <https://arxiv.org/abs/2409.04005>
[paper:arxiv:2411.13503]: <https://arxiv.org/abs/2411.13503>
[paper:arxiv:2411.17178]: <https://arxiv.org/abs/2411.17178>
[paper:arxiv:2412.03603]: <https://arxiv.org/abs/2412.03603>
[paper:arxiv:2412.05496]: <https://arxiv.org/abs/2412.05496>
[paper:arxiv:2412.09828]: <https://arxiv.org/abs/2412.09828>
[paper:arxiv:2412.16112]: <https://arxiv.org/abs/2412.16112>
[paper:arxiv:2412.20404]: <https://arxiv.org/abs/2412.20404>
[paper:arxiv:2502.01776]: <https://arxiv.org/abs/2502.01776>
[paper:arxiv:2502.04507]: <https://arxiv.org/abs/2502.04507>
[paper:arxiv:2502.07590]: <https://arxiv.org/abs/2502.07590>
[paper:arxiv:2502.18137]: <https://arxiv.org/abs/2502.18137>
[paper:arxiv:2502.21079]: <https://arxiv.org/abs/2502.21079>
[paper:arxiv:2503.13684]: <https://doi.org/10.1109/ICCV51701.2025.01548>
[paper:arxiv:2503.20314]: <https://arxiv.org/abs/2503.20314>
[paper:arxiv:2504.16922]: <https://arxiv.org/abs/2504.16922>
[paper:arxiv:2505.13389]: <https://arxiv.org/abs/2505.13389>
[paper:arxiv:2505.14687]: <https://arxiv.org/abs/2505.14687>
[paper:arxiv:2505.14708]: <https://arxiv.org/abs/2505.14708>
[paper:arxiv:2505.16864]: <https://arxiv.org/abs/2505.16864>
[paper:arxiv:2505.18875]: <https://arxiv.org/abs/2505.18875>
[paper:arxiv:2505.21036]: <https://arxiv.org/abs/2505.21036>
[paper:arxiv:2505.22918]: <https://arxiv.org/abs/2505.22918>
[paper:arxiv:2506.03065]: <https://arxiv.org/abs/2506.03065>
[paper:arxiv:2506.04648]: <https://arxiv.org/abs/2506.04648>
[paper:arxiv:2506.16054]: <https://arxiv.org/abs/2506.16054>
[paper:arxiv:2506.18226]: <https://arxiv.org/abs/2506.18226>
[paper:arxiv:2506.19852]: <https://arxiv.org/abs/2506.19852>
[paper:arxiv:2506.23858]: <https://arxiv.org/abs/2506.23858>
[paper:arxiv:2508.21058]: <https://arxiv.org/abs/2508.21058>
[paper:arxiv:2509.01085]: <https://arxiv.org/abs/2509.01085>
[paper:arxiv:2509.16518]: <https://arxiv.org/abs/2509.16518>
[paper:arxiv:2509.20360]: <https://openreview.net/forum?id=blJXE07r7I>
[paper:arxiv:2509.23681]: <https://arxiv.org/abs/2509.23681>
[paper:arxiv:2509.24006]: <https://arxiv.org/abs/2509.24006>
[paper:arxiv:2509.25401]: <https://arxiv.org/abs/2509.25401>
[paper:arxiv:2509.26538]: <https://proceedings.mlr.press/v306/zheng26m.html>
[paper:arxiv:2510.02617]: <https://arxiv.org/abs/2510.02617>
[paper:arxiv:2510.18692]: <https://arxiv.org/abs/2510.18692>
[paper:arxiv:2511.11062]: <https://arxiv.org/abs/2511.11062>
[paper:arxiv:2511.19835]: <https://arxiv.org/abs/2511.19835>
[paper:arxiv:2512.04025]: <https://arxiv.org/abs/2512.04025>
[paper:arxiv:2512.05754]: <https://arxiv.org/abs/2512.05754>
[paper:arxiv:2512.16615]: <https://arxiv.org/abs/2512.16615>
[paper:arxiv:2512.24086]: <https://arxiv.org/abs/2512.24086>
[paper:arxiv:2601.11641]: <https://arxiv.org/abs/2601.11641>
[paper:arxiv:2602.01077]: <https://arxiv.org/abs/2602.01077>
[paper:arxiv:2602.01801]: <https://arxiv.org/abs/2602.01801>
[paper:arxiv:2602.04361]: <https://arxiv.org/abs/2602.04361>
[paper:arxiv:2602.04789]: <https://arxiv.org/abs/2602.04789>
[paper:arxiv:2602.07854]: <https://arxiv.org/abs/2602.07854>
[paper:arxiv:2602.13515]: <https://arxiv.org/abs/2602.13515>
[paper:arxiv:2603.05503]: <https://arxiv.org/abs/2603.05503>
[paper:arxiv:2603.08982]: <https://arxiv.org/abs/2603.08982>
[paper:arxiv:2603.18636]: <https://arxiv.org/abs/2603.18636>
[paper:arxiv:2603.29494]: <https://arxiv.org/abs/2603.29494>
[paper:arxiv:2604.05182]: <https://arxiv.org/abs/2604.05182>
[paper:arxiv:2604.12219]: <https://arxiv.org/abs/2604.12219>
[paper:arxiv:2604.18348]: <https://arxiv.org/abs/2604.18348>
[paper:arxiv:2604.20470]: <https://arxiv.org/abs/2604.20470>
[paper:arxiv:2604.21221]: <https://arxiv.org/abs/2604.21221>
[paper:arxiv:2605.04569]: <https://arxiv.org/abs/2605.04569>
[paper:arxiv:2605.14513]: <https://arxiv.org/abs/2605.14513>
[paper:arxiv:2605.18346]: <https://arxiv.org/abs/2605.18346>
[paper:arxiv:2605.22718]: <https://arxiv.org/abs/2605.22718>
[paper:arxiv:2605.23445]: <https://arxiv.org/abs/2605.23445>
[paper:arxiv:2605.25798]: <https://arxiv.org/abs/2605.25798>
[paper:arxiv:2605.30325]: <https://arxiv.org/abs/2605.30325>
[paper:arxiv:2605.31057]: <https://arxiv.org/abs/2605.31057>
[paper:arxiv:2605.31158]: <https://arxiv.org/abs/2605.31158>
[paper:arxiv:2606.16317]: <https://arxiv.org/abs/2606.16317>
[paper:arxiv:2606.23019]: <https://arxiv.org/abs/2606.23019>
[paper:arxiv:2606.25040]: <https://arxiv.org/abs/2606.25040>
[paper:arxiv:2607.03012]: <https://arxiv.org/abs/2607.03012>
[paper:arxiv:2607.16190]: <https://arxiv.org/abs/2607.16190>
[paper:arxiv:2607.20125]: <https://arxiv.org/abs/2607.20125>
[paper:arxiv:2607.24027]: <https://arxiv.org/abs/2607.24027>
[paper:arxiv:2607.26037]: <https://arxiv.org/abs/2607.26037>
[paper:arxiv:2608.02504]: <https://arxiv.org/abs/2608.02504>
[paper:arxiv:2608.03335]: <https://arxiv.org/abs/2608.03335>
[paper:arxiv:2608.10519]: <https://arxiv.org/abs/2608.10519>
[paper:arxiv:2608.12032]: <https://arxiv.org/abs/2608.12032>
[paper:arxiv:2608.12780]: <https://arxiv.org/abs/2608.12780>
[paper:arxiv:2608.18484]: <https://arxiv.org/abs/2608.18484>
[paper:arxiv:2608.23565]: <https://arxiv.org/abs/2608.23565>
[paper:arxiv:2608.26965]: <https://arxiv.org/abs/2608.26965>
[paper:arxiv:2609.23169]: <https://arxiv.org/abs/2609.23169>
[paper:arxiv:2609.34606]: <https://arxiv.org/abs/2609.34606>
[paper:arxiv:2610.21129]: <https://arxiv.org/abs/2610.21129>
[paper:arxiv:2610.22311]: <https://arxiv.org/abs/2610.22311>
[paper:arxiv:2610.22975]: <https://arxiv.org/abs/2610.22975>
[paper:arxiv:2610.26244]: <https://arxiv.org/abs/2610.26244>
[paper:arxiv:2610.29441]: <https://arxiv.org/abs/2610.29441>
[paper:arxiv:2611.05917]: <https://arxiv.org/abs/2611.05917>
[paper:arxiv:2611.10448]: <https://arxiv.org/abs/2611.10448>
[paper:arxiv:2611.20307]: <https://arxiv.org/abs/2611.20307>
[paper:venue:cvpr-2026-rapid]: <https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_RAPID_Reusing_Attention_Sparsity_with_Inter-step_Adaptation_for_Efficient_Video_CVPR_2026_paper.pdf>
[paper:venue:iclr-2026-dsa]: <https://proceedings.iclr.cc/paper_files/paper/2026/file/c3728248f3c627d1f16ca5726cdf83f5-Paper-Conference.pdf>

<!-- END PAPERS: references -->
