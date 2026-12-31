---
permalink: /
layout: splash
title: "Wei Li — Research"
author_profile: false
excerpt: "Principal Research Scientist at Huawei, leading multimodal generation post-training. Research in visual generation, reinforcement learning and efficient foundation models."
redirect_from:
  - /about/
  - /about.html
---

<link rel="stylesheet" href="/assets/css/wei-home.css">

<div class="vl-home" id="about">

<section class="vl-hero" aria-labelledby="vl-name">
<div class="vl-intro">
<div class="vl-eyebrow"><span class="vl-dot"></span> RESEARCH · ENGINEERING · IMPACT</div>
<h1 id="vl-name">Wei Li <span lang="zh-CN">李卫</span></h1>
<p class="vl-position">Principal Research Scientist<br><strong>Multimodal Generation Post-Training Team Lead</strong></p>
<p class="vl-affiliation">Huawei Foundation Model Department · Shanghai, China</p>
<p class="vl-mission">Building efficient, aligned and practical generative AI.</p>
<p class="vl-lead">I lead research on multimodal generation post-training, reinforcement learning and efficient foundation models. My goal is to bridge advances in generative AI with practical, resource-constrained applications.</p>
<div class="vl-link-row"><a class="vl-primary" href="https://scholar.google.com/citations?user=_0DYhbcAAAAJ&amp;hl=en">Google Scholar ↗</a><a href="https://github.com/WeiLi-THU">GitHub ↗</a><a href="https://orcid.org/0009-0004-3136-1105">ORCID ↗</a><a href="mailto:l-w16@tsinghua.org.cn">Email</a></div>
</div>
<div class="vl-photo-panel"><img src="/images/profile.png" alt="Wei Li" width="230" height="230" fetchpriority="high"><div class="vl-photo-caption">Wei Li · Research Scientist</div></div>
</section>

<div class="vl-stats" aria-label="Research highlights">
<div><strong>1,835</strong><span>Citations</span></div><div><strong>18</strong><span>h-index</span></div><div><strong>20+</strong><span>Publications</span></div><div><strong>30+</strong><span>Patents</span></div>
</div>
<p class="vl-stat-note">Citation metrics: <a href="https://scholar.google.com/citations?user=_0DYhbcAAAAJ&amp;hl=en">Google Scholar</a>, snapshot on 28 December 2026.</p>

<section id="research" class="vl-section">
<div class="vl-section-title"><div><span class="vl-kicker">01 / RESEARCH</span><h2>Research Focus</h2></div><p>From learning objectives to efficient real-world systems.</p></div>
<div class="vl-research-grid">
<article><span class="vl-topic-number">01</span><h3>Visual Generation &amp; Alignment</h3><p>Reinforcement learning for image generation and editing, reward modeling, preference optimization and generative restoration.</p><div class="vl-topic-links"><a href="#paper-dspo">DSPO</a><a href="#paper-realsr">RealSR-R1</a><a href="#paper-allosr">AlloSR²</a></div></article>
<article><span class="vl-topic-number">02</span><h3>Efficient Foundation Models</h3><p>Knowledge distillation, quantization and efficient decoding for language and visual foundation models.</p><div class="vl-topic-links"><a href="#paper-escot">E-SCOT</a><a href="#paper-cbq">CBQ</a><a href="#paper-radar">RadAR</a></div></article>
<article><span class="vl-topic-number">03</span><h3>On-device Intelligence</h3><p>Latency-aware architectures, compact visual models and intelligent imaging for resource-constrained devices.</p><div class="vl-topic-links"><a href="#paper-lipt">LIPT</a><a href="#paper-dckd">DCKD</a><a href="#paper-mipkd">MiPKD</a></div></article>
</div>
</section>

