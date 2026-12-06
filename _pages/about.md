---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /homepage/
  - /homepage
  - /about/
  - /about.html
---

<span class='anchor' id='about-me'></span>

I am an undergraduate student in **Mathematics & Applied Mathematics** at the [University of Nottingham Ningbo China](https://www.nottingham.edu.cn/). My work sits at the intersection of mathematical foundations and practical machine learning systems.

My primary research affiliation is with the Di² Lab at [HKUST(GZ)](https://www.hkust-gz.edu.cn/), where I work on **text-to-motion generation** and **embodied AI** under the supervision of **Associate Professor Yutao YUE**. I also work remotely on **QuantVLA**, quantization for efficient Vision-Language-Action models, jointly supervised by [Assistant Professor Xiao Luo](https://luoxiao12.github.io/) at the [University of Wisconsin–Madison](https://www.wisc.edu/) and [Assistant Professor Yiyang Gu](https://www.bza.edu.cn/teacher/j9n3khin72s1jan0vp9gbehuyivdvcxr) at the [Beijing Zhongguancun Academy](https://www.bza.edu.cn/). Previously, at the Shenzhen University of Advanced Technology, I worked on token-efficient gigapixel pathology reasoning and developed **TC-SSA**.

You can find my publications on <a href='https://scholar.google.com/citations?user=x81ITIYAAAAJ'>Google Scholar</a>. Total citations: <span id="total_cit">-</span>.


# 🔥 News
- *2026.11*: &nbsp;📄 Two new preprints on arXiv: [PathSleuth](https://arxiv.org/abs/2611.39487) on tracing visual evidence in pathology models, and [STRIDE](https://arxiv.org/abs/2611.39480) on humanoid motion under reworded commands.
- *2026.08*: &nbsp;📦 Released the [TC-SSA dataset](https://huggingface.co/datasets/OzzyChen97/TC-SSA) on Hugging Face.
- *2026.08*: &nbsp;🌐 Started working on QuantVLA as a Remote Research Assistant, jointly supervised by [Assistant Professor Xiao Luo](https://luoxiao12.github.io/) ([University of Wisconsin–Madison](https://www.wisc.edu/)) and [Assistant Professor Yiyang Gu](https://www.bza.edu.cn/teacher/j9n3khin72s1jan0vp9gbehuyivdvcxr) ([Beijing Zhongguancun Academy](https://www.bza.edu.cn/)).
- *2026.06*: &nbsp;🚀 Joined Di² Lab at [HKUST(GZ)](https://www.hkust-gz.edu.cn/) as a Research Assistant, supervised by **Associate Professor Yutao YUE**.
- *2026.06*: &nbsp;🎉🎉 Our paper **TC-SSA: Token Compression via Semantic Slot Aggregation** was accepted to **MICCAI 2026**!
- *2026.06*: &nbsp;📄 **SparseLearn: Learnable Token Pruning with Continuous Noise Gating for Gigapixel Whole-Slide Images** is now available on [arXiv](https://arxiv.org/abs/2606.08641).
- *2026.03*: &nbsp;📄 **TC-SSA: Token Compression via Semantic Slot Aggregation** was released on arXiv.
- *2025.07*: &nbsp;🔬 Joined the Computer Vision and Recognition Center (AI觉-知研究中心) at Shenzhen University of Advanced Technology as a Research Assistant.

# 📝 Publications 

## Research Projects

<div class="paper-box paper-box--project">
  <div class="paper-box-image"><div>
    <a href="{{ '/images/vla-compression-pipeline.jpg' | relative_url }}" aria-label="View the full-size whole-checkpoint compression diagram">
      <img src="{{ '/images/vla-compression-pipeline-card.jpg' | relative_url }}" width="800" height="281" loading="lazy" alt="Whole-checkpoint pipeline: prune unused weights, quantize all live linear weights, package and reload the policy, then audit its size, behavior, and runtime.">
    </a>
  </div></div>
  <div class="paper-box-text">
    <h3>Beyond Aggregate Success: Whole-Checkpoint Compression and Behavioral Auditing of Vision-Language-Action Policies</h3>
    <p class="project-authors"><strong>Zhuo Chen</strong><sup>1,2</sup>, Yiyang Gu<sup>1</sup>, Qiyun Huang<sup>3</sup>, Tianhao Zang<sup>4</sup>, Yuchen Xu<sup>5</sup>, Yifan Wang<sup>6</sup>, Xiao Luo<sup>7</sup></p>
    <details class="project-affiliations">
      <summary>Author affiliations</summary>
      <ol>
        <li>Beijing Zhongguancun Academy (bza.edu.cn)</li>
        <li>The University of Nottingham Ningbo China (nottingham.edu.cn)</li>
        <li>Peking University (pku.edu.cn)</li>
        <li>University of Maryland, College Park (umd.edu)</li>
        <li>University of Nottingham (nottingham.ac.uk)</li>
        <li>University of International Business and Economics (uibe.edu.cn)</li>
        <li>University of Wisconsin–Madison (wisc.edu)</li>
      </ol>
    </details>
    <ul>
      <li>Quantizing linear weights across vision, language, and action modules shrinks the full GR00T and π0.5 checkpoints by factors of <strong>5.54 and 4.71</strong>, respectively.</li>
      <li>On LIBERO-Long, native and compressed GR00T solved nearly the same number of trials (86.9% vs. 86.7%). Starting both from identical states revealed that <strong>126 of 1,000 trials</strong> changed outcome.</li>
    </ul>
  </div>
</div>

<div class="paper-box paper-box--project">
  <div class="paper-box-image"><div>
    <a href="{{ '/images/stride-training-deployment.jpg' | relative_url }}" aria-label="View the full-size STRIDE architecture">
      <img src="{{ '/images/stride-training-deployment-card.jpg' | relative_url }}" width="800" height="400" loading="lazy" alt="STRIDE uses different trajectory targets for paraphrases and semantic edits during training, then generates motion from one instruction with the original sampler.">
    </a>
  </div></div>
  <div class="paper-box-text">
    <h3><a href="https://arxiv.org/abs/2611.39480">Say It Differently, Move the Same: Trustworthy Motion Generation for Language-Driven Humanoids</a></h3>
    <p class="project-authors">Wenshuo Chen<sup>1</sup>, <strong>Zhuo Chen</strong><sup>1</sup>, Honglin Chu<sup>2</sup>, Shaofeng Liang<sup>1</sup>, Lei Wang<sup>3</sup>, Shang Gao<sup>4</sup>, Jianfei Song<sup>2</sup>, Shiming Li<sup>2</sup>, Xiucheng Wang<sup>5</sup>, Le Yang<sup>6</sup>, Bowen Tian<sup>1</sup>, Jiemin Wu<sup>1</sup>, Songning Lai<sup>1</sup>, Yutao Yue<sup>1</sup></p>
    <details class="project-affiliations">
      <summary>Author affiliations</summary>
      <ol>
        <li>The Hong Kong University of Science and Technology (hkust-gz.edu.cn)</li>
        <li>LimX Dynamics (limxdynamics.com)</li>
        <li>Griffith University (griffith.edu.au)</li>
        <li>University of Macau (um.edu.mo)</li>
        <li>Xi'an University of Electronic Science and Technology (xidian.edu.cn)</li>
        <li>Sun Yat-sen University (mail.sysu.edu.cn)</li>
      </ol>
    </details>
    <p>arXiv:2611.39480 · <a href="https://arxiv.org/pdf/2611.39480" aria-label="Read the STRIDE paper (PDF)">PDF</a> <span class="paper_citation" data-scholar-id="x81ITIYAAAAJ:d1gkVwhDpl0C" data-arxiv="2611.39480"></span></p>
    <ul>
      <li>STRIDE trains a motion generator to preserve the movement when a command is rephrased, but change it when an instruction changes meaning, such as switching from left to right.</li>
      <li>On ECHO Lite, motion similarity across paraphrases rose from <strong>0.571 to 0.835</strong>. On a physical Unitree G1, the robot crossed its forearms and walked forward under reworded commands.</li>
    </ul>
  </div>
</div>

<div class="paper-box paper-box--project">
  <div class="paper-box-image"><div>
    <a href="{{ '/images/pathsleuth-architecture.jpg' | relative_url }}" aria-label="View the full-size PathSleuth architecture">
      <img src="{{ '/images/pathsleuth-architecture-card.jpg' | relative_url }}" width="800" height="534" loading="lazy" alt="PathSleuth routes tissue patches into eight visual tokens for a language model, trains on controlled slide changes, and probes or swaps tokens to trace the answer.">
    </a>
  </div></div>
  <div class="paper-box-text">
    <h3><a href="https://arxiv.org/abs/2611.39487">Guessing or Looking? Visual Evidence Tracing and Anchoring for Whole-Slide Pathology VLMs</a></h3>
    <p class="project-authors"><strong>Zhuo Chen</strong><sup>1</sup>, Wenshuo Chen<sup>1</sup>, Shaofeng Liang<sup>1</sup>, Lei Wang<sup>2</sup>, Le Yang<sup>3</sup>, Zirui Wang<sup>1</sup>, Kaishen Yuan<sup>1</sup>, Songning Lai<sup>1</sup>, Jin-Hao Sheng<sup>4</sup>, Lujundong Li<sup>1</sup>, Yutao Yue<sup>1</sup></p>
    <details class="project-affiliations">
      <summary>Author affiliations</summary>
      <ol>
        <li>The Hong Kong University of Science and Technology (hkust-gz.edu.cn)</li>
        <li>Griffith University (griffith.edu.au)</li>
        <li>Sun Yat-sen University (mail.sysu.edu.cn)</li>
        <li>Nanjing University (nju.edu.cn)</li>
      </ol>
    </details>
    <p>arXiv:2611.39487 · <a href="https://arxiv.org/pdf/2611.39487" aria-label="Read the PathSleuth paper (PDF)">PDF</a> <span class="paper_citation" data-scholar-id="x81ITIYAAAAJ:9yKSN-GCB0IC" data-arxiv="2611.39487"></span></p>
    <ul>
      <li>PathSleuth traces tissue patches through eight compressed visual slots. Swapping one slot with its counterpart from another patient tests whether the model uses that evidence in its answer.</li>
      <li>Restoring the three highest-ranked slots after swapping all eight recovered <strong>81% of the mean loss</strong> in log probability for the correct answer.</li>
    </ul>
  </div>
</div>

## Other papers

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">MICCAI 2026</div><img src="{{ '/images/tc_ssa.png' | relative_url }}" alt="TC-SSA" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[TC-SSA: Token Compression via Semantic Slot Aggregation for Gigapixel Pathology Reasoning](https://arxiv.org/abs/2603.01143)

**Zhuo Chen**, Xiaoyu Yang, Lijian Xu

<span class="paper_citation" data-scholar-id="x81ITIYAAAAJ:u5HHmVD_uO8C" data-arxiv="2603.01143"></span>

<span class="dataset-stat">📦 <a href="https://huggingface.co/datasets/OzzyChen97/TC-SSA">Dataset</a> · Total downloads: <strong id="tc_ssa_total_downloads">-</strong></span>

- Aggregates all WSI patch features into a fixed budget of 32 semantic slots through sparse Top-2 routing.
- Retains global slide evidence with only **1.7% of the original visual tokens** and **1.72T FLOPs**.
- Achieves **78.34% overall accuracy** and **77.14% diagnosis accuracy** on SlideBench (TCGA).
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge badge-arxiv">arXiv</div><img src="{{ '/images/sparselearn.png' | relative_url }}" alt="SparseLearn" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[SparseLearn: Learnable Token Pruning with Continuous Noise Gating for Gigapixel Whole-Slide Images](https://arxiv.org/abs/2606.08641)

<span class="paper_citation" data-scholar-id="x81ITIYAAAAJ:u-x6o8ySG0sC" data-arxiv="2606.08641"></span>

- Learnable token pruning for gigapixel WSI reasoning: a lightweight scorer is optimized end-to-end from downstream supervision instead of relying on training-free spatial sampling.
- During training, a differentiable Soft Top-K turns scores into continuous token weights that gate variance-preserving noise injection, and a diagonal-attention denoiser recovers the features without cross-token leakage.
- At inference the gating and denoiser are removed and a deterministic Hard Top-K keeps just **32 visual tokens**, a **128× reduction** from the 4,096-token context, reaching **73.32%** overall accuracy on SlideBench (TCGA) versus 74.81% for the unpruned SlideChat baseline, with competitive zero-shot results on SlideBench (BCNB) and WSI-VQA.
- Preprint: [arXiv:2606.08641](https://arxiv.org/abs/2606.08641).
</div>
</div>

# 💻 Research Experience

<div class="timeline">

  <div class="timeline-item">
    <div class="timeline-info">
      <div class="timeline-date">2024.09 - 2028.06</div>
      <div class="timeline-logo">
        <img src="{{ '/images/UoN-Logo.jpg' | relative_url }}" alt="UoN">
      </div>
    </div>
    <div class="timeline-dot"></div>
    <div class="timeline-content">
      <h3>B.Sc. in Mathematics & Applied Mathematics</h3>
      <p class="timeline-institution">University of Nottingham</p>
      <ul>
        <li>Relevant Coursework: Linear Algebra, Machine Learning, Deep Learning, Computer Vision.</li>
      </ul>
    </div>
  </div>

  <div class="timeline-item">
    <div class="timeline-info">
      <div class="timeline-date">2025.07 - 2026.08</div>
      <div class="timeline-logo">
        <img src="{{ '/images/SUAT-Logo.png' | relative_url }}" alt="SUAT">
      </div>
    </div>
    <div class="timeline-dot"></div>
    <div class="timeline-content">
      <h3>Research Assistant</h3>
      <p class="timeline-institution">Shenzhen University of Advanced Technology — AI Center (Computer Vision and Recognition Center)</p>
      <p class="timeline-supervisor">Under the supervision of <strong>Associate Professor Lijian Xu</strong></p>
      <ul>
        <li>Developed <a href="https://arxiv.org/abs/2603.01143">TC-SSA</a>, a semantic-slot token compression framework for efficient gigapixel whole-slide image reasoning.</li>
        <li>Compressed thousands of pathology patch tokens into 32 semantic slots while preserving global slide-level evidence.</li>
      </ul>
    </div>
  </div>

  <div class="timeline-item">
    <div class="timeline-info">
      <div class="timeline-date">2026.06 - Present</div>
      <div class="timeline-logo hkustgz-logo">
        <img src="{{ '/images/HKUSTGZ-Logo.png?v=20260617' | relative_url }}" alt="HKUST(GZ)">
      </div>
    </div>
    <div class="timeline-dot"></div>
    <div class="timeline-content">
      <h3>Research Assistant</h3>
      <p class="timeline-institution">HKUST(GZ) — Di² Lab</p>
      <p class="timeline-supervisor">Under the supervision of <strong>Associate Professor Yutao YUE</strong></p>
      <ul>
        <li>Conducting research on text-to-motion generation and human motion synthesis from natural-language instructions.</li>
        <li>Exploring embodied AI systems that connect multimodal perception, language understanding, and action generation.</li>
      </ul>
    </div>
  </div>

  <div class="timeline-item">
    <div class="timeline-info">
      <div class="timeline-date">2026.08 - Present</div>
      <div class="timeline-logo uwmadison-logo">
        <img src="{{ '/images/UWMadison-Logo.png' | relative_url }}" alt="University of Wisconsin–Madison">
      </div>
    </div>
    <div class="timeline-dot"></div>
    <div class="timeline-content">
      <h3>Remote Research Assistant</h3>
      <p class="timeline-institution"><a href="https://www.wisc.edu/">University of Wisconsin–Madison</a> — Department of Statistics &amp; <a href="https://www.bza.edu.cn/">Beijing Zhongguancun Academy</a></p>
      <p class="timeline-supervisor">Jointly supervised by <strong><a href="https://luoxiao12.github.io/">Assistant Professor Xiao Luo</a></strong> (UW–Madison) and <strong><a href="https://www.bza.edu.cn/teacher/j9n3khin72s1jan0vp9gbehuyivdvcxr">Assistant Professor Yiyang Gu</a></strong> (Beijing Zhongguancun Academy)</p>
      <ul>
        <li>Working on QuantVLA: quantization of Vision-Language-Action models for efficient robot policies.</li>
        <li>Investigating post-training quantization and memory-efficient deployment for embodied AI systems.</li>
      </ul>
    </div>
  </div>

</div>
