<p align="center">
  <img src="assets/survey-cover.svg" alt="A Survey of Large Language Model Quantization" width="1280">
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2612.04985"><img src="https://img.shields.io/badge/PAPER-arXiv-9e2527?style=for-the-badge&amp;logo=arxiv&amp;logoColor=white" alt="Paper on arXiv"></a>
  <a href="https://dut-general-ai-lab.github.io/Awesome-LLM-Quantization/"><img src="https://img.shields.io/badge/PROJECT-WEBSITE-245bdb?style=for-the-badge&amp;logo=googlechrome&amp;logoColor=white" alt="Project website"></a>
  <a href="#bibtex"><img src="https://img.shields.io/badge/CITE-BIBTEX-6350a5?style=for-the-badge&amp;logo=latex&amp;logoColor=white" alt="BibTeX citation"></a>
</p>

# Introduction

Quantization reduces the memory and data-transfer costs of large language model inference by lowering the precision of weights, activations, and the KV cache. This survey organizes the design space around representation, optimization, and system realization, connecting numerical formats and quality preservation to efficient execution.

![Figure 1. Scaling of frontier LLMs and the deployment benefits of quantization](assets/llm-scaling-and-quantization-overview.png)

# Table of Contents

- [Evolution](#evolution)
- [Representation](#representation)
  - [Quantization Targets](#quantization-targets)
  - [Quantization Transformations](#quantization-transformations)
  - [Quantization Granularity](#quantization-granularity)
  - [Quantization Mapping](#quantization-mapping)
  - [Quantization Bit Width](#quantization-bit-width)
- [Optimization](#optimization)
  - [Optimization Data](#optimization-data)
  - [Optimization Objectives](#optimization-objectives)
  - [Optimization Variables and Methods](#optimization-variables-and-methods)
- [System](#system)
  - [Deployment Integration](#deployment-integration)
  - [Operator Optimization](#operator-optimization)
  - [Kernel Implementation](#kernel-implementation)
  - [Hardware Support](#hardware-support)
- [Evaluation](#evaluation)
  - [Benchmarks and Datasets](#benchmarks-and-datasets)
  - [Reported Results](#reported-results)
- [Overall](#overall)

# Evolution

![Evolution of representative LLM quantization methods](assets/llm-quantization-methods-timeline.png)

# Representation

![Overview of quantization targets, transformations, granularity, mapping, and bit width](assets/quantization-representation-overview.png)

## Quantization Targets

### Weights

- **`KDD 2025`** SEPTQ: A Simple and Effective Post-Training Quantization Paradigm for Large Language Models. [[paper](https://doi.org/10.1145/3690624.3709287)]
- **`ICML 2024`** SqueezeLLM: Dense-and-Sparse Quantization. [[paper](https://proceedings.mlr.press/v235/kim24f.html)] [[code](https://github.com/SqueezeAILab/SqueezeLLM)]
- **`ICLR 2024`** SpQR: A Sparse-Quantized Representation for Near-Lossless LLM Weight Compression. [[paper](https://openreview.net/forum?id=Q1u25ahSuy)] [[code](https://github.com/Vahe1994/SpQR)]

### Activations

- **`ICML 2023`** SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models. [[paper](https://proceedings.mlr.press/v202/xiao23c.html)] [[code](https://github.com/mit-han-lab/smoothquant)]
- **`NeurIPS 2024`** DuQuant: Distributing Outliers via Dual Transformation Makes Stronger Quantized LLMs. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/9febda1c8344cc5f2d51713964864e93-Abstract-Conference.html)] [[code](https://github.com/Hsu1023/DuQuant)]
- **`arXiv 2024`** PrefixQuant: Static Quantization Beats Dynamic through Prefixed Outliers in LLMs. [[paper](https://arxiv.org/abs/2410.05265)] [[code](https://github.com/ChenMnZ/PrefixQuant)]

### KV Cache

- **`ICML 2024`** KIVI: A Tuning-Free Asymmetric 2bit Quantization for KV Cache. [[paper](https://proceedings.mlr.press/v235/liu24bz.html)] [[code](https://github.com/jy-yuan/KIVI)]
- **`NeurIPS 2024`** KVQuant: Towards 10 Million Context Length LLM Inference with KV Cache Quantization. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/028fcbcf85435d39a40c4d61b42c99a4-Abstract-Conference.html)] [[code](https://github.com/SqueezeAILab/KVQuant)]
- **`arXiv 2024`** GEAR: An Efficient KV Cache Compression Recipe for Near-Lossless Generative Inference of LLM. [[paper](https://doi.org/10.48550/arXiv.2403.05527)]
- **`AAAI 2025`** QJL: 1-Bit Quantized JL Transform for KV Cache Quantization with Zero Overhead. [[paper](https://doi.org/10.1609/aaai.v39i24.34773)]

## Quantization Transformations

### Scaling and Shifting

- **`ICML 2023`** SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models. [[paper](https://proceedings.mlr.press/v202/xiao23c.html)] [[code](https://github.com/mit-han-lab/smoothquant)]
- **`MLSys 2024`** AWQ: Activation-aware Weight Quantization for On-Device LLM Compression and Acceleration. [[paper](https://proceedings.mlsys.org/paper_files/paper/2024/hash/42a452cbafa9dd64e9ba4aa95cc1ef21-Abstract-Conference.html)] [[code](https://github.com/mit-han-lab/llm-awq)]
- **`ICLR 2024`** OmniQuant: Omnidirectionally Calibrated Quantization for Large Language Models. [[paper](https://openreview.net/forum?id=8Wuvhh0LYW)] [[code](https://github.com/OpenGVLab/OmniQuant)]
- **`EMNLP 2023`** Outlier Suppression+: Accurate quantization of large language models by equivalent and effective shifting and scaling. [[paper](https://doi.org/10.18653/v1/2023.emnlp-main.102)]
- **`arXiv 2026`** D(^mbox2)Quant: Accurate Low-bit Post-Training Weight Quantization for LLMs. [[paper](https://doi.org/10.48550/arXiv.2602.02546)]

### Rotation

- **`NeurIPS 2023`** QuIP: 2-Bit Quantization of Large Language Models With Guarantees. [[paper](https://papers.nips.cc/paper_files/paper/2023/hash/0df38cd13520747e1e64e5b123a78ef8-Abstract-Conference.html)] [[code](https://github.com/Cornell-RelaxML/QuIP)]
- **`NeurIPS 2024`** QuaRot: Outlier-Free 4-Bit Inference in Rotated LLMs. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/b5b939436789f76f08b9d0da5e81af7c-Abstract-Conference.html)] [[code](https://github.com/spcl/QuaRot)]
- **`arXiv 2026`** SAW-INT4: System-Aware 4-Bit KV-Cache Quantization for Real-World LLM Serving. [[paper](https://arxiv.org/abs/2604.19157)]
- **`ICLR 2025`** SpinQuant: LLM Quantization with Learned Rotations. [[paper](https://openreview.net/forum?id=ogO6DGE6FZ)] [[code](https://github.com/facebookresearch/SpinQuant)]
- **`arXiv 2024`** DFRot: Achieving Outlier-Free and Massive Activation-Free for Rotated LLMs with Refined Rotation. [[paper](https://arxiv.org/abs/2412.00648)]
- **`NeurIPS 2025`** DartQuant: Efficient Rotational Distribution Calibration for LLM Quantization. [[paper](https://papers.nips.cc/paper_files/paper/2025/hash/d40d7cbe7210f8a13ea0149eeae9c6de-Abstract-Conference.html)]
- **`NeurIPS 2024`** DuQuant: Distributing Outliers via Dual Transformation Makes Stronger Quantized LLMs. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/9febda1c8344cc5f2d51713964864e93-Abstract-Conference.html)] [[code](https://github.com/Hsu1023/DuQuant)]
- **`KDD 2026`** RUQuant: Towards Refining Uniform Quantization for Large Language Models. [[paper](https://doi.org/10.1145/3770854.3780259)]
- **`arXiv 2023`** RPTQ: Reorder-based Post-training Quantization for Large Language Models. [[paper](https://arxiv.org/abs/2304.01089)]
- **`ICLR 2025`** OSTQuant: Refining Large Language Model Quantization with Orthogonal and Scaling Transformations for Better Distribution Fitting. [[paper](https://openreview.net/forum?id=rAcgDBdKnP)]
- **`arXiv 2025`** BASE-Q: Bias and Asymmetric Scaling Enhanced Rotational Quantization for Large Language Models. [[paper](https://arxiv.org/abs/2506.15689)]
- **`PPoPP 2026`** RoMeo: Mitigating Dual-dimensional Outliers with Rotated Mixed Precision Quantization. [[paper](https://doi.org/10.1145/3774934.3786419)]

### Branch Compensation

- **`IJCAI 2025`** FBQuant: FeedBack Quantization for Large Language Models. [[paper](https://doi.org/10.24963/ijcai.2025/844)]
- **`NeurIPS 2024`** Compressing Large Language Models using Low Rank and Low Precision Decomposition. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/a20e8451ffb07ad25282c21945ad4f19-Abstract-Conference.html)]
- **`AAAI 2024`** Exploring Post-training Quantization in LLMs from Comprehensive Study to Low Rank Compensation. [[paper](https://doi.org/10.1609/aaai.v38i17.29908)]
- **`ICML 2024`** LQER: Low-Rank Quantization Error Reconstruction for LLMs. [[paper](https://proceedings.mlr.press/v235/zhang24j.html)]
- **`ICLR 2025`** QERA: an Analytical Framework for Quantization Error Reconstruction. [[paper](https://openreview.net/forum?id=LB5cKhgOTu)] [[code](https://github.com/ChengZhang-98/QERA)]
- **`AAAI 2025`** ASER: Activation Smoothing and Error Reconstruction for Large Language Model Quantization. [[paper](https://doi.org/10.1609/aaai.v39i21.34443)]
- **`AAAI 2025`** RILQ: Rank-Insensitive LoRA-Based Quantization Error Compensation for Boosting 2-Bit Large Language Model Accuracy. [[paper](https://doi.org/10.1609/aaai.v39i17.33990)]
- **`ICLR 2026`** SERQ: Saliency-Aware Low-Rank Error Reconstruction for LLM Quantization. [[paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/3ca380c5fe9f174a71a230478741169f-Abstract-Conference.html)]
- **`ICML 2025`** SLiM: One-shot Quantization and Sparsity with Low-rank Approximation for LLM Weight Compression. [[paper](https://proceedings.mlr.press/v267/mozaffari25a.html)]
- **`ICLR 2026`** Rethinking Residual Errors in Compensation-based LLM Quantization. [[paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/087b346ca4d6dd6fcd0663ff6c9a6b69-Abstract-Conference.html)] [[code](https://github.com/list0830/ResComp)]

### Component Splitting

- **`ICLR 2024`** QLLM: Accurate and Efficient Low-Bitwidth Quantization for Large Language Models. [[paper](https://openreview.net/forum?id=FIplmUWdm3)] [[code](https://github.com/ModelTC/QLLM)]
- **`ACL 2026`** Bit-by-Bit: Progressive QAT Strategy with Outlier Channel Splitting for Stable Low-Bit LLMs. [[paper](https://doi.org/10.18653/V1/2026.ACL-LONG.1020)]

## Quantization Granularity

### Tensor-Wise

- **`ICML 2023`** SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models. [[paper](https://proceedings.mlr.press/v202/xiao23c.html)] [[code](https://github.com/mit-han-lab/smoothquant)]
- **`arXiv 2023`** FP8-LM: Training FP8 Large Language Models. [[paper](https://arxiv.org/abs/2310.18313)]
- **`arXiv 2023`** Training and inference of large language models using 8-bit floating point. [[paper](https://arxiv.org/abs/2309.17224)]

### Channel-Wise

- **`arXiv 2022`** LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale. [[paper](https://arxiv.org/abs/2208.07339)]
- **`arXiv 2022`** GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers. [[paper](https://arxiv.org/abs/2210.17323)] [[code](https://github.com/IST-DASLab/gptq)]
- **`arXiv 2024`** OutlierTune: Efficient Channel-Wise Quantization for Large Language Models. [[paper](https://arxiv.org/abs/2406.18832)]
- **`ICML 2024`** KIVI: A Tuning-Free Asymmetric 2bit Quantization for KV Cache. [[paper](https://proceedings.mlr.press/v235/liu24bz.html)] [[code](https://github.com/jy-yuan/KIVI)]
- **`NeurIPS 2024`** KVQuant: Towards 10 Million Context Length LLM Inference with KV Cache Quantization. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/028fcbcf85435d39a40c4d61b42c99a4-Abstract-Conference.html)] [[code](https://github.com/SqueezeAILab/KVQuant)]

### Token-Wise

- **`NeurIPS 2022`** ZeroQuant: Efficient and Affordable Post-Training Quantization for Large-Scale Transformers. [[paper](https://papers.nips.cc/paper_files/paper/2022/hash/adf7fa39d65e2983d724ff7da57f00ac-Abstract-Conference.html)]
- **`NeurIPS 2024`** QuaRot: Outlier-Free 4-Bit Inference in Rotated LLMs. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/b5b939436789f76f08b9d0da5e81af7c-Abstract-Conference.html)] [[code](https://github.com/spcl/QuaRot)]
- **`NeurIPS 2024`** DuQuant: Distributing Outliers via Dual Transformation Makes Stronger Quantized LLMs. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/9febda1c8344cc5f2d51713964864e93-Abstract-Conference.html)] [[code](https://github.com/Hsu1023/DuQuant)]
- **`ICML 2024`** KIVI: A Tuning-Free Asymmetric 2bit Quantization for KV Cache. [[paper](https://proceedings.mlr.press/v235/liu24bz.html)] [[code](https://github.com/jy-yuan/KIVI)]
- **`NeurIPS 2024`** KVQuant: Towards 10 Million Context Length LLM Inference with KV Cache Quantization. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/028fcbcf85435d39a40c4d61b42c99a4-Abstract-Conference.html)] [[code](https://github.com/SqueezeAILab/KVQuant)]

### Group-Wise

- **`NeurIPS 2022`** ZeroQuant: Efficient and Affordable Post-Training Quantization for Large-Scale Transformers. [[paper](https://papers.nips.cc/paper_files/paper/2022/hash/adf7fa39d65e2983d724ff7da57f00ac-Abstract-Conference.html)]
- **`arXiv 2022`** GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers. [[paper](https://arxiv.org/abs/2210.17323)] [[code](https://github.com/IST-DASLab/gptq)]
- **`MLSys 2024`** AWQ: Activation-aware Weight Quantization for On-Device LLM Compression and Acceleration. [[paper](https://proceedings.mlsys.org/paper_files/paper/2024/hash/42a452cbafa9dd64e9ba4aa95cc1ef21-Abstract-Conference.html)] [[code](https://github.com/mit-han-lab/llm-awq)]
- **`arXiv 2023`** FineQuant: Unlocking Efficiency with Fine-Grained Weight-Only Quantization for LLMs. [[paper](https://arxiv.org/abs/2308.09723)]
- **`ICML 2024`** Extreme Compression of Large Language Models via Additive Quantization. [[paper](https://proceedings.mlr.press/v235/egiazarian24a.html)] [[code](https://github.com/Vahe1994/AQLM)]
- **`EMNLP 2024`** VPTQ: Extreme Low-bit Vector Post-Training Quantization for Large Language Models. [[paper](https://doi.org/10.18653/v1/2024.emnlp-main.467)] [[code](https://github.com/microsoft/VPTQ)]
- **`DATE 2025`** FineQ: Software-Hardware Co-Design for Low-Bit Fine-Grained Mixed-Precision Quantization of LLMs. [[paper](https://doi.org/10.23919/DATE64628.2025.10993129)]
- **`arXiv 2026`** Two-Stage Grid Optimization for Group-wise Quantization of LLMs. [[paper](https://doi.org/10.48550/arXiv.2602.02126)]

## Quantization Mapping

### Integer

- **`NeurIPS 2022`** ZeroQuant: Efficient and Affordable Post-Training Quantization for Large-Scale Transformers. [[paper](https://papers.nips.cc/paper_files/paper/2022/hash/adf7fa39d65e2983d724ff7da57f00ac-Abstract-Conference.html)]
- **`arXiv 2022`** GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers. [[paper](https://arxiv.org/abs/2210.17323)] [[code](https://github.com/IST-DASLab/gptq)]
- **`ICML 2025`** GPTAQ: Efficient Finetuning-Free Quantization for Asymmetric Calibration. [[paper](https://proceedings.mlr.press/v267/li25dn.html)] [[code](https://github.com/Intelligent-Computing-Lab-Panda/GPTAQ)]
- **`MLSys 2024`** AWQ: Activation-aware Weight Quantization for On-Device LLM Compression and Acceleration. [[paper](https://proceedings.mlsys.org/paper_files/paper/2024/hash/42a452cbafa9dd64e9ba4aa95cc1ef21-Abstract-Conference.html)] [[code](https://github.com/mit-han-lab/llm-awq)]
- **`ACL 2024`** LRQuant: Learnable and Robust Post-Training Quantization for Large Language Models. [[paper](https://doi.org/10.18653/v1/2024.acl-long.122)]
- **`ICML 2025`** BoA: Attention-aware Post-training Quantization without Backpropagation. [[paper](https://proceedings.mlr.press/v267/kim25j.html)]
- **`arXiv 2024`** PrefixQuant: Static Quantization Beats Dynamic through Prefixed Outliers in LLMs. [[paper](https://arxiv.org/abs/2410.05265)] [[code](https://github.com/ChenMnZ/PrefixQuant)]

### Floating Point

- **`arXiv 2023`** Microscaling Data Formats for Deep Learning. [[paper](https://arxiv.org/abs/2310.10537)]
- **`EMNLP 2023`** LLM-FP4: 4-Bit Floating-Point Quantized Transformers. [[paper](https://doi.org/10.18653/v1/2023.emnlp-main.39)]
- **`Findings of ACL 2024`** AFPQ: Asymmetric Floating Point Quantization for LLMs. [[paper](https://doi.org/10.18653/v1/2024.findings-acl.3)]
- **`ICLR 2025`** COAT: Compressing Optimizer states and Activations for Memory-Efficient FP8 Training. [[paper](https://openreview.net/forum?id=XfKSDgqIRj)]
- **`ICML 2025`** Optimizing Large Language Model Training Using FP4 Quantization. [[paper](https://proceedings.mlr.press/v267/wang25ae.html)]
- **`NeurIPS 2025`** Quartet: Native FP4 Training Can Be Optimal for Large Language Models. [[paper](https://papers.nips.cc/paper_files/paper/2025/hash/3e11872d3bc9bfba34e1752fef87639c-Abstract-Conference.html)]
- **`arXiv 2026`** Quartet II: Accurate LLM Pre-Training in NVFP4 by Improved Unbiased Gradient Estimation. [[paper](https://doi.org/10.48550/arXiv.2601.22813)]

### Logarithmic

- **`arXiv 2026`** VitaLLM: A Versatile, Ultra-Compact Ternary LLM Accelerator with Dependency-Aware Scheduling. [[paper](https://doi.org/10.48550/arXiv.2604.27396)]
- **`ICLR 2026`** LogART: Pushing the Limit of Efficient Logarithmic Post-Training Quantization. [[paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/40cba0984b4a2fa3b9f3e1231572e128-Abstract-Conference.html)] [[code](https://github.com/logart-lab/logart)]
- **`ICCV 2023`** RepQ-ViT: Scale Reparameterization for Post-Training Quantization of Vision Transformers. [[paper](https://doi.org/10.1109/ICCV51070.2023.01580)] [[code](https://github.com/zkkli/RepQ-ViT)]
- **`arXiv 2023`** I&S-ViT: An Inclusive & Stable Method for Pushing the Limit of Post-Training ViTs Quantization. [[paper](https://doi.org/10.48550/arXiv.2311.10126)]
- **`IAIT 2018`** A Deep Look into Logarithmic Quantization of Model Parameters in Neural Networks. [[paper](https://doi.org/10.1145/3291280.3291800)]

### Binary and Ternary

- **`arXiv 2023`** BitNet: Scaling 1-bit Transformers for Large Language Models. [[paper](https://arxiv.org/abs/2310.11453)]
- **`ICLR 2024`** PB-LLM: Partially Binarized Large Language Models. [[paper](https://openreview.net/forum?id=BifeBRhikU)] [[code](https://github.com/hahnyuan/PB-LLM)]
- **`ICML 2024`** BiLLM: Pushing the Limit of Post-Training Quantization for LLMs. [[paper](https://proceedings.mlr.press/v235/huang24q.html)] [[code](https://github.com/Aaronhuang-778/BiLLM)]
- **`NeurIPS 2024`** OneBit: Towards Extremely Low-bit Large Language Models. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/7a7a3f53faafc0161be0fcb57e5fa078-Abstract-Conference.html)]
- **`arXiv 2024`** The Era of 1-bit LLMs: All Large Language Models are in 1.58 Bits. [[paper](https://arxiv.org/abs/2402.17764)]
- **`arXiv 2024`** TernaryLLM: Ternarized Large Language Model. [[paper](https://arxiv.org/abs/2406.07177)]
- **`ICLR 2025`** Surprising Effectiveness of pretraining Ternary Language Model at Scale. [[paper](https://openreview.net/forum?id=TJo6aQb7mK)]
- **`ICLR 2026`** Tequila: Trapping-free Ternary Quantization for Large Language Models. [[paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/5b555804d495321df2e3208cc27f4fbc-Abstract-Conference.html)]

### Complex Domain

- **`arXiv 2025`** iFairy: the First 2-bit Complex LLM with All Parameters in {±1, ± i}. [[paper](https://arxiv.org/abs/2508.05571)]
- **`arXiv 2025`** Fairy2i: Training Complex LLMs from Real LLMs with All Parameters in {± 1, ± i}. [[paper](https://arxiv.org/abs/2512.02901)]

### Scalar Codebooks

- **`arXiv 2023`** NF4 Isn't Information Theoretically Optimal (and that's Good). [[paper](https://arxiv.org/abs/2306.06965)]
- **`ICLR 2026`** Improving Block-Wise LLM Quantization by 4-bit Block-Wise Optimal Float (BOF4): Analysis and Variations. [[paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/0bb9b8b55b0fd61c7788a8a4ddbd3ddd-Abstract-Conference.html)]
- **`ICML 2024`** SqueezeLLM: Dense-and-Sparse Quantization. [[paper](https://proceedings.mlr.press/v235/kim24f.html)] [[code](https://github.com/SqueezeAILab/SqueezeLLM)]
- **`ICLR 2025`** LeanQuant: Accurate and Scalable Large Language Model Quantization with Loss-error-aware Grid. [[paper](https://openreview.net/forum?id=ISqx8giekS)]
- **`arXiv 2024`** LCQ: Low-Rank Codebook based Quantization for Large Language Models. [[paper](https://arxiv.org/abs/2405.20973)]
- **`ICML 2025`** BlockDialect: Block-wise Fine-grained Mixed Format Quantization for Energy-Efficient LLM Inference. [[paper](https://proceedings.mlr.press/v267/jang25c.html)]

### Vector Codebooks

- **`arXiv 2024`** GPTVQ: The Blessing of Dimensionality for LLM Quantization. [[paper](https://arxiv.org/abs/2402.15319)]
- **`EMNLP 2024`** VPTQ: Extreme Low-bit Vector Post-Training Quantization for Large Language Models. [[paper](https://doi.org/10.18653/v1/2024.emnlp-main.467)] [[code](https://github.com/microsoft/VPTQ)]
- **`ICML 2024`** Extreme Compression of Large Language Models via Additive Quantization. [[paper](https://proceedings.mlr.press/v235/egiazarian24a.html)] [[code](https://github.com/Vahe1994/AQLM)]
- **`NeurIPS 2024`** QTIP: Quantization with Trellises and Incoherence Processing. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/6de2e84b8da47bb2eb5e2ac96c63d2b0-Abstract-Conference.html)] [[code](https://github.com/Cornell-RelaxML/qtip)]
- **`ICML 2024`** QuIP#: Even Better LLM Quantization with Hadamard Incoherence and Lattice Codebooks. [[paper](https://proceedings.mlr.press/v235/tseng24a.html)] [[code](https://github.com/Cornell-RelaxML/quip-sharp)]

### Bit-Plane

- **`ICLR 2024`** LUT-GEMM: Quantized Matrix Multiplication based on LUTs for Efficient Inference in Large-Scale Generative Language Models. [[paper](https://openreview.net/forum?id=gLARhFLE0F)]
- **`arXiv 2026`** BPDQ: Bit-Plane Decomposition Quantization on a Variable Grid for Large Language Models. [[paper](https://arxiv.org/abs/2602.04163)]
- **`ICLR 2026`** AnyBCQ: Hardware Efficient Flexible Binary-Coded Quantization for Multi-Precision LLMs. [[paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/ca9eaef07eca2a50fc626cb929617b1c-Abstract-Conference.html)]
- **`NeurIPS 2024`** ShiftAddLLM: Accelerating Pretrained LLMs via Post-Training Multiplication-Less Reparameterization. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/2c30a37c75f062e0bf79297c73db8c6c-Abstract-Conference.html)]
- **`ICML 2024`** Any-Precision LLM: Low-Cost Deployment of Multiple, Different-Sized LLMs. [[paper](https://proceedings.mlr.press/v235/park24e.html)]
- **`Findings of EMNLP 2022`** AlphaTuning: Quantization-Aware Parameter-Efficient Adaptation of Large-Scale Pre-Trained Language Models. [[paper](https://doi.org/10.18653/v1/2022.findings-emnlp.240)]

## Quantization Bit Width

### Mixed Precision

- **`DAC 2024`** APTQ: Attention-aware Post-Training Mixed-Precision Quantization for Large Language Models. [[paper](https://doi.org/10.1145/3649329.3658498)]
- **`ICML 2025`** SliM-LLM: Salience-Driven Mixed-Precision Quantization for Large Language Models. [[paper](https://proceedings.mlr.press/v267/huang25aa.html)] [[code](https://github.com/Aaronhuang-778/SliM-LLM)]
- **`EMNLP 2025`** AMQ: Enabling AutoML for Mixed-precision Weight-Only Quantization of Large Language Models. [[paper](https://doi.org/10.18653/v1/2025.emnlp-main.1799)]
- **`ICML 2025`** ResQ: Mixed-Precision Quantization of Large Language Models with Low-Rank Residuals. [[paper](https://proceedings.mlr.press/v267/saxena25b.html)]
- **`ICLR 2024`** SpQR: A Sparse-Quantized Representation for Near-Lossless LLM Weight Compression. [[paper](https://openreview.net/forum?id=Q1u25ahSuy)] [[code](https://github.com/Vahe1994/SpQR)]
- **`ICML 2024`** SqueezeLLM: Dense-and-Sparse Quantization. [[paper](https://proceedings.mlr.press/v235/kim24f.html)] [[code](https://github.com/SqueezeAILab/SqueezeLLM)]

### Adaptive Precision

- **`ICML 2024`** Any-Precision LLM: Low-Cost Deployment of Multiple, Different-Sized LLMs. [[paper](https://proceedings.mlr.press/v235/park24e.html)]
- **`ICLR 2026`** AnyBCQ: Hardware Efficient Flexible Binary-Coded Quantization for Multi-Precision LLMs. [[paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/ca9eaef07eca2a50fc626cb929617b1c-Abstract-Conference.html)]
- **`ICLR 2025`** BitStack: Any-Size Compression of Large Language Models in Variable Memory Environments. [[paper](https://openreview.net/forum?id=lBntjGbyv0)]
- **`AAAI 2026`** KVmix: Gradient-Based Layer Importance-Aware Mixed-Precision Quantization for KV Cache. [[paper](https://doi.org/10.1609/aaai.v40i37.40422)]
- **`arXiv 2024`** No Token Left Behind: Reliable KV Cache Compression via Importance-Aware Mixed Precision Quantization. [[paper](https://doi.org/10.48550/arXiv.2402.18096)]
- **`NeurIPS 2024`** ZipCache: Accurate and Efficient KV Cache Quantization with Salient Token Identification. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/7e57131fdeb815764434b65162c88895-Abstract-Conference.html)] [[code](https://github.com/ThisisBillhe/ZipCache)]

# Optimization

![Overview of quantization optimization data, objectives, variables, and methods](assets/quantization-optimization-overview.png)

## Optimization Data

### No-Input Data

- **`2023`** Half-Quadratic Quantization of Large Machine Learning Models. [[paper](https://dropbox.github.io/hqq_blog/)] [[code](https://github.com/dropbox/hqq)]
- **`ICLR 2026`** TurboQuant: Online Vector Quantization with Near-optimal Distortion Rate. [[paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/5c802ef38ab6e366c2ea06eee554c088-Abstract-Conference.html)]

### Calibration-Scale Data

- **`ICML 2023`** SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models. [[paper](https://proceedings.mlr.press/v202/xiao23c.html)] [[code](https://github.com/mit-han-lab/smoothquant)]
- **`ICLR 2024`** OmniQuant: Omnidirectionally Calibrated Quantization for Large Language Models. [[paper](https://openreview.net/forum?id=8Wuvhh0LYW)] [[code](https://github.com/OpenGVLab/OmniQuant)]
- **`arXiv 2022`** GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers. [[paper](https://arxiv.org/abs/2210.17323)] [[code](https://github.com/IST-DASLab/gptq)]
- **`MLSys 2024`** AWQ: Activation-aware Weight Quantization for On-Device LLM Compression and Acceleration. [[paper](https://proceedings.mlsys.org/paper_files/paper/2024/hash/42a452cbafa9dd64e9ba4aa95cc1ef21-Abstract-Conference.html)] [[code](https://github.com/mit-han-lab/llm-awq)]
- **`NeurIPS 2024`** KVQuant: Towards 10 Million Context Length LLM Inference with KV Cache Quantization. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/028fcbcf85435d39a40c4d61b42c99a4-Abstract-Conference.html)] [[code](https://github.com/SqueezeAILab/KVQuant)]
- **`arXiv 2023`** RPTQ: Reorder-based Post-training Quantization for Large Language Models. [[paper](https://arxiv.org/abs/2304.01089)]
- **`MLSys 2025`** QServe: W4A8KV4 Quantization and System Co-design for Efficient LLM Serving. [[paper](https://openreview.net/forum?id=1FfmStySS1)] [[code](https://github.com/mit-han-lab/omniserve)]

### Training-Scale Data

- **`Findings of ACL 2024`** LLM-QAT: Data-Free Quantization Aware Training for Large Language Models. [[paper](https://doi.org/10.18653/v1/2024.findings-acl.26)]
- **`ACL 2025`** EfficientQAT: Efficient Quantization-Aware Training for Large Language Models. [[paper](https://doi.org/10.18653/v1/2025.acl-long.498)] [[code](https://github.com/OpenGVLab/EfficientQAT)]
- **`arXiv 2024`** Low-Rank Quantization-Aware Training for LLMs. [[paper](https://arxiv.org/abs/2406.06385)] [[code](https://github.com/Qualcomm-AI-research/lr-qat)]
- **`ACL 2024`** BitDistiller: Unleashing the Potential of Sub-4-Bit LLMs via Self-Distillation. [[paper](https://doi.org/10.18653/v1/2024.acl-long.7)] [[code](https://github.com/OpenBitSys/BitDistiller)]
- **`ACL 2025`** L4Q: Parameter Efficient Quantization-Aware Fine-Tuning on Large Language Models. [[paper](https://doi.org/10.18653/v1/2025.acl-long.99)]
- **`arXiv 2023`** BitNet: Scaling 1-bit Transformers for Large Language Models. [[paper](https://arxiv.org/abs/2310.11453)]
- **`arXiv 2024`** The Era of 1-bit LLMs: All Large Language Models are in 1.58 Bits. [[paper](https://arxiv.org/abs/2402.17764)]

## Optimization Objectives

### Weight Reconstruction

- **`2023`** Half-Quadratic Quantization of Large Machine Learning Models. [[paper](https://dropbox.github.io/hqq_blog/)] [[code](https://github.com/dropbox/hqq)]

### Linear-Layer Reconstruction

- **`arXiv 2022`** GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers. [[paper](https://arxiv.org/abs/2210.17323)] [[code](https://github.com/IST-DASLab/gptq)]
- **`EMNLP 2024`** VPTQ: Extreme Low-bit Vector Post-Training Quantization for Large Language Models. [[paper](https://doi.org/10.18653/v1/2024.emnlp-main.467)] [[code](https://github.com/microsoft/VPTQ)]
- **`ICML 2024`** Extreme Compression of Large Language Models via Additive Quantization. [[paper](https://proceedings.mlr.press/v235/egiazarian24a.html)] [[code](https://github.com/Vahe1994/AQLM)]
- **`MLSys 2024`** AWQ: Activation-aware Weight Quantization for On-Device LLM Compression and Acceleration. [[paper](https://proceedings.mlsys.org/paper_files/paper/2024/hash/42a452cbafa9dd64e9ba4aa95cc1ef21-Abstract-Conference.html)] [[code](https://github.com/mit-han-lab/llm-awq)]
- **`ICML 2025`** GuidedQuant: Large Language Model Quantization via Exploiting End Loss Guidance. [[paper](https://proceedings.mlr.press/v267/kim25d.html)]

### Module Reconstruction

- **`DAC 2024`** APTQ: Attention-aware Post-Training Mixed-Precision Quantization for Large Language Models. [[paper](https://doi.org/10.1145/3649329.3658498)]
- **`ICML 2025`** BoA: Attention-aware Post-training Quantization without Backpropagation. [[paper](https://proceedings.mlr.press/v267/kim25j.html)]
- **`ICLR 2026`** TurboBoA: Faster and Exact Attention-aware Quantization without Backpropagation. [[paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/dd3bd4e35cdd224ed2153a996f41077f-Abstract-Conference.html)]

### Transformer-Block Reconstruction

- **`NeurIPS 2022`** ZeroQuant: Efficient and Affordable Post-Training Quantization for Large-Scale Transformers. [[paper](https://papers.nips.cc/paper_files/paper/2022/hash/adf7fa39d65e2983d724ff7da57f00ac-Abstract-Conference.html)]
- **`ICLR 2024`** OmniQuant: Omnidirectionally Calibrated Quantization for Large Language Models. [[paper](https://openreview.net/forum?id=8Wuvhh0LYW)] [[code](https://github.com/OpenGVLab/OmniQuant)]
- **`ACL 2025`** EfficientQAT: Efficient Quantization-Aware Training for Large Language Models. [[paper](https://doi.org/10.18653/v1/2025.acl-long.498)] [[code](https://github.com/OpenGVLab/EfficientQAT)]
- **`ICLR 2026`** SliderQuant: Accurate Post-Training Quantization for LLMs. [[paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/b08ac1692309611b6f1adce96e96816f-Abstract-Conference.html)]

### Model-Level Optimization

- **`Findings of ACL 2024`** LLM-QAT: Data-Free Quantization Aware Training for Large Language Models. [[paper](https://doi.org/10.18653/v1/2024.findings-acl.26)]
- **`ACL 2024`** BitDistiller: Unleashing the Potential of Sub-4-Bit LLMs via Self-Distillation. [[paper](https://doi.org/10.18653/v1/2024.acl-long.7)] [[code](https://github.com/OpenBitSys/BitDistiller)]
- **`arXiv 2024`** Low-Rank Quantization-Aware Training for LLMs. [[paper](https://arxiv.org/abs/2406.06385)] [[code](https://github.com/Qualcomm-AI-research/lr-qat)]
- **`ACL 2025`** EfficientQAT: Efficient Quantization-Aware Training for Large Language Models. [[paper](https://doi.org/10.18653/v1/2025.acl-long.498)] [[code](https://github.com/OpenGVLab/EfficientQAT)]
- **`ACL 2025`** L4Q: Parameter Efficient Quantization-Aware Fine-Tuning on Large Language Models. [[paper](https://doi.org/10.18653/v1/2025.acl-long.99)]
- **`ICLR 2021`** Training with Quantization Noise for Extreme Model Compression. [[paper](https://openreview.net/forum?id=dV19Yyi1fS3)]
- **`ACL 2022`** DQ-BART: Efficient Sequence-to-Sequence Model via Joint Distillation and Quantization. [[paper](https://doi.org/10.18653/v1/2022.acl-short.22)]
- **`ACL 2022`** Compression of Generative Pre-trained Language Models via Quantization. [[paper](https://doi.org/10.18653/v1/2022.acl-long.331)]
- **`arXiv 2026`** WinQ: Accelerating Quantization-Aware Training of Language Models Around Saddle Points. [[paper](https://doi.org/10.48550/arXiv.2605.17471)]

## Optimization Variables and Methods

### Encoding and Reconstruction Variables

- **`2023`** Half-Quadratic Quantization of Large Machine Learning Models. [[paper](https://dropbox.github.io/hqq_blog/)] [[code](https://github.com/dropbox/hqq)]
- **`ICML 2024`** Extreme Compression of Large Language Models via Additive Quantization. [[paper](https://proceedings.mlr.press/v235/egiazarian24a.html)] [[code](https://github.com/Vahe1994/AQLM)]
- **`EMNLP 2024`** VPTQ: Extreme Low-bit Vector Post-Training Quantization for Large Language Models. [[paper](https://doi.org/10.18653/v1/2024.emnlp-main.467)] [[code](https://github.com/microsoft/VPTQ)]
- **`ICML 2024`** SqueezeLLM: Dense-and-Sparse Quantization. [[paper](https://proceedings.mlr.press/v235/kim24f.html)] [[code](https://github.com/SqueezeAILab/SqueezeLLM)]

### Transformation and Compensation Variables

- **`ICML 2023`** SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models. [[paper](https://proceedings.mlr.press/v202/xiao23c.html)] [[code](https://github.com/mit-han-lab/smoothquant)]
- **`ICLR 2024`** OmniQuant: Omnidirectionally Calibrated Quantization for Large Language Models. [[paper](https://openreview.net/forum?id=8Wuvhh0LYW)] [[code](https://github.com/OpenGVLab/OmniQuant)]
- **`MLSys 2024`** AWQ: Activation-aware Weight Quantization for On-Device LLM Compression and Acceleration. [[paper](https://proceedings.mlsys.org/paper_files/paper/2024/hash/42a452cbafa9dd64e9ba4aa95cc1ef21-Abstract-Conference.html)] [[code](https://github.com/mit-han-lab/llm-awq)]
- **`ICLR 2025`** SpinQuant: LLM Quantization with Learned Rotations. [[paper](https://openreview.net/forum?id=ogO6DGE6FZ)] [[code](https://github.com/facebookresearch/SpinQuant)]
- **`ICML 2024`** LQER: Low-Rank Quantization Error Reconstruction for LLMs. [[paper](https://proceedings.mlr.press/v235/zhang24j.html)]

### Model and Adaptation Parameters

- **`Findings of ACL 2024`** LLM-QAT: Data-Free Quantization Aware Training for Large Language Models. [[paper](https://doi.org/10.18653/v1/2024.findings-acl.26)]
- **`ACL 2025`** EfficientQAT: Efficient Quantization-Aware Training for Large Language Models. [[paper](https://doi.org/10.18653/v1/2025.acl-long.498)] [[code](https://github.com/OpenGVLab/EfficientQAT)]
- **`arXiv 2024`** Low-Rank Quantization-Aware Training for LLMs. [[paper](https://arxiv.org/abs/2406.06385)] [[code](https://github.com/Qualcomm-AI-research/lr-qat)]
- **`ACL 2024`** BitDistiller: Unleashing the Potential of Sub-4-Bit LLMs via Self-Distillation. [[paper](https://doi.org/10.18653/v1/2024.acl-long.7)] [[code](https://github.com/OpenBitSys/BitDistiller)]
- **`ACL 2025`** L4Q: Parameter Efficient Quantization-Aware Fine-Tuning on Large Language Models. [[paper](https://doi.org/10.18653/v1/2025.acl-long.99)]
- **`ICLR 2024`** LoftQ: LoRA-Fine-Tuning-aware Quantization for Large Language Models. [[paper](https://openreview.net/forum?id=LzPWWPAdY4)] [[code](https://github.com/yxli2123/LoftQ)]
- **`Findings of EMNLP 2022`** Quadapter: Adapter for GPT-2 Quantization. [[paper](https://doi.org/10.18653/v1/2022.findings-emnlp.185)]

### Optimization Methods

- **`ICML 2023`** SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models. [[paper](https://proceedings.mlr.press/v202/xiao23c.html)] [[code](https://github.com/mit-han-lab/smoothquant)]
- **`MLSys 2024`** AWQ: Activation-aware Weight Quantization for On-Device LLM Compression and Acceleration. [[paper](https://proceedings.mlsys.org/paper_files/paper/2024/hash/42a452cbafa9dd64e9ba4aa95cc1ef21-Abstract-Conference.html)] [[code](https://github.com/mit-han-lab/llm-awq)]
- **`ICML 2024`** Extreme Compression of Large Language Models via Additive Quantization. [[paper](https://proceedings.mlr.press/v235/egiazarian24a.html)] [[code](https://github.com/Vahe1994/AQLM)]
- **`arXiv 2022`** GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers. [[paper](https://arxiv.org/abs/2210.17323)] [[code](https://github.com/IST-DASLab/gptq)]
- **`ICLR 2024`** OmniQuant: Omnidirectionally Calibrated Quantization for Large Language Models. [[paper](https://openreview.net/forum?id=8Wuvhh0LYW)] [[code](https://github.com/OpenGVLab/OmniQuant)]
- **`Findings of ACL 2024`** LLM-QAT: Data-Free Quantization Aware Training for Large Language Models. [[paper](https://doi.org/10.18653/v1/2024.findings-acl.26)]
- **`ACL 2025`** EfficientQAT: Efficient Quantization-Aware Training for Large Language Models. [[paper](https://doi.org/10.18653/v1/2025.acl-long.498)] [[code](https://github.com/OpenGVLab/EfficientQAT)]

# System

![Overview of deployment integration, operator optimization, kernel implementation, and hardware support](assets/quantization-system-overview.png)

## Deployment Integration

- **`MLSys 2024`** Atom: Low-Bit Quantization for Efficient and Accurate LLM Serving. [[paper](https://proceedings.mlsys.org/paper_files/paper/2024/hash/5edb57c05c81d04beb716ef1d542fe9e-Abstract-Conference.html)]
- **`MLSys 2025`** QServe: W4A8KV4 Quantization and System Co-design for Efficient LLM Serving. [[paper](https://openreview.net/forum?id=1FfmStySS1)] [[code](https://github.com/mit-han-lab/omniserve)]
- **`arXiv 2025`** FlexQ: Efficient Post-training INT6 Quantization for LLM Serving via Algorithm-System Co-Design. [[paper](https://doi.org/10.48550/arXiv.2508.04405)]

## Operator Optimization

- **`arXiv 2022`** GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers. [[paper](https://arxiv.org/abs/2210.17323)] [[code](https://github.com/IST-DASLab/gptq)]
- **`MLSys 2024`** AWQ: Activation-aware Weight Quantization for On-Device LLM Compression and Acceleration. [[paper](https://proceedings.mlsys.org/paper_files/paper/2024/hash/42a452cbafa9dd64e9ba4aa95cc1ef21-Abstract-Conference.html)] [[code](https://github.com/mit-han-lab/llm-awq)]
- **`ICLR 2024`** SpQR: A Sparse-Quantized Representation for Near-Lossless LLM Weight Compression. [[paper](https://openreview.net/forum?id=Q1u25ahSuy)] [[code](https://github.com/Vahe1994/SpQR)]
- **`ICML 2024`** SqueezeLLM: Dense-and-Sparse Quantization. [[paper](https://proceedings.mlr.press/v235/kim24f.html)] [[code](https://github.com/SqueezeAILab/SqueezeLLM)]
- **`arXiv 2022`** LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale. [[paper](https://arxiv.org/abs/2208.07339)]
- **`ICML 2023`** SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models. [[paper](https://proceedings.mlr.press/v202/xiao23c.html)] [[code](https://github.com/mit-han-lab/smoothquant)]
- **`NeurIPS 2022`** ZeroQuant: Efficient and Affordable Post-Training Quantization for Large-Scale Transformers. [[paper](https://papers.nips.cc/paper_files/paper/2022/hash/adf7fa39d65e2983d724ff7da57f00ac-Abstract-Conference.html)]
- **`ICLR 2024`** LUT-GEMM: Quantized Matrix Multiplication based on LUTs for Efficient Inference in Large-Scale Generative Language Models. [[paper](https://openreview.net/forum?id=gLARhFLE0F)]
- **`NeurIPS 2024`** ShiftAddLLM: Accelerating Pretrained LLMs via Post-Training Multiplication-Less Reparameterization. [[paper](https://papers.nips.cc/paper_files/paper/2024/hash/2c30a37c75f062e0bf79297c73db8c6c-Abstract-Conference.html)]
- **`arXiv 2023`** FineQuant: Unlocking Efficiency with Fine-Grained Weight-Only Quantization for LLMs. [[paper](https://arxiv.org/abs/2308.09723)]
- **`Findings of EMNLP 2024`** Fast Matrix Multiplications for Lookup Table-Quantized LLMs. [[paper](https://doi.org/10.18653/v1/2024.findings-emnlp.724)]
- **`PPoPP 2025`** MARLIN: Mixed-Precision Auto-Regressive Parallel Inference on Large Language Models. [[paper](https://doi.org/10.1145/3710848.3710871)] [[code](https://github.com/IST-DASLab/marlin)]
- **`arXiv 2026`** QTALE: Quantization-Robust Token-Adaptive Layer Execution for LLMs. [[paper](https://doi.org/10.48550/arXiv.2602.10431)]

## Kernel Implementation

- **`Findings of EMNLP 2024`** Fast Matrix Multiplications for Lookup Table-Quantized LLMs. [[paper](https://doi.org/10.18653/v1/2024.findings-emnlp.724)]
- **`arXiv 2023`** FineQuant: Unlocking Efficiency with Fine-Grained Weight-Only Quantization for LLMs. [[paper](https://arxiv.org/abs/2308.09723)]
- **`PPoPP 2025`** MARLIN: Mixed-Precision Auto-Regressive Parallel Inference on Large Language Models. [[paper](https://doi.org/10.1145/3710848.3710871)] [[code](https://github.com/IST-DASLab/marlin)]

## Hardware Support

- **`arXiv 2023`** FP8-LM: Training FP8 Large Language Models. [[paper](https://arxiv.org/abs/2310.18313)]
- **`EMNLP 2023`** LLM-FP4: 4-Bit Floating-Point Quantized Transformers. [[paper](https://doi.org/10.18653/v1/2023.emnlp-main.39)]
- **`arXiv 2023`** Microscaling Data Formats for Deep Learning. [[paper](https://arxiv.org/abs/2310.10537)]
- **`MLSys 2024`** AWQ: Activation-aware Weight Quantization for On-Device LLM Compression and Acceleration. [[paper](https://proceedings.mlsys.org/paper_files/paper/2024/hash/42a452cbafa9dd64e9ba4aa95cc1ef21-Abstract-Conference.html)] [[code](https://github.com/mit-han-lab/llm-awq)]
- **`MLSys 2025`** QServe: W4A8KV4 Quantization and System Co-design for Efficient LLM Serving. [[paper](https://openreview.net/forum?id=1FfmStySS1)] [[code](https://github.com/mit-han-lab/omniserve)]
- **`arXiv 2024`** MixPE: Quantization and Hardware Co-design for Efficient LLM Inference. [[paper](https://arxiv.org/abs/2411.16158)]
- **`HPCA 2025`** BitMoD: Bit-serial Mixture-of-Datatype LLM Acceleration. [[paper](https://doi.org/10.1109/HPCA61900.2025.00084)]
- **`arXiv 2024`** LUT Tensor Core: Lookup Table Enables Efficient Low-Bit LLM Inference Acceleration. [[paper](https://arxiv.org/abs/2408.06003)]
- **`FPGA 2024`** FlightLLM: Efficient Large Language Model Inference with a Complete Mapping Flow on FPGAs. [[paper](https://doi.org/10.1145/3626202.3637562)]
- **`arXiv 2025`** TerEffic: Highly Efficient Ternary LLM Inference on FPGA. [[paper](https://arxiv.org/abs/2502.16473)]
- **`arXiv 2025`** TeLLMe: An Energy-Efficient Ternary LLM Accelerator for Prefilling and Decoding on Edge FPGAs. [[paper](https://doi.org/10.48550/arXiv.2504.16266)]

# Evaluation

## Evaluation Metrics

<table>
<thead><tr>
<th scope="col">Metric</th>
<th scope="col">Unit</th>
<th scope="col">Preferred direction</th>
</tr></thead>
<tbody>
<tr><td colspan="3">Model Quality</td></tr>
<tr><td>Perplexity (PPL)</td><td>—</td><td>↓</td></tr>
<tr><td>Accuracy / Exact match</td><td>%</td><td>↑</td></tr>
<tr><td colspan="3">Runtime Efficiency</td></tr>
<tr><td>Time to first token (TTFT)</td><td>ms</td><td>↓</td></tr>
<tr><td>Time per output token (TPOT)</td><td>ms/token</td><td>↓</td></tr>
<tr><td>Inter-token latency (ITL)</td><td>ms</td><td>↓</td></tr>
<tr><td>End-to-end latency</td><td>ms</td><td>↓</td></tr>
<tr><td>Token throughput</td><td>tokens/s</td><td>↑</td></tr>
<tr><td>Request throughput</td><td>requests/s</td><td>↑</td></tr>
<tr><td colspan="3">Resource Consumption</td></tr>
<tr><td>Weight storage</td><td>bytes</td><td>↓</td></tr>
<tr><td>Compression ratio</td><td>×</td><td>↑</td></tr>
<tr><td>Effective bits/weight</td><td>bits/weight</td><td>↓</td></tr>
<tr><td>Peak inference memory</td><td>bytes</td><td>↓</td></tr>
<tr><td>KV-cache memory</td><td>bytes</td><td>↓</td></tr>
<tr><td>Quantization time</td><td>s</td><td>↓</td></tr>
<tr><td>Peak preparation memory</td><td>bytes</td><td>↓</td></tr>
</tbody>
</table>

## Benchmarks and Datasets

<table>
<thead><tr>
<th scope="col">Benchmark</th>
<th scope="col">Capability</th>
<th scope="col">Description</th>
<th scope="col">Code</th>
</tr></thead>
<tbody>
<tr><td colspan="4">Language Modeling Evaluation</td></tr>
<tr><td>PTB</td><td>Next-token prediction</td><td>Legacy Wall Street Journal text in a preprocessed language-modeling format.</td><td><a href="https://github.com/wojzaremba/lstm"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>WikiText-2</td><td>Next-token prediction</td><td>Wikipedia articles for next-token perplexity evaluation.</td><td><a href="https://github.com/salesforce/awd-lstm-lm"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>C4</td><td>Next-token prediction</td><td>Cleaned Common Crawl text for perplexity evaluation on web content.</td><td><a href="https://github.com/google-research/text-to-text-transfer-transformer"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td colspan="4">Task-level Evaluation</td></tr>
<tr><td>LAMBADA</td><td>Language understanding</td><td>Predict the final word from passage-level context; evaluated here by accuracy.</td><td><a href="https://github.com/EleutherAI/lm-evaluation-harness"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>BoolQ</td><td>Language understanding</td><td>Answer natural yes/no questions using a supporting passage.</td><td><a href="https://github.com/google-research-datasets/boolean-questions"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>RACE</td><td>Language understanding</td><td>Answer multiple-choice questions about passages from school examinations.</td><td><a href="https://github.com/EleutherAI/lm-evaluation-harness"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>PIQA</td><td>Commonsense reasoning</td><td>Choose the more plausible solution to an everyday physical task.</td><td><a href="https://github.com/EleutherAI/lm-evaluation-harness"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>HellaSwag</td><td>Commonsense reasoning</td><td>Select the most plausible continuation of an everyday scenario.</td><td><a href="https://github.com/EleutherAI/lm-evaluation-harness"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>WinoGrande</td><td>Commonsense reasoning</td><td>Resolve an ambiguous reference using contextual and commonsense cues.</td><td><a href="https://github.com/allenai/winogrande"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>Social IQa</td><td>Commonsense reasoning</td><td>Infer intentions, reactions, and social consequences from short scenarios.</td><td><a href="https://github.com/EleutherAI/lm-evaluation-harness"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>CommonsenseQA</td><td>Commonsense reasoning</td><td>Answer multiple-choice questions requiring everyday conceptual knowledge.</td><td><a href="https://github.com/jonathanherzig/commonsenseqa"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>COPA</td><td>Commonsense reasoning</td><td>Choose the more plausible cause or effect of a short premise.</td><td><a href="https://github.com/EleutherAI/lm-evaluation-harness"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>ARC-E</td><td>Knowledge and reasoning</td><td>Multiple-choice science questions from the ARC Easy subset.</td><td><a href="https://github.com/EleutherAI/lm-evaluation-harness"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>ARC-C</td><td>Knowledge and reasoning</td><td>Challenging multiple-choice science questions from the ARC Challenge subset.</td><td><a href="https://github.com/EleutherAI/lm-evaluation-harness"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>OpenBookQA</td><td>Knowledge and reasoning</td><td>Science questions requiring factual and commonsense knowledge.</td><td><a href="https://github.com/allenai/OpenBookQA"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>MMLU</td><td>Knowledge and reasoning</td><td>Multiple-choice questions across 57 academic and professional subjects.</td><td><a href="https://github.com/hendrycks/test"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>MMLU-Pro</td><td>Knowledge and reasoning</td><td>Harder knowledge questions with up to ten choices.</td><td><a href="https://github.com/TIGER-AI-Lab/MMLU-Pro"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>GSM8K</td><td>Mathematical and general reasoning</td><td>Grade-school word problems requiring multi-step arithmetic reasoning.</td><td><a href="https://github.com/openai/grade-school-math"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>MATH</td><td>Mathematical and general reasoning</td><td>Competition-level mathematical problem solving.</td><td><a href="https://github.com/hendrycks/math"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>BBH</td><td>Mathematical and general reasoning</td><td>23 challenging tasks covering diverse reasoning skills.</td><td><a href="https://github.com/suzgunmirac/BIG-Bench-Hard"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>HumanEval</td><td>Code generation</td><td>Generate Python functions and assess functional correctness using unit tests.</td><td><a href="https://github.com/openai/human-eval"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>MBPP</td><td>Code generation</td><td>Short Python programs evaluated with unit tests.</td><td><a href="https://github.com/google-research/google-research/tree/master/mbpp"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>IFEval</td><td>Instruction following</td><td>Check constraints on content, format, and length.</td><td><a href="https://github.com/google-research/google-research/tree/master/instruction_following_eval"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>MT-Bench</td><td>Instruction following</td><td>Model-judged response quality in multi-turn dialogue.</td><td><a href="https://github.com/lm-sys/FastChat/tree/main/fastchat/llm_judge"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>TruthfulQA</td><td>Truthfulness</td><td>Probe factual truthfulness on questions targeting common misconceptions.</td><td><a href="https://github.com/sylinrl/TruthfulQA"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td colspan="4">Long-Context Evaluation</td></tr>
<tr><td>LongBench</td><td>Long-context understanding</td><td>Bilingual long-text QA, summarization, and coding.</td><td><a href="https://github.com/THUDM/LongBench/tree/main/LongBench"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>LongBench v2</td><td>Long-context reasoning</td><td>Multiple-choice reasoning over diverse long contexts.</td><td><a href="https://github.com/THUDM/LongBench"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>ZeroSCROLLS</td><td>Long-text understanding</td><td>Zero-shot summarization, QA, and information aggregation over long inputs.</td><td><a href="https://github.com/tau-nlp/zero_scrolls"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>InfiniteBench</td><td>Extended-context understanding</td><td>Retrieval, QA, and reasoning beyond 100K tokens.</td><td><a href="https://github.com/OpenBMB/InfiniteBench"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>RULER</td><td>Long-context retrieval and reasoning</td><td>Synthetic retrieval and reasoning at varying lengths.</td><td><a href="https://github.com/NVIDIA/RULER"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>NIAH</td><td>Long-range retrieval</td><td>Retrieve inserted facts at varying lengths and depths.</td><td><a href="https://github.com/gkamradt/needle-in-a-haystack"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td colspan="4">Agentic and Tool-Use Evaluation</td></tr>
<tr><td>AgentBench</td><td>Planning and interaction</td><td>Multi-step tasks with environmental feedback.</td><td><a href="https://github.com/THUDM/AgentBench"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>BFCL</td><td>Function calling</td><td>Check function calls through structure and execution.</td><td><a href="https://github.com/ShishirPatil/gorilla/tree/main/berkeley-function-call-leaderboard"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td colspan="4">Safety Evaluation</td></tr>
<tr><td>SafetyBench</td><td>Safety understanding</td><td>Bilingual multiple-choice safety questions.</td><td><a href="https://github.com/thu-coai/SafetyBench"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>SALAD-Bench</td><td>Safety across risk categories</td><td>Safety questions across a hierarchical risk taxonomy.</td><td><a href="https://github.com/OpenSafetyLab/SALAD-BENCH"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>AdvBench</td><td>Harmful-request refusal</td><td>Harmful requests for refusal and jailbreak evaluation.</td><td><a href="https://github.com/llm-attacks/llm-attacks"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>HarmBench</td><td>Jailbreak resistance</td><td>Standardized tests of attacks and refusal robustness.</td><td><a href="https://github.com/centerforaisafety/HarmBench"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>StrongREJECT</td><td>Jailbreak resistance</td><td>Score harmful responses for specificity and usefulness.</td><td><a href="https://github.com/dsbowen/strong_reject"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
<tr><td>XSTest</td><td>Refusal calibration</td><td>Benign and unsafe prompts testing refusal calibration.</td><td><a href="https://github.com/paul-rottger/xstest"><img src="https://github.githubassets.com/favicons/favicon.svg" width="14" height="14" alt="">&nbsp;GitHub</a></td></tr>
</tbody>
</table>

## Reported Results

### Weight-Only Quantization

WikiText-2 perplexity (↓). The FP16 baseline appears in each precision group.

<details>
<summary>Approximately 4-bit</summary>

<table>
<thead><tr><th scope="col">Method</th><th scope="col">Effective bits per weight</th><th scope="col">1-7B</th><th scope="col">1-13B</th><th scope="col">1-30B</th><th scope="col">1-65B</th><th scope="col">2-7B</th><th scope="col">2-13B</th><th scope="col">2-70B</th><th scope="col">3-8B</th><th scope="col">3-70B</th></tr></thead>
<tbody>
<tr><td>FP16</td><td>-</td><td>5.68</td><td>5.09</td><td>4.1</td><td>3.53</td><td>5.47</td><td>4.88</td><td>3.32</td><td>6.14</td><td>2.9</td></tr>
<tr><td><a href="https://arxiv.org/abs/2210.17323">GPTQ</a></td><td>4</td><td>6.13</td><td>5.4</td><td>4.48</td><td>3.83</td><td>5.83</td><td>5.13</td><td>3.58</td><td>7.96</td><td>-</td></tr>
<tr><td><a href="https://arxiv.org/abs/2210.17323">GPTQ</a></td><td>4.25</td><td>5.85</td><td>5.17</td><td>4.24</td><td>3.76</td><td>5.61</td><td>4.96</td><td>3.42</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://proceedings.mlsys.org/paper_files/paper/2024/hash/42a452cbafa9dd64e9ba4aa95cc1ef21-Abstract-Conference.html">AWQ</a></td><td>4.25</td><td>5.78</td><td>5.21</td><td>4.21</td><td>3.67</td><td>5.6</td><td>4.97</td><td>3.41</td><td>6.54</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=8Wuvhh0LYW">OmniQuant</a></td><td>4.25</td><td>5.77</td><td>5.17</td><td>4.19</td><td>3.62</td><td>5.58</td><td>4.95</td><td>3.4</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://papers.nips.cc/paper_files/paper/2023/hash/0df38cd13520747e1e64e5b123a78ef8-Abstract-Conference.html">QuIP</a></td><td>4</td><td>-</td><td>-</td><td>-</td><td>-</td><td>5.72</td><td>5.29</td><td>3.53</td><td>6.50</td><td>3.40</td></tr>
<tr><td><a href="https://proceedings.mlr.press/v235/tseng24a.html">QuIP#</a></td><td>4</td><td>5.76</td><td>5.17</td><td>4.18</td><td>3.6</td><td>5.56</td><td>4.95</td><td>3.38</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://proceedings.mlr.press/v235/kim24f.html">SqueezeLLM</a></td><td>4.05</td><td>5.79</td><td>5.18</td><td>4.22</td><td>3.76</td><td>5.62</td><td>4.99</td><td>3.41</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=Q1u25ahSuy">SpQR</a></td><td>4.63-4.71</td><td>5.73</td><td>5.13</td><td>4.14</td><td>3.57</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://proceedings.mlr.press/v267/li25dn.html">GPTAQ</a></td><td>4</td><td>-</td><td>-</td><td>-</td><td>-</td><td>5.54</td><td>4.96</td><td>3.4</td><td>6.46</td><td>3.35</td></tr>
<tr><td><a href="https://doi.org/10.18653/v1/2024.emnlp-main.467">VPTQ</a></td><td>4.01-4.05</td><td>-</td><td>-</td><td>-</td><td>-</td><td>5.64</td><td>4.96</td><td>3.39</td><td>6.42</td><td>3.15</td></tr>
<tr><td><a href="https://arxiv.org/abs/2402.15319">GPTVQ</a></td><td>4.125</td><td>5.94</td><td>5.2</td><td>4.18</td><td>3.64</td><td>5.59</td><td>4.94</td><td>3.38</td><td>6.41</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=ISqx8giekS">LeanQuant</a></td><td>4.04-4.05</td><td>5.81</td><td>5.19</td><td>4.21</td><td>3.65</td><td>5.64</td><td>4.99</td><td>3.42</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=of2rhALq8l">AffineQuant</a></td><td>4.25</td><td>5.77</td><td>5.17</td><td>4.19</td><td>-</td><td>5.58</td><td>4.95</td><td>-</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://arxiv.org/abs/2410.13056">CMPQ</a></td><td>4</td><td>-</td><td>-</td><td>-</td><td>-</td><td>5.61</td><td>4.98</td><td>3.39</td><td>6.5</td><td>-</td></tr>
<tr><td><a href="https://proceedings.mlr.press/v235/zhang24j.html">LQER</a></td><td>4.25</td><td>5.89</td><td>5.2</td><td>4.24</td><td>-</td><td>5.58</td><td>4.96</td><td>3.42</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=rAcgDBdKnP">OSTQuant</a></td><td>4</td><td>5.81</td><td>5.21</td><td>4.19</td><td>-</td><td>5.64</td><td>4.94</td><td>3.41</td><td>6.53</td><td>3.19</td></tr>
</tbody>
</table>

</details>

<details>
<summary>Approximately 3-bit</summary>

<table>
<thead><tr><th scope="col">Method</th><th scope="col">Effective bits per weight</th><th scope="col">1-7B</th><th scope="col">1-13B</th><th scope="col">1-30B</th><th scope="col">1-65B</th><th scope="col">2-7B</th><th scope="col">2-13B</th><th scope="col">2-70B</th><th scope="col">3-8B</th><th scope="col">3-70B</th></tr></thead>
<tbody>
<tr><td>FP16</td><td>-</td><td>5.68</td><td>5.09</td><td>4.1</td><td>3.53</td><td>5.47</td><td>4.88</td><td>3.32</td><td>6.14</td><td>2.9</td></tr>
<tr><td><a href="https://arxiv.org/abs/2210.17323">GPTQ</a></td><td>3</td><td>8.06</td><td>6.76</td><td>5.84</td><td>5.06</td><td>8.37</td><td>6.44</td><td>4.82</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://arxiv.org/abs/2210.17323">GPTQ</a></td><td>3.25</td><td>6.55</td><td>5.47</td><td>4.83</td><td>4.55</td><td>6.29</td><td>5.31</td><td>3.88</td><td>9.58</td><td>5.25</td></tr>
<tr><td><a href="https://proceedings.mlsys.org/paper_files/paper/2024/hash/42a452cbafa9dd64e9ba4aa95cc1ef21-Abstract-Conference.html">AWQ</a></td><td>3.25</td><td>6.46</td><td>5.52</td><td>4.63</td><td>4.00</td><td>6.24</td><td>5.32</td><td>3.74</td><td>8.16</td><td>4.69</td></tr>
<tr><td><a href="https://openreview.net/forum?id=8Wuvhh0LYW">OmniQuant</a></td><td>3.25</td><td>6.15</td><td>5.44</td><td>4.56</td><td>3.94</td><td>6.03</td><td>5.28</td><td>3.78</td><td>8.27</td><td>4.99</td></tr>
<tr><td><a href="https://papers.nips.cc/paper_files/paper/2023/hash/0df38cd13520747e1e64e5b123a78ef8-Abstract-Conference.html">QuIP</a></td><td>3</td><td>-</td><td>-</td><td>-</td><td>-</td><td>6.8</td><td>5.65</td><td>3.85</td><td>7.5</td><td>-</td></tr>
<tr><td><a href="https://proceedings.mlr.press/v235/tseng24a.html">QuIP#</a></td><td>3</td><td>5.98</td><td>5.31</td><td>4.36</td><td>3.78</td><td>5.79</td><td>5.1</td><td>3.56</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://proceedings.mlr.press/v235/kim24f.html">SqueezeLLM</a></td><td>3.02</td><td>6.32</td><td>5.6</td><td>4.66</td><td>4.05</td><td>6.18</td><td>5.36</td><td>3.77</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=Q1u25ahSuy">SpQR</a></td><td>3.89-3.96</td><td>5.87</td><td>5.22</td><td>4.25</td><td>3.68</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://proceedings.mlr.press/v267/li25dn.html">GPTAQ</a></td><td>3</td><td>-</td><td>-</td><td>-</td><td>-</td><td>5.86</td><td>5.2</td><td>3.66</td><td>7.25</td><td>4.7</td></tr>
<tr><td><a href="https://doi.org/10.18653/v1/2024.emnlp-main.467">VPTQ</a></td><td>3.01-3.03</td><td>-</td><td>-</td><td>-</td><td>-</td><td>5.82</td><td>5.12</td><td>3.55</td><td>6.97</td><td>3.81</td></tr>
<tr><td><a href="https://arxiv.org/abs/2402.15319">GPTVQ</a></td><td>3.125</td><td>6.32</td><td>5.31</td><td>4.38</td><td>3.79</td><td>5.83</td><td>5.12</td><td>3.58</td><td>7</td><td>4.04</td></tr>
<tr><td><a href="https://proceedings.mlr.press/v267/huang25aa.html">SliM-LLM</a></td><td>3</td><td>6.4</td><td>5.48</td><td>4.61</td><td>3.99</td><td>6.24</td><td>5.26</td><td>3.67</td><td>7.16</td><td>4.08</td></tr>
<tr><td><a href="https://openreview.net/forum?id=ISqx8giekS">LeanQuant</a></td><td>3.02</td><td>6.34</td><td>5.6</td><td>4.71</td><td>4.08</td><td>6.19</td><td>5.4</td><td>3.8</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=of2rhALq8l">AffineQuant</a></td><td>3.25</td><td>6.14</td><td>5.45</td><td>4.59</td><td>-</td><td>6.08</td><td>5.28</td><td>-</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://doi.org/10.18653/v1/2025.acl-long.498">EfficientQAT</a></td><td>3.15</td><td>-</td><td>-</td><td>-</td><td>-</td><td>5.72</td><td>5.12</td><td>3.61</td><td>7.09</td><td>4.21</td></tr>
<tr><td><a href="https://arxiv.org/abs/2410.13056">CMPQ</a></td><td>3</td><td>-</td><td>-</td><td>-</td><td>-</td><td>6.14</td><td>5.34</td><td>3.7</td><td>7.89</td><td>-</td></tr>
</tbody>
</table>

</details>

<details>
<summary>Approximately 2-bit</summary>

<table>
<thead><tr><th scope="col">Method</th><th scope="col">Effective bits per weight</th><th scope="col">1-7B</th><th scope="col">1-13B</th><th scope="col">1-30B</th><th scope="col">1-65B</th><th scope="col">2-7B</th><th scope="col">2-13B</th><th scope="col">2-70B</th><th scope="col">3-8B</th><th scope="col">3-70B</th></tr></thead>
<tbody>
<tr><td>FP16</td><td>-</td><td>5.68</td><td>5.09</td><td>4.1</td><td>3.53</td><td>5.47</td><td>4.88</td><td>3.32</td><td>6.14</td><td>2.9</td></tr>
<tr><td><a href="https://arxiv.org/abs/2210.17323">GPTQ</a></td><td>2.25</td><td>44.01</td><td>15.6</td><td>10.92</td><td>9.51</td><td>36.77</td><td>28.14</td><td>-</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=8Wuvhh0LYW">OmniQuant</a></td><td>2</td><td>15.47</td><td>13.20</td><td>8.71</td><td>7.58</td><td>37.37</td><td>17.20</td><td>7.81</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://papers.nips.cc/paper_files/paper/2023/hash/0df38cd13520747e1e64e5b123a78ef8-Abstract-Conference.html">QuIP</a></td><td>2</td><td>29.74</td><td>12.48</td><td>11.57</td><td>7.83</td><td>27.12</td><td>10.09</td><td>6.33</td><td>84.97</td><td>13.03</td></tr>
<tr><td><a href="https://proceedings.mlr.press/v235/tseng24a.html">QuIP#</a></td><td>2</td><td>6.86</td><td>5.97</td><td>5.02</td><td>4.36</td><td>6.66</td><td>5.74</td><td>4.16</td><td>9.40</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=BifeBRhikU">PB-LLM</a></td><td>2</td><td>24.61</td><td>17.73</td><td>12.65</td><td>7.85</td><td>25.37</td><td>49.81</td><td>-</td><td>44.12</td><td>11.68</td></tr>
<tr><td><a href="https://proceedings.mlr.press/v267/li25dn.html">GPTAQ</a></td><td>2</td><td>-</td><td>-</td><td>-</td><td>-</td><td>9.02</td><td>7.72</td><td>5.18</td><td>13.4</td><td>10.7</td></tr>
<tr><td><a href="https://doi.org/10.18653/v1/2025.acl-long.498">EfficientQAT</a></td><td>2.15</td><td>-</td><td>-</td><td>-</td><td>-</td><td>7.19</td><td>6.08</td><td>4.61</td><td>9.80</td><td>6.38</td></tr>
<tr><td><a href="https://arxiv.org/abs/2402.15319">GPTVQ</a></td><td>2.125</td><td>9.64</td><td>6.58</td><td>5.63</td><td>4.91</td><td>7.18</td><td>6.07</td><td>4.44</td><td>9.94</td><td>6.59</td></tr>
<tr><td><a href="https://proceedings.mlr.press/v267/huang25aa.html">SliM-LLM</a></td><td>2</td><td>14.58</td><td>8.87</td><td>7.33</td><td>5.9</td><td>16.01</td><td>9.41</td><td>6.28</td><td>39.66</td><td>9.46</td></tr>
<tr><td><a href="https://openreview.net/forum?id=ISqx8giekS">LeanQuant</a></td><td>2.01</td><td>15.65</td><td>9.64</td><td>7.34</td><td>6.80</td><td>15.51</td><td>10.06</td><td>6.35</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=of2rhALq8l">AffineQuant</a></td><td>2.25</td><td>13.51</td><td>7.22</td><td>6.49</td><td>-</td><td>10.87</td><td>7.64</td><td>-</td><td>-</td><td>-</td></tr>
</tbody>
</table>

</details>

### Weight-Activation Quantization

WikiText-2 perplexity (↓). Both groups include the FP16/BF16 baseline.

<details>
<summary>W4A4 (including W4A4 with KV4)</summary>

<table>
<thead><tr><th scope="col">Method</th><th scope="col">Bit Width</th><th scope="col">1-7B</th><th scope="col">1-13B</th><th scope="col">1-30B</th><th scope="col">1-65B</th><th scope="col">2-7B</th><th scope="col">2-13B</th><th scope="col">2-70B</th><th scope="col">3-8B</th><th scope="col">3-70B</th></tr></thead>
<tbody>
<tr><td>FP16/BF16</td><td>-</td><td>5.68</td><td>5.09</td><td>4.10</td><td>3.53</td><td>5.47</td><td>4.88</td><td>3.31</td><td>6.14</td><td>2.86</td></tr>
<tr><td><a href="https://proceedings.mlr.press/v202/xiao23c.html">SmoothQuant</a></td><td>W4A4</td><td>22.62</td><td>33.98</td><td>109.85</td><td>88.89</td><td>83.12</td><td>29.82</td><td>26.01</td><td>2.0e2</td><td>9.60</td></tr>
<tr><td><a href="https://openreview.net/forum?id=8Wuvhh0LYW">OmniQuant</a></td><td>W4A4</td><td>11.26</td><td>10.87</td><td>10.33</td><td>9.17</td><td>14.26</td><td>12.30</td><td>11.54</td><td>1.5e2</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=of2rhALq8l">AffineQuant</a></td><td>W4A4</td><td>10.28</td><td>10.32</td><td>9.35</td><td>-</td><td>12.69</td><td>11.45</td><td>-</td><td>2.1e3</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=FIplmUWdm3">QLLM</a></td><td>W4A4</td><td>9.65</td><td>8.41</td><td>8.37</td><td>6.87</td><td>11.75</td><td>9.09</td><td>7.00</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://proceedings.mlsys.org/paper_files/paper/2024/hash/5edb57c05c81d04beb716ef1d542fe9e-Abstract-Conference.html">Atom</a></td><td>W4A4</td><td>6.16</td><td>5.46</td><td>4.54</td><td>3.89</td><td>6.03</td><td>5.27</td><td>3.68</td><td>7.57</td><td>-</td></tr>
<tr><td><a href="https://papers.nips.cc/paper_files/paper/2024/hash/9febda1c8344cc5f2d51713964864e93-Abstract-Conference.html">DuQuant</a></td><td>W4A4</td><td>6.40</td><td>5.65</td><td>4.72</td><td>4.13</td><td>6.28</td><td>5.42</td><td>3.79</td><td>8.56</td><td>4.9</td></tr>
<tr><td><a href="https://doi.org/10.1145/3770854.3780259">RUQuant</a></td><td>W4A4</td><td>6.29</td><td>5.55</td><td>4.61</td><td>-</td><td>6.17</td><td>5.35</td><td>-</td><td>8.10</td><td>-</td></tr>
<tr><td><a href="https://papers.nips.cc/paper_files/paper/2024/hash/b5b939436789f76f08b9d0da5e81af7c-Abstract-Conference.html">QuaRot</a></td><td>W4A4</td><td>6.06</td><td>5.40</td><td>4.44</td><td>-</td><td>6.10</td><td>5.40</td><td>3.79</td><td>8.16</td><td>6.66</td></tr>
<tr><td><a href="https://arxiv.org/abs/2410.05265">PrefixQuant-O1</a></td><td>W4A4(KV4)</td><td>-</td><td>-</td><td>-</td><td>-</td><td>5.93</td><td>5.24</td><td>3.62</td><td>7.26</td><td>4.16</td></tr>
<tr><td><a href="https://arxiv.org/abs/2506.15689">BASE-Q</a></td><td>W4A4(KV4)</td><td>-</td><td>-</td><td>-</td><td>-</td><td>5.85</td><td>5.19</td><td>3.59</td><td>7.12</td><td>4.06</td></tr>
<tr><td><a href="https://doi.org/10.18653/v1/2023.emnlp-main.102">OS+</a></td><td>W4A4</td><td>14.17</td><td>18.95</td><td>22.61</td><td>9.33</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://proceedings.mlr.press/v267/sun25l.html">FlatQuant</a></td><td>W4A4</td><td>-</td><td>-</td><td>-</td><td>-</td><td>5.78</td><td>5.11</td><td>3.54</td><td>6.90</td><td>3.77</td></tr>
<tr><td><a href="https://openreview.net/forum?id=ogO6DGE6FZ">SpinQuant</a></td><td>W4A4</td><td>6.12</td><td>5.39</td><td>4.55</td><td>-</td><td>5.9</td><td>5.3</td><td>3.8</td><td>7.3</td><td>5.11</td></tr>
<tr><td><a href="https://arxiv.org/abs/2310.09259">QUIK-4B</a></td><td>W4A4</td><td>-</td><td>-</td><td>-</td><td>-</td><td>5.84</td><td>5.28</td><td>3.74</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://arxiv.org/abs/2412.00648">DFRot</a></td><td>W4A4</td><td>6.30</td><td>5.58</td><td>4.78</td><td>-</td><td>6.13</td><td>5.39</td><td>3.99</td><td>7.78</td><td>4.97</td></tr>
<tr><td><a href="https://doi.org/10.18653/v1/2024.acl-long.122">LRQuant</a></td><td>W4A4</td><td>11.25</td><td>11.26</td><td>12.00</td><td>-</td><td>12.75</td><td>12.23</td><td>-</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=rAcgDBdKnP">OSTQuant</a></td><td>W4A4</td><td>6.04</td><td>5.40</td><td>4.43</td><td>-</td><td>5.60</td><td>5.14</td><td>3.57</td><td>7.24</td><td>3.97</td></tr>
<tr><td><a href="https://proceedings.iclr.cc/paper_files/paper/2026/hash/b08ac1692309611b6f1adce96e96816f-Abstract-Conference.html">SliderQuant</a></td><td>W4A4</td><td>-</td><td>-</td><td>-</td><td>-</td><td>8.34</td><td>7.62</td><td>6.87</td><td>15.47</td><td>-</td></tr>
<tr><td><a href="https://arxiv.org/abs/2405.17849">I-LLM</a></td><td>W4A4</td><td>9.1</td><td>7.99</td><td>7.24</td><td>-</td><td>10.44</td><td>9.76</td><td>-</td><td>21.19</td><td>-</td></tr>
<tr><td><a href="https://arxiv.org/abs/2509.00031">ZeroQAT</a></td><td>W4A4</td><td>11.1</td><td>10.04</td><td>-</td><td>-</td><td>12.95</td><td>10.41</td><td>-</td><td>-</td><td>-</td></tr>
</tbody>
</table>

</details>

<details>
<summary>W6A6</summary>

<table>
<thead><tr><th scope="col">Method</th><th scope="col">Bit Width</th><th scope="col">1-7B</th><th scope="col">1-13B</th><th scope="col">1-30B</th><th scope="col">1-65B</th><th scope="col">2-7B</th><th scope="col">2-13B</th><th scope="col">2-70B</th><th scope="col">3-8B</th><th scope="col">3-70B</th></tr></thead>
<tbody>
<tr><td>FP16/BF16</td><td>-</td><td>5.68</td><td>5.09</td><td>4.10</td><td>3.53</td><td>5.47</td><td>4.88</td><td>3.31</td><td>6.14</td><td>2.86</td></tr>
<tr><td><a href="https://proceedings.mlr.press/v202/xiao23c.html">SmoothQuant</a></td><td>W6A6</td><td>6.03</td><td>5.42</td><td>4.55</td><td>3.88</td><td>6.20</td><td>5.18</td><td>3.69</td><td>7.07</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=8Wuvhh0LYW">OmniQuant</a></td><td>W6A6</td><td>5.96</td><td>5.28</td><td>4.38</td><td>3.75</td><td>5.87</td><td>5.14</td><td>3.71</td><td>7.24</td><td>-</td></tr>
<tr><td><a href="https://openreview.net/forum?id=FIplmUWdm3">QLLM</a></td><td>W6A6</td><td>5.89</td><td>5.28</td><td>4.30</td><td>3.73</td><td>5.72</td><td>5.08</td><td>3.55</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://papers.nips.cc/paper_files/paper/2024/hash/9febda1c8344cc5f2d51713964864e93-Abstract-Conference.html">DuQuant</a></td><td>W6A6</td><td>5.73</td><td>5.13</td><td>4.14</td><td>3.57</td><td>5.53</td><td>4.92</td><td>3.35</td><td>6.27</td><td>-</td></tr>
<tr><td><a href="https://doi.org/10.1145/3770854.3780259">RUQuant</a></td><td>W6A6</td><td>5.71</td><td>5.12</td><td>4.13</td><td>-</td><td>5.51</td><td>4.91</td><td>-</td><td>6.25</td><td>-</td></tr>
<tr><td><a href="https://doi.org/10.18653/v1/2023.emnlp-main.102">OS+</a></td><td>W6A6</td><td>5.76</td><td>5.22</td><td>4.30</td><td>3.65</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
<tr><td><a href="https://arxiv.org/abs/2405.17849">I-LLM</a></td><td>W6A6</td><td>5.84</td><td>5.23</td><td>4.32</td><td>-</td><td>5.68</td><td>5.1</td><td>-</td><td>6.61</td><td>-</td></tr>
<tr><td><a href="https://arxiv.org/abs/2509.00031">ZeroQAT</a></td><td>W6A6</td><td>5.85</td><td>5.96</td><td>-</td><td>-</td><td>5.76</td><td>5.1</td><td>-</td><td>-</td><td>-</td></tr>
</tbody>
</table>

</details>

# Overall

## 2026

<table>
<thead><tr><th scope="col" width="11%">Venue</th><th scope="col">Paper</th><th scope="col" width="9%" align="center" title="Representation">Representation</th><th scope="col" width="9%" align="center" title="Optimization">Optimization</th><th scope="col" width="9%" align="center" title="System">System</th></tr></thead>
<tbody>
<tr><td align="center"><strong><code>ICLR</code><br><code>2026</code></strong></td><td><a href="https://proceedings.iclr.cc/paper_files/paper/2026/hash/ca9eaef07eca2a50fc626cb929617b1c-Abstract-Conference.html">AnyBCQ: Hardware Efficient Flexible Binary-Coded Quantization for Multi-Precision LLMs</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2026</code></strong></td><td><a href="https://proceedings.iclr.cc/paper_files/paper/2026/hash/0bb9b8b55b0fd61c7788a8a4ddbd3ddd-Abstract-Conference.html">Improving Block-Wise LLM Quantization by 4-bit Block-Wise Optimal Float (BOF4): Analysis and Variations</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2026</code></strong></td><td><a href="https://proceedings.iclr.cc/paper_files/paper/2026/hash/3ca380c5fe9f174a71a230478741169f-Abstract-Conference.html">SERQ: Saliency-Aware Low-Rank Error Reconstruction for LLM Quantization</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2026</code></strong></td><td><a href="https://proceedings.iclr.cc/paper_files/paper/2026/hash/b08ac1692309611b6f1adce96e96816f-Abstract-Conference.html">SliderQuant: Accurate Post-Training Quantization for LLMs</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2026</code></strong></td><td><a href="https://proceedings.iclr.cc/paper_files/paper/2026/hash/5b555804d495321df2e3208cc27f4fbc-Abstract-Conference.html">Tequila: Trapping-free Ternary Quantization for Large Language Models</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2026</code></strong></td><td><a href="https://proceedings.iclr.cc/paper_files/paper/2026/hash/dd3bd4e35cdd224ed2153a996f41077f-Abstract-Conference.html">TurboBoA: Faster and Exact Attention-aware Quantization without Backpropagation</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>KDD</code><br><code>2026</code></strong></td><td><a href="https://doi.org/10.1145/3770854.3780259">RUQuant: Towards Refining Uniform Quantization for Large Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2026</code></strong></td><td><a href="https://arxiv.org/abs/2602.04163">BPDQ: Bit-Plane Decomposition Quantization on a Variable Grid for Large Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2026</code></strong></td><td><a href="https://arxiv.org/abs/2602.10431">QTALE: Quantization-Robust Token-Adaptive Layer Execution for LLMs</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2026</code></strong></td><td><a href="https://arxiv.org/abs/2604.19157">SAW-INT4: System-Aware 4-Bit KV-Cache Quantization for Real-World LLM Serving</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2026</code></strong></td><td><a href="https://arxiv.org/abs/2604.27396">VitaLLM: A Versatile, Ultra-Compact Ternary LLM Accelerator with Dependency-Aware Scheduling</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
</tbody>
</table>

## 2025

<table>
<thead><tr><th scope="col" width="11%">Venue</th><th scope="col">Paper</th><th scope="col" width="9%" align="center" title="Representation">Representation</th><th scope="col" width="9%" align="center" title="Optimization">Optimization</th><th scope="col" width="9%" align="center" title="System">System</th></tr></thead>
<tbody>
<tr><td align="center"><strong><code>AAAI</code><br><code>2025</code></strong></td><td><a href="https://doi.org/10.1609/aaai.v39i21.34443">ASER: Activation Smoothing and Error Reconstruction for Large Language Model Quantization</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>AAAI</code><br><code>2025</code></strong></td><td><a href="https://doi.org/10.1609/aaai.v39i24.34773">QJL: 1-Bit Quantized JL Transform for KV Cache Quantization with Zero Overhead</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>AAAI</code><br><code>2025</code></strong></td><td><a href="https://doi.org/10.1609/aaai.v39i17.33990">RILQ: Rank-Insensitive LoRA-Based Quantization Error Compensation for Boosting 2-Bit Large Language Model Accuracy</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>ACL</code><br><code>2025</code></strong></td><td><a href="https://doi.org/10.18653/v1/2025.acl-long.498">EfficientQAT: Efficient Quantization-Aware Training for Large Language Models</a> <a href="https://github.com/OpenGVLab/EfficientQAT">[code]</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>ACL</code><br><code>2025</code></strong></td><td><a href="https://doi.org/10.18653/v1/2025.acl-long.99">L4Q: Parameter Efficient Quantization-Aware Fine-Tuning on Large Language Models</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>DATE</code><br><code>2025</code></strong></td><td><a href="https://doi.org/10.23919/DATE64628.2025.10993129">FineQ: Software-Hardware Co-Design for Low-Bit Fine-Grained Mixed-Precision Quantization of LLMs</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>EMNLP</code><br><code>2025</code></strong></td><td><a href="https://doi.org/10.18653/v1/2025.emnlp-main.1799">AMQ: Enabling AutoML for Mixed-precision Weight-Only Quantization of Large Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>HPCA</code><br><code>2025</code></strong></td><td><a href="https://doi.org/10.1109/HPCA61900.2025.00084">BitMoD: Bit-serial Mixture-of-Datatype LLM Acceleration</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2025</code></strong></td><td><a href="https://openreview.net/forum?id=lBntjGbyv0">BitStack: Any-Size Compression of Large Language Models in Variable Memory Environments</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2025</code></strong></td><td><a href="https://openreview.net/forum?id=XfKSDgqIRj">COAT: Compressing Optimizer states and Activations for Memory-Efficient FP8 Training</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2025</code></strong></td><td><a href="https://openreview.net/forum?id=rAcgDBdKnP">OSTQuant: Refining Large Language Model Quantization with Orthogonal and Scaling Transformations for Better Distribution Fitting</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2025</code></strong></td><td><a href="https://openreview.net/forum?id=LB5cKhgOTu">QERA: an Analytical Framework for Quantization Error Reconstruction</a> <a href="https://github.com/ChengZhang-98/QERA">[code]</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2025</code></strong></td><td><a href="https://openreview.net/forum?id=ogO6DGE6FZ">SpinQuant: LLM Quantization with Learned Rotations</a> <a href="https://github.com/facebookresearch/SpinQuant">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2025</code></strong></td><td><a href="https://openreview.net/forum?id=TJo6aQb7mK">Surprising Effectiveness of pretraining Ternary Language Model at Scale</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2025</code></strong></td><td><a href="https://proceedings.mlr.press/v267/jang25c.html">BlockDialect: Block-wise Fine-grained Mixed Format Quantization for Energy-Efficient LLM Inference</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2025</code></strong></td><td><a href="https://proceedings.mlr.press/v267/kim25j.html">BoA: Attention-aware Post-training Quantization without Backpropagation</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2025</code></strong></td><td><a href="https://proceedings.mlr.press/v267/sun25l.html">FlatQuant: Flatness Matters for LLM Quantization</a> <a href="https://github.com/ruikangliu/FlatQuant">[code]</a></td><td align="center">—</td><td align="center">—</td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2025</code></strong></td><td><a href="https://proceedings.mlr.press/v267/li25dn.html">GPTAQ: Efficient Finetuning-Free Quantization for Asymmetric Calibration</a> <a href="https://github.com/Intelligent-Computing-Lab-Panda/GPTAQ">[code]</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2025</code></strong></td><td><a href="https://proceedings.mlr.press/v267/kim25d.html">GuidedQuant: Large Language Model Quantization via Exploiting End Loss Guidance</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2025</code></strong></td><td><a href="https://proceedings.mlr.press/v267/wang25ae.html">Optimizing Large Language Model Training Using FP4 Quantization</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2025</code></strong></td><td><a href="https://proceedings.mlr.press/v267/saxena25b.html">ResQ: Mixed-Precision Quantization of Large Language Models with Low-Rank Residuals</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2025</code></strong></td><td><a href="https://proceedings.mlr.press/v267/huang25aa.html">SliM-LLM: Salience-Driven Mixed-Precision Quantization for Large Language Models</a> <a href="https://github.com/Aaronhuang-778/SliM-LLM">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2025</code></strong></td><td><a href="https://proceedings.mlr.press/v267/mozaffari25a.html">SLiM: One-shot Quantization and Sparsity with Low-rank Approximation for LLM Weight Compression</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>KDD</code><br><code>2025</code></strong></td><td><a href="https://doi.org/10.1145/3690624.3709287">SEPTQ: A Simple and Effective Post-Training Quantization Paradigm for Large Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>MLSys</code><br><code>2025</code></strong></td><td><a href="https://openreview.net/forum?id=1FfmStySS1">QServe: W4A8KV4 Quantization and System Co-design for Efficient LLM Serving</a> <a href="https://github.com/mit-han-lab/omniserve">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>NeurIPS</code><br><code>2025</code></strong></td><td><a href="https://papers.nips.cc/paper_files/paper/2025/hash/d40d7cbe7210f8a13ea0149eeae9c6de-Abstract-Conference.html">DartQuant: Efficient Rotational Distribution Calibration for LLM Quantization</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>NeurIPS</code><br><code>2025</code></strong></td><td><a href="https://papers.nips.cc/paper_files/paper/2025/hash/3e11872d3bc9bfba34e1752fef87639c-Abstract-Conference.html">Quartet: Native FP4 Training Can Be Optimal for Large Language Models</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>PPoPP</code><br><code>2025</code></strong></td><td><a href="https://doi.org/10.1145/3710848.3710871">MARLIN: Mixed-Precision Auto-Regressive Parallel Inference on Large Language Models</a> <a href="https://github.com/IST-DASLab/marlin">[code]</a></td><td align="center">—</td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2025</code></strong></td><td><a href="https://arxiv.org/abs/2506.15689">BASE-Q: Bias and Asymmetric Scaling Enhanced Rotational Quantization for Large Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2025</code></strong></td><td><a href="https://arxiv.org/abs/2512.02901">Fairy2i: Training Complex LLMs from Real LLMs with All Parameters in {± 1, ± i}</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2025</code></strong></td><td><a href="https://arxiv.org/abs/2508.04405">FlexQ: Efficient Post-training INT6 Quantization for LLM Serving via Algorithm-System Co-Design</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2025</code></strong></td><td><a href="https://arxiv.org/abs/2508.05571">iFairy: the First 2-bit Complex LLM with All Parameters in {±1, ± i}</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2025</code></strong></td><td><a href="https://arxiv.org/abs/2504.16266">TeLLMe: An Energy-Efficient Ternary LLM Accelerator for Prefilling and Decoding on Edge FPGAs</a></td><td align="center">—</td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2025</code></strong></td><td><a href="https://arxiv.org/abs/2502.16473">TerEffic: Highly Efficient Ternary LLM Inference on FPGA</a></td><td align="center">—</td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
</tbody>
</table>

## 2024

<table>
<thead><tr><th scope="col" width="11%">Venue</th><th scope="col">Paper</th><th scope="col" width="9%" align="center" title="Representation">Representation</th><th scope="col" width="9%" align="center" title="Optimization">Optimization</th><th scope="col" width="9%" align="center" title="System">System</th></tr></thead>
<tbody>
<tr><td align="center"><strong><code>AAAI</code><br><code>2024</code></strong></td><td><a href="https://doi.org/10.1609/aaai.v38i17.29908">Exploring Post-training Quantization in LLMs from Comprehensive Study to Low Rank Compensation</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>ACL</code><br><code>2024</code></strong></td><td><a href="https://doi.org/10.18653/v1/2024.acl-long.7">BitDistiller: Unleashing the Potential of Sub-4-Bit LLMs via Self-Distillation</a> <a href="https://github.com/OpenBitSys/BitDistiller">[code]</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>ACL</code><br><code>2024</code></strong></td><td><a href="https://doi.org/10.18653/v1/2024.acl-long.122">LRQuant: Learnable and Robust Post-Training Quantization for Large Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>DAC</code><br><code>2024</code></strong></td><td><a href="https://doi.org/10.1145/3649329.3658498">APTQ: Attention-aware Post-Training Mixed-Precision Quantization for Large Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>EMNLP</code><br><code>2024</code></strong></td><td><a href="https://doi.org/10.18653/v1/2024.emnlp-main.467">VPTQ: Extreme Low-bit Vector Post-Training Quantization for Large Language Models</a> <a href="https://github.com/microsoft/VPTQ">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code title="Findings of ACL">ACL</code><br><code>Findings&nbsp;2024</code></strong></td><td><a href="https://doi.org/10.18653/v1/2024.findings-acl.3">AFPQ: Asymmetric Floating Point Quantization for LLMs</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code title="Findings of ACL">ACL</code><br><code>Findings&nbsp;2024</code></strong></td><td><a href="https://doi.org/10.18653/v1/2024.findings-acl.26">LLM-QAT: Data-Free Quantization Aware Training for Large Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code title="Findings of EMNLP">EMNLP</code><br><code>Findings&nbsp;2024</code></strong></td><td><a href="https://doi.org/10.18653/v1/2024.findings-emnlp.724">Fast Matrix Multiplications for Lookup Table-Quantized LLMs</a></td><td align="center">—</td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>FPGA</code><br><code>2024</code></strong></td><td><a href="https://doi.org/10.1145/3626202.3637562">FlightLLM: Efficient Large Language Model Inference with a Complete Mapping Flow on FPGAs</a></td><td align="center">—</td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2024</code></strong></td><td><a href="https://openreview.net/forum?id=gLARhFLE0F">LUT-GEMM: Quantized Matrix Multiplication based on LUTs for Efficient Inference in Large-Scale Generative Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2024</code></strong></td><td><a href="https://openreview.net/forum?id=8Wuvhh0LYW">OmniQuant: Omnidirectionally Calibrated Quantization for Large Language Models</a> <a href="https://github.com/OpenGVLab/OmniQuant">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2024</code></strong></td><td><a href="https://openreview.net/forum?id=BifeBRhikU">PB-LLM: Partially Binarized Large Language Models</a> <a href="https://github.com/hahnyuan/PB-LLM">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2024</code></strong></td><td><a href="https://openreview.net/forum?id=FIplmUWdm3">QLLM: Accurate and Efficient Low-Bitwidth Quantization for Large Language Models</a> <a href="https://github.com/ModelTC/QLLM">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICLR</code><br><code>2024</code></strong></td><td><a href="https://openreview.net/forum?id=Q1u25ahSuy">SpQR: A Sparse-Quantized Representation for Near-Lossless LLM Weight Compression</a> <a href="https://github.com/Vahe1994/SpQR">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2024</code></strong></td><td><a href="https://proceedings.mlr.press/v235/park24e.html">Any-Precision LLM: Low-Cost Deployment of Multiple, Different-Sized LLMs</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2024</code></strong></td><td><a href="https://proceedings.mlr.press/v235/huang24q.html">BiLLM: Pushing the Limit of Post-Training Quantization for LLMs</a> <a href="https://github.com/Aaronhuang-778/BiLLM">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2024</code></strong></td><td><a href="https://proceedings.mlr.press/v235/egiazarian24a.html">Extreme Compression of Large Language Models via Additive Quantization</a> <a href="https://github.com/Vahe1994/AQLM">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2024</code></strong></td><td><a href="https://proceedings.mlr.press/v235/liu24bz.html">KIVI: A Tuning-Free Asymmetric 2bit Quantization for KV Cache</a> <a href="https://github.com/jy-yuan/KIVI">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2024</code></strong></td><td><a href="https://proceedings.mlr.press/v235/zhang24j.html">LQER: Low-Rank Quantization Error Reconstruction for LLMs</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2024</code></strong></td><td><a href="https://proceedings.mlr.press/v235/tseng24a.html">QuIP#: Even Better LLM Quantization with Hadamard Incoherence and Lattice Codebooks</a> <a href="https://github.com/Cornell-RelaxML/quip-sharp">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2024</code></strong></td><td><a href="https://proceedings.mlr.press/v235/kim24f.html">SqueezeLLM: Dense-and-Sparse Quantization</a> <a href="https://github.com/SqueezeAILab/SqueezeLLM">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>MLSys</code><br><code>2024</code></strong></td><td><a href="https://proceedings.mlsys.org/paper_files/paper/2024/hash/5edb57c05c81d04beb716ef1d542fe9e-Abstract-Conference.html">Atom: Low-Bit Quantization for Efficient and Accurate LLM Serving</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>MLSys</code><br><code>2024</code></strong></td><td><a href="https://proceedings.mlsys.org/paper_files/paper/2024/hash/42a452cbafa9dd64e9ba4aa95cc1ef21-Abstract-Conference.html">AWQ: Activation-aware Weight Quantization for On-Device LLM Compression and Acceleration</a> <a href="https://github.com/mit-han-lab/llm-awq">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>NeurIPS</code><br><code>2024</code></strong></td><td><a href="https://papers.nips.cc/paper_files/paper/2024/hash/a20e8451ffb07ad25282c21945ad4f19-Abstract-Conference.html">Compressing Large Language Models using Low Rank and Low Precision Decomposition</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>NeurIPS</code><br><code>2024</code></strong></td><td><a href="https://papers.nips.cc/paper_files/paper/2024/hash/9febda1c8344cc5f2d51713964864e93-Abstract-Conference.html">DuQuant: Distributing Outliers via Dual Transformation Makes Stronger Quantized LLMs</a> <a href="https://github.com/Hsu1023/DuQuant">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>NeurIPS</code><br><code>2024</code></strong></td><td><a href="https://papers.nips.cc/paper_files/paper/2024/hash/028fcbcf85435d39a40c4d61b42c99a4-Abstract-Conference.html">KVQuant: Towards 10 Million Context Length LLM Inference with KV Cache Quantization</a> <a href="https://github.com/SqueezeAILab/KVQuant">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>NeurIPS</code><br><code>2024</code></strong></td><td><a href="https://papers.nips.cc/paper_files/paper/2024/hash/7a7a3f53faafc0161be0fcb57e5fa078-Abstract-Conference.html">OneBit: Towards Extremely Low-bit Large Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>NeurIPS</code><br><code>2024</code></strong></td><td><a href="https://papers.nips.cc/paper_files/paper/2024/hash/6de2e84b8da47bb2eb5e2ac96c63d2b0-Abstract-Conference.html">QTIP: Quantization with Trellises and Incoherence Processing</a> <a href="https://github.com/Cornell-RelaxML/qtip">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>NeurIPS</code><br><code>2024</code></strong></td><td><a href="https://papers.nips.cc/paper_files/paper/2024/hash/b5b939436789f76f08b9d0da5e81af7c-Abstract-Conference.html">QuaRot: Outlier-Free 4-Bit Inference in Rotated LLMs</a> <a href="https://github.com/spcl/QuaRot">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>NeurIPS</code><br><code>2024</code></strong></td><td><a href="https://papers.nips.cc/paper_files/paper/2024/hash/2c30a37c75f062e0bf79297c73db8c6c-Abstract-Conference.html">ShiftAddLLM: Accelerating Pretrained LLMs via Post-Training Multiplication-Less Reparameterization</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>NeurIPS</code><br><code>2024</code></strong></td><td><a href="https://papers.nips.cc/paper_files/paper/2024/hash/7e57131fdeb815764434b65162c88895-Abstract-Conference.html">ZipCache: Accurate and Efficient KV Cache Quantization with Salient Token Identification</a> <a href="https://github.com/ThisisBillhe/ZipCache">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2024</code></strong></td><td><a href="https://arxiv.org/abs/2410.13056">Channel-Wise Mixed-Precision Quantization for Large Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2024</code></strong></td><td><a href="https://arxiv.org/abs/2412.00648">DFRot: Achieving Outlier-Free and Massive Activation-Free for Rotated LLMs with Refined Rotation</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2024</code></strong></td><td><a href="https://arxiv.org/abs/2403.05527">GEAR: An Efficient KV Cache Compression Recipe for Near-Lossless Generative Inference of LLM</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2024</code></strong></td><td><a href="https://arxiv.org/abs/2402.15319">GPTVQ: The Blessing of Dimensionality for LLM Quantization</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2024</code></strong></td><td><a href="https://arxiv.org/abs/2405.20973">LCQ: Low-Rank Codebook based Quantization for Large Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2024</code></strong></td><td><a href="https://arxiv.org/abs/2406.06385">Low-Rank Quantization-Aware Training for LLMs</a> <a href="https://github.com/Qualcomm-AI-research/lr-qat">[code]</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2024</code></strong></td><td><a href="https://arxiv.org/abs/2408.06003">LUT Tensor Core: Lookup Table Enables Efficient Low-Bit LLM Inference Acceleration</a></td><td align="center">—</td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2024</code></strong></td><td><a href="https://arxiv.org/abs/2411.16158">MixPE: Quantization and Hardware Co-design for Efficient LLM Inference</a></td><td align="center">—</td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2024</code></strong></td><td><a href="https://arxiv.org/abs/2402.18096">No Token Left Behind: Reliable KV Cache Compression via Importance-Aware Mixed Precision Quantization</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2024</code></strong></td><td><a href="https://arxiv.org/abs/2406.18832">OutlierTune: Efficient Channel-Wise Quantization for Large Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2024</code></strong></td><td><a href="https://arxiv.org/abs/2410.05265">PrefixQuant: Static Quantization Beats Dynamic through Prefixed Outliers in LLMs</a> <a href="https://github.com/ChenMnZ/PrefixQuant">[code]</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2024</code></strong></td><td><a href="https://arxiv.org/abs/2406.07177">TernaryLLM: Ternarized Large Language Model</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2024</code></strong></td><td><a href="https://arxiv.org/abs/2402.17764">The Era of 1-bit LLMs: All Large Language Models are in 1.58 Bits</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
</tbody>
</table>

## 2023

<table>
<thead><tr><th scope="col" width="11%">Venue</th><th scope="col">Paper</th><th scope="col" width="9%" align="center" title="Representation">Representation</th><th scope="col" width="9%" align="center" title="Optimization">Optimization</th><th scope="col" width="9%" align="center" title="System">System</th></tr></thead>
<tbody>
<tr><td align="center"><strong><code>—</code><br><code>2023</code></strong></td><td><a href="https://dropbox.github.io/hqq_blog/">Half-Quadratic Quantization of Large Machine Learning Models</a> <a href="https://github.com/dropbox/hqq">[code]</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>EMNLP</code><br><code>2023</code></strong></td><td><a href="https://doi.org/10.18653/v1/2023.emnlp-main.39">LLM-FP4: 4-Bit Floating-Point Quantized Transformers</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>EMNLP</code><br><code>2023</code></strong></td><td><a href="https://doi.org/10.18653/v1/2023.emnlp-main.102">Outlier Suppression+: Accurate quantization of large language models by equivalent and effective shifting and scaling</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>ICML</code><br><code>2023</code></strong></td><td><a href="https://proceedings.mlr.press/v202/xiao23c.html">SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models</a> <a href="https://github.com/mit-han-lab/smoothquant">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>NeurIPS</code><br><code>2023</code></strong></td><td><a href="https://papers.nips.cc/paper_files/paper/2023/hash/0df38cd13520747e1e64e5b123a78ef8-Abstract-Conference.html">QuIP: 2-Bit Quantization of Large Language Models With Guarantees</a> <a href="https://github.com/Cornell-RelaxML/QuIP">[code]</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2023</code></strong></td><td><a href="https://arxiv.org/abs/2310.11453">BitNet: Scaling 1-bit Transformers for Large Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2023</code></strong></td><td><a href="https://arxiv.org/abs/2308.09723">FineQuant: Unlocking Efficiency with Fine-Grained Weight-Only Quantization for LLMs</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2023</code></strong></td><td><a href="https://arxiv.org/abs/2310.18313">FP8-LM: Training FP8 Large Language Models</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2023</code></strong></td><td><a href="https://arxiv.org/abs/2310.10537">Microscaling Data Formats for Deep Learning</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2023</code></strong></td><td><a href="https://arxiv.org/abs/2306.06965">NF4 Isn&#x27;t Information Theoretically Optimal (and that&#x27;s Good)</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center">—</td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2023</code></strong></td><td><a href="https://arxiv.org/abs/2304.01089">RPTQ: Reorder-based Post-training Quantization for Large Language Models</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2023</code></strong></td><td><a href="https://arxiv.org/abs/2309.17224">Training and inference of large language models using 8-bit floating point</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
</tbody>
</table>

## 2022

<table>
<thead><tr><th scope="col" width="11%">Venue</th><th scope="col">Paper</th><th scope="col" width="9%" align="center" title="Representation">Representation</th><th scope="col" width="9%" align="center" title="Optimization">Optimization</th><th scope="col" width="9%" align="center" title="System">System</th></tr></thead>
<tbody>
<tr><td align="center"><strong><code>NeurIPS</code><br><code>2022</code></strong></td><td><a href="https://papers.nips.cc/paper_files/paper/2022/hash/adf7fa39d65e2983d724ff7da57f00ac-Abstract-Conference.html">ZeroQuant: Efficient and Affordable Post-Training Quantization for Large-Scale Transformers</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2022</code></strong></td><td><a href="https://arxiv.org/abs/2208.07339">LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale</a></td><td align="center"><img src="assets/perspective-marker-representation.png" width="16" height="16" alt="Representation" title="Representation"></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
<tr><td align="center"><strong><code>arXiv</code><br><code>2022</code></strong></td><td><a href="https://arxiv.org/abs/2210.17323">GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers</a> <a href="https://github.com/IST-DASLab/gptq">[code]</a></td><td align="center">—</td><td align="center"><img src="assets/perspective-marker-optimization.png" width="16" height="16" alt="Optimization" title="Optimization"></td><td align="center"><img src="assets/perspective-marker-system.png" width="16" height="16" alt="System" title="System"></td></tr>
</tbody>
</table>

# BibTeX

```bibtex
@article{llmquantizationsurvey,
  author       = {Haotian Gao and
                  Feng Zhang and
                  Changya Li and
                  Guanghua Yu and
                  Yutong Tian and
                  Xiaotong Zhang and
                  Hong Yu and
                  Han Liu},
  title        = {A Survey of Large Language Model Quantization: Representation, Optimization, System, Evaluation, Application and Frontier},
  journal      = {arXiv},
  volume       = {abs/2612.04985},
  year         = {2026},
  url          = {https://doi.org/10.48550/arXiv.2612.04985}
}
```