<section id="selected-publications" class="vl-section">
<div class="vl-section-title"><div><span class="vl-kicker">02 / PUBLICATIONS</span><h2>Featured Research</h2></div><a class="vl-section-link" href="https://scholar.google.com/citations?user=_0DYhbcAAAAJ&amp;hl=en">Full publication list ↗</a></div>
<div class="vl-feature-grid">
<article id="paper-dspo" class="vl-paper vl-feature">
<div class="vl-paper-image"><img src="/images/DSPO.png" alt="DSPO teaser for real-world image super-resolution" loading="lazy" decoding="async"></div>
<div class="vl-paper-content">
<div class="vl-paper-meta"><span class="vl-venue">ACM Multimedia 2026</span><span class="vl-category">Visual generation &amp; alignment</span></div>
<h3>DSPO: Direct Semantic Preference Optimization for Real-World Image Super-Resolution</h3>
<p class="vl-authors">Miaomiao Cai<sup>*</sup>, Simiao Li<sup>*</sup>, <strong>Wei Li</strong><sup>&dagger;</sup>, Xudong Huang, Hanting Chen, Jie Hu, Yunhe Wang<sup>&dagger;</sup></p>
<p class="vl-role">Equal contribution (*) · Corresponding authors (†)</p>
<p class="vl-description">Preference optimization for realistic restoration using semantic feedback.</p>
<div class="vl-paper-links"><a href="https://dl.acm.org/doi/epdf/10.1145/3767308.3835421">Paper<span aria-hidden="true"> ↗</span></a></div>
<details class="vl-bib"><summary>BibTeX</summary><pre><code>@inproceedings&#123;cai2026dspo,
  title = &#123;&#123;DSPO&#125;: Direct Semantic Preference Optimization for Real-World Image Super-Resolution&#125;,
  author = &#123;Cai, Miaomiao and Li, Simiao and Li, Wei and Huang, Xudong and Chen, Hanting and Hu, Jie and Wang, Yunhe&#125;,
  booktitle = &#123;Proceedings of the 34th ACM International Conference on Multimedia&#125;,
  year = &#123;2026&#125;,
  pages = &#123;95--104&#125;,
  doi = &#123;10.1145/3767308.3835421&#125;,
  url = &#123;https://doi.org/10.1145/3767308.3835421&#125;
&#125;</code></pre></details>
</div>
</article>
<article id="paper-realsr" class="vl-paper vl-feature vl-no-media">

<div class="vl-paper-content">
<div class="vl-paper-meta"><span class="vl-venue">arXiv 2025 · preprint</span><span class="vl-category">Visual generation &amp; alignment</span></div>
<h3>RealSR-R1: Reinforcement Learning for Real-World Image Super-Resolution with Vision-Language Chain-of-Thought</h3>
<p class="vl-authors">Junbo Qiao, Miaomiao Cai, <strong>Wei Li</strong>, Xudong Huang, Jie Hu, Xinghao Chen, Shaohui Lin, Hongkai Xiong</p>

<p class="vl-description">Vision-language reasoning and GRPO with multiple rewards for real-world restoration.</p>
<div class="vl-paper-links"><a href="https://arxiv.org/abs/2506.16796v4">Preprint<span aria-hidden="true"> ↗</span></a></div>
<details class="vl-bib"><summary>BibTeX</summary><pre><code>@article&#123;qiao2025realsr,
  title=&#123;RealSR-R1: Reinforcement Learning for Real-World Image Super-Resolution with Vision-Language Chain-of-Thought&#125;,
  author=&#123;Qiao, Junbo and Cai, Miaomiao and Li, Wei and Huang, Xudong and Hu, Jie and Chen, Xinghao and Lin, Shaohui and Xiong, Hongkai&#125;,
  journal=&#123;arXiv preprint arXiv:2506.16796&#125;,
  year=&#123;2025&#125;
&#125;</code></pre></details>
</div>
</article>
<article id="paper-allosr" class="vl-paper vl-feature">
<div class="vl-paper-image"><img src="/images/AlloSR.png" alt="AlloSR² teaser for one-step super-resolution" loading="lazy" decoding="async"></div>
<div class="vl-paper-content">
<div class="vl-paper-meta"><span class="vl-venue">ECCV 2026</span><span class="vl-category">Visual generation &amp; alignment</span></div>
<h3>AlloSR<sup>2</sup>: Rectifying One-Step Super-Resolution to Stay Real via Allomorphic Generative Flows</h3>
<p class="vl-authors">Zihan Wang<sup>*</sup>, Xudong Huang<sup>*</sup>, Junbo Qiao, <strong>Wei Li</strong><sup>&dagger;</sup>, Jie Hu, Xinghao Chen, Shaohui Lin<sup>&dagger;</sup></p>
<p class="vl-role">Equal contribution (*) · Corresponding authors (†)</p>
<p class="vl-description">One-step generative restoration that balances reconstruction fidelity and realism.</p>
<div class="vl-paper-links"><a href="https://doi.org/10.1007/978-3-032-37271-0_32">Paper<span aria-hidden="true"> ↗</span></a><a href="https://arxiv.org/abs/2604.19238">Preprint<span aria-hidden="true"> ↗</span></a></div>
<details class="vl-bib"><summary>BibTeX</summary><pre><code>@inproceedings&#123;wang2026allosr,
  title = &#123;&#123;AlloSR&#125;$^2$: Rectifying One-Step Super-Resolution to Stay Real via Allomorphic Generative Flows&#125;,
  author = &#123;Wang, Zihan and Huang, Xudong and Qiao, Junbo and Li, Wei and Hu, Jie and Chen, Xinghao and Lin, Shaohui&#125;,
  booktitle = &#123;European Conference on Computer Vision (ECCV)&#125;,
  year = &#123;2026&#125;,
  volume = &#123;17013&#125;,
  pages = &#123;585--602&#125;,
  doi = &#123;10.1007/978-3-032-37271-0_32&#125;,
  url = &#123;https://doi.org/10.1007/978-3-032-37271-0_32&#125;
