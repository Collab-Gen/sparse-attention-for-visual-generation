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

[Browse papers](#table-of-contents) by topic or see the [latest papers](https://collab-gen.github.io/sparse-attention-for-visual-generation/?sort=new) in the Explorer. The survey covers work through September 2026, and the collection includes later releases.

## Overview

A video model might need a neighboring patch or the same object ten frames earlier. Sparse attention chooses which connections to keep. The timeline traces the shift from local windows to methods that also account for how GPUs execute those connections.

![Nine milestones in sparse attention for visual generation, from Your Local GAN to HyperVAttention](assets/sparse-attention-timeline.png)

### The 4+1+3 framework

The **support** is the set of query–key pairs a method evaluates directly. The [survey section index](docs/framework.md#survey-reading-index) groups methods by the design choices below.

- **4 · Construct the support.** What information is available, how is it scored, what unit is selected, and which rule keeps it?
- **1 · Reuse or correct.** Can the model reuse earlier work or estimate what the skipped pairs would have contributed?
- **3 · Execute on hardware.** How does the system organize the pairs, schedule the work and move the data?

![Two masks each retain 16 pairs but touch four and fourteen GPU tiles respectively](assets/framework-4plus1plus3.png)

Both masks keep **16 pairs**. A kernel that processes every touched 2 × 2 tile in full evaluates **16 positions** for the aligned mask and **56** for the scattered one. For an end-to-end comparison, see [measured speedups](https://collab-gen.github.io/sparse-attention-for-visual-generation/?tab=benchmarks) on HunyuanVideo.

### 14 attention patterns

Each row is a query and each column is a key. [Try the patterns](https://collab-gen.github.io/sparse-attention-for-visual-generation/?tab=patterns) to see how changing a window or a block alters both the number of retained pairs and the number of tiles the GPU touches.

![Fourteen sparse attention masks, from local windows and axial links to cluster routing and hashing](assets/support-patterns.png)

## Table of contents

Each paper appears once under its primary topic. Papers are sorted by first release, newest first. Venue years refer to publication.

<!-- BEGIN PAPERS: topics -->

**[1. Sparse attention mechanisms](#1-sparse-attention-mechanisms)** · 110 papers<br>[Static support](#static-support)&nbsp;· [Dynamic support](#dynamic-support)

**[2. Visual generation applications](#2-visual-generation-applications)** · 82 papers<br>[Image generation](#image-generation)&nbsp;· [Video generation](#video-generation)&nbsp;· [World models](#world-models)&nbsp;· [3D and 4D](#3d-and-4d)&nbsp;· [Audio-visual generation](#audio-visual-generation)

**[3. Systems and acceleration](#3-systems-and-acceleration)** · 66 papers<br>[Systems and hardware](#systems-and-hardware)&nbsp;· [Training-free algorithms](#training-free-algorithms)&nbsp;· [Trainable and native algorithms](#trainable-and-native-algorithms)

**[4. Benchmarks and background](#4-benchmarks-and-background)** · 14 papers<br>[Evaluation benchmarks](#evaluation-benchmarks)&nbsp;· [Foundational work](#foundational-work)

**[Cite the survey](#cite-the-survey)**

<!-- END PAPERS: topics -->

<!-- BEGIN PAPERS: bibliography -->

## 1. Sparse attention mechanisms

Static methods use a preset pattern, which can vary by head, layer or step. Dynamic methods choose connections from the current input or generation history.

### Static support

[Structural patterns](#structural-patterns)&nbsp;· [Calibrated templates](#calibrated-templates)

#### Structural patterns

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

#### Calibrated templates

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

### Dynamic support

[Pooling and regional scoring](#pooling-and-regional-scoring)&nbsp;· [Sampling and statistical scoring](#sampling-and-statistical-scoring)&nbsp;· [Hashing, clustering and projection](#hashing-clustering-and-projection)&nbsp;· [Learned scoring](#learned-scoring)

#### Pooling and regional scoring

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

#### Sampling and statistical scoring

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

#### Hashing, clustering and projection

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

#### Learned scoring

- [Learning-to-Memorize: Dynamic Context Management for Long-Horizon Autoregressive Video Generation](https://arxiv.org/abs/2611.01858) · *NeurIPS 2026*
- [MosaiChunk: Compositing Spatio-Temporal Memory for Autoregressive Video Generation](https://arxiv.org/abs/2610.02153) · *arXiv 2026*
- [MoGA: Mixture-of-Groups Attention for End-to-End Long Video Generation](https://arxiv.org/abs/2510.18692) · *ICLR 2026*
- [Sparse Sinkhorn Attention](https://arxiv.org/abs/2002.11296) · *ICML 2020*

[↑ Contents](#table-of-contents)

## 2. Visual generation applications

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

[General video generation](#general-video-generation)&nbsp;· [Long video](#long-video)&nbsp;· [Streaming](#streaming)&nbsp;· [Video editing](#video-editing)

#### General video generation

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

#### Long video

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

#### Streaming

- [DeCoPrune: Efficient KV-Cache Pruning for Autoregressive Video Diffusion via Denoising Consistency](https://arxiv.org/abs/2609.39096) · *arXiv 2026* · [Code](https://github.com/DeCoPrune/CMBench)
- [UnStep: Training-Free Acceleration of Causal Video Diffusion with Fewer Steps Than Distillation](https://arxiv.org/abs/2609.32518) · *arXiv 2026*
- [SparSTAR: Sparse Attention for SpaceTime AutoRegressive Video Synthesis](https://arxiv.org/abs/2608.10519) · *arXiv 2026*
- [HeadCast: Casting Attention Heads for Efficient Autoregressive Video Generation](https://arxiv.org/abs/2607.20125) · *arXiv 2026* · [Code](https://github.com/sjlgaga/HeadCast)
- [Focused Forcing: Content-Aware Per-Frame KV Selection for Efficient Autoregressive Video Diffusion](https://arxiv.org/abs/2605.18346) · *arXiv 2026* · [Project](https://github.com/caipeiliang2004/Focused-Forcing)
- [Sparse Forcing: Native Trainable Sparse Attention for Real-time Autoregressive Diffusion Video Generation](https://arxiv.org/abs/2604.21221) · *arXiv 2026*
- [MonarchRT: Efficient Attention for Real-Time Video Generation](https://arxiv.org/abs/2602.12271) · *arXiv 2026*
- [Light Forcing: Accelerating Autoregressive Video Diffusion via Sparse Attention](https://arxiv.org/abs/2602.04789) · *ICML 2026* · [Code](https://github.com/chengtao-lv/LightForcing)

#### Video editing

- [QASK-Edit: Adaptive Sparse Attention Across Queries and Key Sources for Efficient Video Editing](https://arxiv.org/abs/2611.20704) · *arXiv 2026*
- [Chorus II: Cross-Request Sparsity Reuse for Efficient Image-to-Video Generation](https://arxiv.org/abs/2606.25040) · *arXiv 2026*
- [Sol Video Inference Engine: Agent-Native Full-Stack Acceleration Framework for Efficient Video Generation](https://arxiv.org/abs/2606.23743) · *arXiv 2026*
- [SimInsert: Seamless Video Object Insertion via Regional Sparse Attention Fusion](https://arxiv.org/abs/2605.23245) · *ICME 2026*
- [SkyReels-V4: Multi-modal Video-Audio Generation, Inpainting and Editing model](https://arxiv.org/abs/2602.21818) · *arXiv 2026*
- [db-SP: Accelerating Sparse Attention for Visual Generative Models with Dual-Balanced Sequence Parallelism](https://arxiv.org/abs/2511.23113) · *arXiv 2025* · [Code](https://github.com/thu-nics/db-SP)
- [FlashOmni: A Unified Sparse Attention Engine for Diffusion Transformers](https://arxiv.org/abs/2509.25401) · *arXiv 2025*
- [DiTVR: Zero-Shot Diffusion Transformer for Video Restoration](https://arxiv.org/abs/2508.07811) · *arXiv 2025*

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

[↑ Contents](#table-of-contents)

## 3. Systems and acceleration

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

[↑ Contents](#table-of-contents)

## 4. Benchmarks and background

### Evaluation benchmarks

- [EditVerse: Unifying Image and Video Editing and Generation with In-Context Learning](https://openreview.net/forum?id=blJXE07r7I) · *ICLR 2026*
- [FiVE-Bench: A Fine-grained Video Editing Benchmark for Evaluating Emerging Diffusion and Rectified Flow Models](https://doi.org/10.1109/ICCV51701.2025.01548) · *ICCV 2025*
- [VBench++: Comprehensive and Versatile Benchmark Suite for Video Generative Models](https://arxiv.org/abs/2411.13503) · *TPAMI 2026* · [Code](https://github.com/Vchitect/VBench)
- [T2V-CompBench: A Comprehensive Benchmark for Compositional Text-to-video Generation](https://arxiv.org/abs/2407.14505) · *CVPR 2025* · [Code](https://github.com/KaiyueSun98/T2V-CompBench)
- [VBench: Comprehensive Benchmark Suite for Video Generative Models](https://arxiv.org/abs/2311.17982) · *CVPR 2024* · [Code](https://github.com/Vchitect/VBench)
- [GenEval: An Object-Focused Framework for Evaluating Text-to-Image Alignment](https://arxiv.org/abs/2310.11513) · *NeurIPS 2023* · [Code](https://github.com/djghosh13/geneval)
- [EvalCrafter: Benchmarking and Evaluating Large Video Generation Models](https://arxiv.org/abs/2310.11440) · *CVPR 2024* · [Code](https://github.com/evalcrafter/EvalCrafter)
- [T2I-CompBench: A Comprehensive Benchmark for Open-world Compositional Text-to-image Generation](https://proceedings.neurips.cc/paper_files/paper/2023/hash/f8ad010cdd9143dbb0e9308c093aff24-Abstract.html) · *NeurIPS 2023*

### Foundational work

- [Wan: Open and Advanced Large-Scale Video Generative Models](https://arxiv.org/abs/2503.20314) · *arXiv 2025* · [Code](https://github.com/Wan-Video/Wan2.1)
- **FlexAttention** · [Flex Attention: A Programming Model for Generating Optimized Attention Kernels](https://arxiv.org/abs/2412.05496) · *arXiv 2024*
- [HunyuanVideo: A Systematic Framework for Large Video Generative Models](https://arxiv.org/abs/2412.03603) · *arXiv 2024* · [Code](https://github.com/Tencent-Hunyuan/HunyuanVideo)
- [FlashAttention-3: Fast and Accurate Attention with Asynchrony and Low-Precision](https://arxiv.org/abs/2407.08608) · *NeurIPS 2024* · [Code](https://github.com/Dao-AILab/flash-attention)
- [Swin Transformer: Hierarchical Vision Transformer Using Shifted Windows](https://arxiv.org/abs/2103.14030) · *ICCV 2021* · [Code](https://github.com/microsoft/Swin-Transformer)
- [Microsoft COCO: Common Objects in Context](https://arxiv.org/abs/1405.0312) · *ECCV 2014*

[↑ Contents](#table-of-contents)

<!-- END PAPERS: bibliography -->

## Cite the survey

```bibtex
@misc{zhang2026savg,
  title         = {Sparse Attention for Visual Generation: Toward Algorithm-System Co-Design},
  author        = {Zhang, Majun and Guo, Yuan and Wu, Decheng and Xu, Jiayang and
                   Pan, Changhao and Zhuo, Fan and Yang, Xiaoda and Gu, Zhengxuan and
                   Wen, Chenyuhao and Zhao, Zhou},
  year          = {2026},
  eprint        = {2611.21029},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV},
  doi           = {10.48550/arXiv.2611.21029},
  url           = {https://arxiv.org/abs/2611.21029}
}
```

[↑ Back to top](#sparse-attention-for-visual-generation)

<!-- BEGIN PAPERS: references -->



<!-- END PAPERS: references -->