&#125;</code></pre></details>
</div>
</article>
<article id="paper-escot" class="vl-paper vl-feature">
<div class="vl-paper-image"><img src="/images/ES-COT.png" alt="E-SCOT Teaser for Cross-Tokenizer Knowledge Distillation" loading="lazy" decoding="async"></div>
<div class="vl-paper-content">
<div class="vl-paper-meta"><span class="vl-venue">ICML 2026</span><span class="vl-category">Efficient foundation models</span></div>
<h3>Entropy-aware Span-Constrained Optimal Transport for Robust Cross-Tokenizer Knowledge Distillation</h3>
<p class="vl-authors">Zhi-Ping Liu, Simiao Li, <strong>Wei Li</strong>, Hanting Chen, Jie Hu, Hua-Lei Yin, Xinghao Chen</p>
<p class="vl-role">Project leader</p>
<p class="vl-description">Entropy-adaptive cross-tokenizer distillation via sparse optimal transport.</p>
<div class="vl-paper-links"><a href="https://proceedings.mlr.press/v306/liu26bw.html">Paper<span aria-hidden="true"> ↗</span></a><a href="https://openreview.net/pdf?id=ci0YXenfYe">PDF<span aria-hidden="true"> ↗</span></a></div>
<details class="vl-bib"><summary>BibTeX</summary><pre><code>@inproceedings&#123;liu2026entropy,
  title=&#123;Entropy-aware Span-Constrained Optimal Transport for Robust Cross-Tokenizer Knowledge Distillation&#125;,
  author=&#123;Liu, Zhi-Ping and Li, Simiao and Li, Wei and Chen, Hanting and Hu, Jie and Yin, Hua-Lei and Chen, Xinghao&#125;,
  booktitle=&#123;Proceedings of the 43rd International Conference on Machine Learning&#125;,
  year=&#123;2026&#125;,
  volume=&#123;306&#125;,
  pages=&#123;77188--77201&#125;,
  url=&#123;https://proceedings.mlr.press/v306/liu26bw.html&#125;
&#125;</code></pre></details>
</div>
</article>
<article id="paper-radar" class="vl-paper vl-feature vl-no-media">

<div class="vl-paper-content">
<div class="vl-paper-meta"><span class="vl-venue">ACM Multimedia 2026</span><span class="vl-category">Efficient foundation models</span></div>
<h3>RadAR: Accelerating Autoregressive Visual Generation with Radial Decoding</h3>
<p class="vl-authors">Siyang Wang, Hanting Li, <strong>Wei Li</strong>, Jie Hu, Xinghao Chen, Jie Huang, Feng Zhao</p>

<p class="vl-description">Parallelizable radial decoding for autoregressive visual generation.</p>
<div class="vl-paper-links"><a href="https://doi.org/10.1145/3767308.3835138">Paper<span aria-hidden="true"> ↗</span></a></div>
<details class="vl-bib"><summary>BibTeX</summary><pre><code>@inproceedings&#123;wang2026radar,
  title=&#123;RadAR: Accelerating Autoregressive Visual Generation with Radial Decoding&#125;,
  author=&#123;Wang, Siyang and Li, Hanting and Li, Wei and Hu, Jie and Chen, Xinghao and Huang, Jie and Zhao, Feng&#125;,
  booktitle=&#123;Proceedings of the 34th ACM International Conference on Multimedia&#125;,
  year=&#123;2026&#125;,
  doi=&#123;10.1145/3767308.3835138&#125;
&#125;</code></pre></details>
</div>
</article>
<article id="paper-genimage" class="vl-paper vl-feature vl-no-media">

<div class="vl-paper-content">
<div class="vl-paper-meta"><span class="vl-venue">NeurIPS 2023 · Datasets and Benchmarks</span><span class="vl-category">Visual generation &amp; alignment</span></div>
<h3>GenImage: A Million-Scale Benchmark for Detecting AI-Generated Image</h3>
<p class="vl-authors">Mingjian Zhu, Hanting Chen, Qiangyu Yan, Xudong Huang, Guanyu Lin, <strong>Wei Li</strong>, Zhijun Tu, Hailin Hu, Jie Hu, Yunhe Wang</p>

<p class="vl-description">A million-scale benchmark for evaluating AI-generated image detectors across generators.</p>
<div class="vl-paper-links"><a href="https://proceedings.neurips.cc/paper_files/paper/2023/hash/f4d4a021f9051a6c18183b059117e8b5-Abstract-Datasets_and_Benchmarks.html">Paper<span aria-hidden="true"> ↗</span></a><a href="https://github.com/GenImage-Dataset/GenImage">Dataset<span aria-hidden="true"> ↗</span></a></div>
<details class="vl-bib"><summary>BibTeX</summary><pre><code>@inproceedings&#123;zhu2023genimage,
  title=&#123;GenImage: A Million-Scale Benchmark for Detecting AI-Generated Image&#125;,
  author=&#123;Zhu, Mingjian and Chen, Hanting and Yan, Qiangyu and Huang, Xudong and Lin, Guanyu and Li, Wei and Tu, Zhijun and Hu, Hailin and Hu, Jie and Wang, Yunhe&#125;,
  booktitle=&#123;Advances in Neural Information Processing Systems&#125;,
  volume=&#123;36&#125;,
  year=&#123;2023&#125;
&#125;</code></pre></details>
</div>
</article>
</div>
<div class="vl-subhead"><h3>More Selected Publications</h3><span>Peer-reviewed work and public preprints</span></div>
<div class="vl-more-papers"><article id="paper-dackl" class="vl-paper vl-paper-compact">
<div class="vl-paper-image"><img src="/images/dac-kl.png" alt="Multi-granularity semantic revision method overview" loading="lazy" decoding="async"></div>
<div class="vl-paper-content">
<div class="vl-paper-meta"><span class="vl-venue">ACL 2026</span><span class="vl-category">Efficient foundation models</span></div>
<h3>Multi-Granularity Semantic Revision for Large Language Model Distillation</h3>
<p class="vl-authors">Xiaoyu Liu, Yun Zhang, <strong>Wei Li</strong>, Simiao Li, Xudong Huang, Hanting Chen, Yehui Tang, Jie Hu, Zhiwei Xiong, Yunhe Wang</p>
<p class="vl-role">Project leader</p>
<p class="vl-description">Semantic revision across sequence, token and span levels for LLM distillation.</p>
<div class="vl-paper-links"><a href="https://aclanthology.org/2026.acl-long.212/">Paper<span aria-hidden="true"> ↗</span></a><a href="https://aclanthology.org/2026.acl-long.212.pdf">PDF<span aria-hidden="true"> ↗</span></a><a href="/images/ACL%202026_main-374.mp4">Talk video<span aria-hidden="true"> ↗</span></a></div>
<details class="vl-bib"><summary>BibTeX</summary><pre><code>@inproceedings&#123;liu2026multi,
  title=&#123;Multi-Granularity Semantic Revision for Large Language Model Distillation&#125;,
  author=&#123;Liu, Xiaoyu and Zhang, Yun and Li, Wei and Li, Simiao and Huang, Xudong and Chen, Hanting and Tang, Yehui and Hu, Jie and Xiong, Zhiwei and Wang, Yunhe&#125;,
  booktitle=&#123;Proceedings of the Annual Meeting of the Association for Computational Linguistics (ACL)&#125;,
  year=&#123;2026&#125;,
  pages=&#123;4637--4658&#125;,
  doi=&#123;10.18653/v1/2026.acl-long.212&#125;,
  url=&#123;https://aclanthology.org/2026.acl-long.212/&#125;
&#125;</code></pre></details>
</div>
</article>
<article id="paper-cbq" class="vl-paper vl-paper-compact">
<div class="vl-paper-image"><img src="/images/cbq.png" alt="CBQ Teaser" loading="lazy" decoding="async"></div>
<div class="vl-paper-content">
<div class="vl-paper-meta"><span class="vl-venue vl-spotlight">ICLR 2025 · Spotlight</span><span class="vl-category">Efficient foundation models</span></div>
<h3>CBQ: Cross-Block Quantization for Large Language Models</h3>
<p class="vl-authors">Xin Ding, Xiaoyu Liu, Zhijun Tu, Yun Zhang, <strong>Wei Li</strong>, Jie Hu, Hanting Chen, Yehui Tang, Zhiwei Xiong, Baoqun Yin, Yunhe Wang</p>

<p class="vl-description">Cross-block quantization to improve low-bit LLM compression.</p>
<div class="vl-paper-links"><a href="https://proceedings.iclr.cc/paper_files/paper/2025/file/15212bd2265c4a3ab0dbc1b1982c1b69-Paper-Conference.pdf">Paper<span aria-hidden="true"> ↗</span></a></div>
<details class="vl-bib"><summary>BibTeX</summary><pre><code>@inproceedings&#123;ding2025cbq,
  title=&#123;CBQ: Cross-Block Quantization for Large Language Models&#125;,
  author=&#123;Ding, Xin and Liu, Xiaoyu and Tu, Zhijun and Zhang, Yun and Li, Wei and Hu, Jie and Chen, Hanting and Tang, Yehui and Xiong, Zhiwei and Yin, Baoqun and Wang, Yunhe&#125;,
  booktitle=&#123;The Thirteenth International Conference on Learning Representations&#125;,
  year=&#123;2025&#125;
&#125;</code></pre></details>
</div>
</article>
<article id="paper-mipkd" class="vl-paper vl-paper-compact">
<div class="vl-paper-image"><img src="/images/mipkd.png" alt="MiPKD Teaser for Image Super-Resolution" loading="lazy" decoding="async"></div>
<div class="vl-paper-content">
<div class="vl-paper-meta"><span class="vl-venue vl-spotlight">ICLR 2025 · Spotlight</span><span class="vl-category">On-device intelligence</span></div>
<h3>Knowledge distillation with multi-granularity mixture of priors for image super-resolution</h3>
<p class="vl-authors">Simiao Li, Yun Zhang, <strong>Wei Li</strong>, Hanting Chen, Wenjia Wang, Bingyi Jing, Shaohui Lin, Jie Hu</p>
<p class="vl-role">Project leader · Co-first author</p>
<p class="vl-description">Multi-granularity priors for feature- and block-level distillation in super-resolution.</p>
<div class="vl-paper-links"><a href="https://proceedings.iclr.cc/paper_files/paper/2025/file/dcdaccb57420cb344b73da90f2281f11-Paper-Conference.pdf">Paper<span aria-hidden="true"> ↗</span></a></div>
<details class="vl-bib"><summary>BibTeX</summary><pre><code>@inproceedings&#123;li2025knowledge,
  title=&#123;Knowledge distillation with multi-granularity mixture of priors for image super-resolution&#125;,
  author=&#123;Li, Simiao and Zhang, Yun and Li, Wei and Chen, Hanting and Wang, Wenjia and Jing, Bingyi and Lin, Shaohui and Hu, Jie&#125;,
  booktitle=&#123;The Thirteenth International Conference on Learning Representations&#125;,
  year=&#123;2025&#125;
&#125;</code></pre></details>
</div>
</article>
<article id="paper-lipt" class="vl-paper vl-paper-compact">
<div class="vl-paper-image"><img src="/images/lipt.png" alt="LIPT Teaser" loading="lazy" decoding="async"></div>
<div class="vl-paper-content">
<div class="vl-paper-meta"><span class="vl-venue">IEEE TIP 2025</span><span class="vl-category">On-device intelligence</span></div>
<h3>LIPT: Latency-Aware Image Processing Transformer</h3>
<p class="vl-authors">Junbo Qiao, <strong>Wei Li</strong>, Haizhen Xie, Hanting Chen, Jie Hu, Shaohui Lin, Jungong Han</p>
<p class="vl-role">Project leader · Co-first author</p>
<p class="vl-description">A practical latency-aware Transformer for efficient image processing.</p>
<div class="vl-paper-links"><a href="https://doi.org/10.1109/TIP.2025.3567832">Paper<span aria-hidden="true"> ↗</span></a><a href="https://github.com/Junboooo/LIPT">Code<span aria-hidden="true"> ↗</span></a></div>
<details class="vl-bib"><summary>BibTeX</summary><pre><code>@article&#123;qiao2025lipt,
  title=&#123;LIPT: Latency-Aware Image Processing Transformer&#125;,
  author=&#123;Qiao, Junbo and Li, Wei and Xie, Haizhen and Chen, Hanting and Hu, Jie and Lin, Shaohui and Han, Jungong&#125;,
  journal=&#123;IEEE Transactions on Image Processing&#125;,
  year=&#123;2025&#125;,
  volume=&#123;34&#125;,
  pages=&#123;3056--3069&#125;,
  doi=&#123;10.1109/TIP.2025.3567832&#125;
&#125;</code></pre></details>
</div>
</article>
<article id="paper-augkd" class="vl-paper vl-paper-compact">
<div class="vl-paper-image"><img src="/images/augkd.png" alt="AugKD Teaser" loading="lazy" decoding="async"></div>
<div class="vl-paper-content">
<div class="vl-paper-meta"><span class="vl-venue">ICLR 2025</span><span class="vl-category">On-device intelligence</span></div>
<h3>AugKD: Ingenious Augmentations Empower Knowledge Distillation for Image Super-Resolution</h3>
<p class="vl-authors">Yun Zhang, <strong>Wei Li</strong>, Simiao Li, Hanting Chen, Zhijun Tu, Wenjia Wang, Bingyi Jing, Shaohui Lin, Jie Hu</p>
<p class="vl-role">Project leader · Co-first author</p>
<p class="vl-description">Augmentation-driven knowledge transfer for compact restoration models.</p>
<div class="vl-paper-links"><a href="https://openreview.net/pdf?id=AC3713Fmhx">Paper<span aria-hidden="true"> ↗</span></a></div>
<details class="vl-bib"><summary>BibTeX</summary><pre><code>@inproceedings&#123;zhang2025augkd,
  title=&#123;AugKD: Ingenious Augmentations Empower Knowledge Distillation for Image Super-Resolution&#125;,
  author=&#123;Zhang, Yun and Li, Wei and Li, Simiao and Chen, Hanting and Tu, Zhijun and Wang, Wenjia and Jing, Bingyi and Lin, Shaohui and Hu, Jie&#125;,
  booktitle=&#123;The Thirteenth International Conference on Learning Representations&#125;,
  year=&#123;2025&#125;
&#125;</code></pre></details>
</div>
</article>
<article id="paper-dckd" class="vl-paper vl-paper-compact vl-no-media">

<div class="vl-paper-content">
<div class="vl-paper-meta"><span class="vl-venue">AAAI 2025</span><span class="vl-category">On-device intelligence</span></div>
<h3>Dynamic Contrastive Knowledge Distillation for Efficient Image Restoration</h3>
<p class="vl-authors">Yunshuai Zhou, Junbo Qiao, Jincheng Liao, <strong>Wei Li</strong>, Simiao Li, Jiao Xie, Yunhang Shen, Jie Hu, Shaohui Lin</p>

<p class="vl-description">Adaptive contrastive distillation for compact image restoration models.</p>
<div class="vl-paper-links"><a href="https://doi.org/10.1609/aaai.v39i10.33180">Paper<span aria-hidden="true"> ↗</span></a><a href="https://arxiv.org/abs/2412.08939">Preprint<span aria-hidden="true"> ↗</span></a><a href="https://github.com/super-SSS/DCKD">Code<span aria-hidden="true"> ↗</span></a></div>
<details class="vl-bib"><summary>BibTeX</summary><pre><code>@inproceedings&#123;zhou2025dynamic,
  title=&#123;Dynamic Contrastive Knowledge Distillation for Efficient Image Restoration&#125;,
  author=&#123;Zhou, Yunshuai and Qiao, Junbo and Liao, Jincheng and Li, Wei and Li, Simiao and Xie, Jiao and Shen, Yunhang and Hu, Jie and Lin, Shaohui&#125;,
  booktitle=&#123;Proceedings of the AAAI Conference on Artificial Intelligence&#125;,
  year=&#123;2025&#125;,
  doi=&#123;10.1609/aaai.v39i10.33180&#125;
&#125;</code></pre></details>
</div>
</article>
<article id="paper-rddm" class="vl-paper vl-paper-compact">
<div class="vl-paper-image"><img src="/images/rddm.png" alt="RDDM Teaser" loading="lazy" decoding="async"></div>
<div class="vl-paper-content">
<div class="vl-paper-meta"><span class="vl-venue">arXiv 2025</span><span class="vl-category">Visual generation &amp; alignment</span></div>
<h3>RDDM: Practicing Raw Domain Diffusion Model for Real-World Image Restoration</h3>
<p class="vl-authors">Yan Chen, Yi Wen, <strong>Wei Li</strong>, Junchao Liu, Yong Guo, Jie Hu, Xinghao Chen</p>
<p class="vl-role">Project leader</p>
<p class="vl-description">RAW-domain diffusion for real-world image restoration.</p>
<div class="vl-paper-links"><a href="https://arxiv.org/pdf/2508.19154">Paper<span aria-hidden="true"> ↗</span></a></div>
<details class="vl-bib"><summary>BibTeX</summary><pre><code>@article&#123;chen2025rddm,
  title=&#123;RDDM: Practicing Raw Domain Diffusion Model for Real-World Image Restoration&#125;,
  author=&#123;Chen, Yan and Wen, Yi and Li, Wei and Liu, Junchao and Guo, Yong and Hu, Jie and Chen, Xinghao&#125;,
  journal=&#123;arXiv preprint&#125;,
  year=&#123;2025&#125;
&#125;</code></pre></details>
</div>
</article>
<article id="paper-refsr" class="vl-paper vl-paper-compact">
<div class="vl-paper-image"><img src="/images/refsr-nerf.png" alt="RefSR-NeRF Teaser" loading="lazy" decoding="async"></div>
<div class="vl-paper-content">
<div class="vl-paper-meta"><span class="vl-venue">CVPR 2023</span><span class="vl-category">Visual generation &amp; alignment</span></div>
<h3>RefSR-NeRF: Towards High Fidelity and Super Resolution View Synthesis</h3>
<p class="vl-authors">Xudong Huang, <strong>Wei Li</strong>, Jie Hu, Hanting Chen, Yunhe Wang</p>
<p class="vl-role">Project leader · Co-first author</p>
<p class="vl-description">Reference-guided high-fidelity novel-view synthesis and super-resolution.</p>
<div class="vl-paper-links"><a href="https://openaccess.thecvf.com/content/CVPR2023/papers/Huang_RefSR-NeRF_Towards_High_Fidelity_and_Super_Resolution_View_Synthesis_CVPR_2023_paper.pdf">Paper<span aria-hidden="true"> ↗</span></a></div>
<details class="vl-bib"><summary>BibTeX</summary><pre><code>@inproceedings&#123;huang2023refsr,
  title=&#123;RefSR-NeRF: Towards High Fidelity and Super Resolution View Synthesis&#125;,
  author=&#123;Huang, Xudong and Li, Wei and Hu, Jie and Chen, Hanting and Wang, Yunhe&#125;,
  booktitle=&#123;Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)&#125;,
  year=&#123;2023&#125;
&#125;</code></pre></details>
</div>
</article></div>
</section>

<section id="impact" class="vl-section">
<div class="vl-section-title"><div><span class="vl-kicker">03 / INDUSTRY IMPACT</span><h2>Research in the Real World</h2></div></div>
<p class="vl-impact-intro">I have led the development of intelligent imaging algorithms and model-efficiency technologies for generative AI, with innovations deployed across tens of millions of Huawei Pura, Mate and MatePad devices worldwide.</p>
<div class="vl-impact-grid">
<article><span class="vl-impact-tag">MATE SERIES · PHOTOGRAPHY</span><h3>Telephoto Fast Capture</h3><p>Dynamic contrastive distillation research in collaboration with East China Normal University supported image restoration for Mate 70 Pro+ telephoto photography.</p><a href="#paper-dckd">Research: DCKD ↗</a></article>
<article><span class="vl-impact-tag">MATEPAD · ON-DEVICE GENERATION</span><h3>GoPaint Portrait Sketches</h3><p>Latency-aware Transformer research from the collaboration supported portrait-sketch generation in Huawei GoPaint for MatePad Pro/Air.</p><a href="#paper-lipt">Research: LIPT ↗</a></article>
</div>
<p class="vl-source">Deployment examples reported by <a href="https://cs.ecnu.edu.cn/4e/92/c24535a741010/page.htm">East China Normal University</a> (January 2026). See <a href="https://github.com/super-SSS/DCKD">DCKD project</a> for an additional public deployment note.</p>
</section>

<section id="news" class="vl-section"><div class="vl-section-title"><div><span class="vl-kicker">04 / UPDATES</span><h2>Recent News</h2></div></div>
<ul class="vl-news"><li><time>2026.07</time><span>Two papers accepted to ACM Multimedia 2026: <a href="#paper-dspo">DSPO</a> and <a href="#paper-radar">RadAR</a>.</span></li>
<li><time>2026.06</time><span><a href="#paper-allosr">AlloSR²</a> accepted to ECCV 2026.</span></li>
<li><time>2026.06</time><span>Virtual Session Chair for the LLM Efficiency track at ACL 2026.</span></li>
<li><time>2026.05</time><span>Three papers accepted to ICML 2026: <a href="#paper-escot">E-SCOT</a>, <a href="https://openreview.net/pdf?id=pJbip42zR6">CSD</a>, and <a href="https://arxiv.org/abs/2602.08324">Extra-CoT</a>.</span></li>
<li><time>2026.04</time><span><a href="#paper-dackl">DAC-KL</a> accepted to ACL 2026.</span></li></ul>
<details class="vl-news-archive"><summary>Earlier news (2021–2025)</summary><ul class="vl-news"><li><time>2025.11</time><span><a href="https://doi.org/10.1109/TIP.2025.3643146">Hi-Mamba</a> accepted to IEEE TIP.</span></li>
<li><time>2025.05</time><span><a href="#paper-lipt">LIPT</a> accepted to IEEE TIP.</span></li>
<li><time>2025.01</time><span>One paper accepted to CVPR 2025; three to ICLR 2025, including Spotlight papers <a href="#paper-cbq">CBQ</a> and <a href="#paper-mipkd">MiPKD</a>, and <a href="#paper-augkd">AugKD</a>.</span></li>
<li><time>2024.11</time><span>Two papers accepted to AAAI 2025: <a href="https://arxiv.org/abs/2406.16531">GIM</a> and <a href="#paper-dckd">DCKD</a>.</span></li>
<li><time>2024.07</time><span><a href="https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/01627.pdf">PQ-SAM</a> accepted to ECCV 2024.</span></li>
<li><time>2024.02</time><span><a href="https://openaccess.thecvf.com/content/CVPR2024/papers/Zhang_Distilling_Semantic_Priors_from_SAM_to_Efficient_Image_Restoration_Models_CVPR_2024_paper.pdf">SAM4IR</a> accepted to CVPR 2024.</span></li>
<li><time>2023.09</time><span><a href="#paper-genimage">GenImage</a> accepted to NeurIPS 2023 (Datasets and Benchmarks).</span></li>
<li><time>2023.04</time><span>Winner Award, NTIRE Challenge on Image Denoising at CVPR 2023.</span></li>
<li><time>2023.02</time><span><a href="#paper-refsr">RefSR-NeRF</a> accepted to CVPR 2023.</span></li>
<li><time>2021.11</time><span><a href="https://github.com/caolinfeng/OoDHDR-codec">OoDHDR-Codec</a> accepted to AAAI 2022.</span></li></ul></details></section>

<section id="profile" class="vl-section">
<div class="vl-section-title"><div><span class="vl-kicker">05 / BACKGROUND</span><h2>Academic Profile</h2></div></div>
<div class="vl-profile-grid"><div><h3>Career &amp; Education</h3><p><strong>2019–Present</strong><br>Huawei · Principal Research Scientist<br>Multimodal Generation Post-Training Team Lead</p><p><strong>2019</strong><br>M.S., Tsinghua University<br>Co-advised by Prof. Guoqiang Bai and <a href="https://www.ime.tsinghua.edu.cn/info/1010/1746.htm">Prof. Zhihua Wang</a> (IEEE Fellow).</p><p>Since joining Huawei, I have collaborated closely with <a href="https://scholar.google.com/citations?user=o-3D3K4AAAAJ&amp;hl=en">Jie Hu</a>, <a href="https://scholar.google.com/citations?user=wZ9N88gAAAAJ&amp;hl=en">Hanting Chen</a> and <a href="https://scholar.google.com/citations?user=isizOkYAAAAJ&amp;hl=en">Yunhe Wang</a>.</p></div><div><h3>Academic Service &amp; Recognition</h3><ul><li>Virtual Session Chair, ACL 2026 (LLM Efficiency).</li><li>Two ICLR 2025 Spotlight papers.</li><li>Winner Award, NTIRE Image Denoising Challenge at CVPR 2023.</li></ul><p>Publications in ICLR, CVPR, ICML, ACL, ECCV, NeurIPS, IEEE TIP and other leading venues.</p></div></div>
</section>

<section id="join" class="vl-section vl-join"><div><span class="vl-kicker">06 / JOIN US</span><h2>Let's build useful AI.</h2><p>We are seeking talented, self-motivated research interns interested in multimodal generation, reinforcement learning and efficient generative AI. Join us to explore challenging problems, build practical technology and publish impactful research.</p></div><a class="vl-primary" href="mailto:l-w16@tsinghua.org.cn">Get in touch ↗</a></section>
</div>
