---
permalink: /
layout: home
title: "Ozzy Chen"
excerpt: "Ozzy Chen studies mathematics at the University of Nottingham Ningbo China and researches computational pathology and embodied AI."
author_profile: true
redirect_from:
  - /homepage/
  - /homepage
  - /about/
  - /about.html
---

<div class="overview">
  <section id="about-me">
    <h2>About me</h2>
    <p>I study <strong>Mathematics &amp; Applied Mathematics</strong> at the <a href="https://www.nottingham.edu.cn/">University of Nottingham Ningbo China</a>. My research focuses on <strong>computational pathology</strong> and <strong>embodied AI</strong>.</p>
    <p>I’m a research assistant at the Di² Lab at <a href="https://www.hkust-gz.edu.cn/">HKUST(GZ)</a>, where I work on text-to-motion generation and embodied AI with Associate Professor Yutao YUE.</p>
    <p>As a remote research assistant, I focus on <strong>efficient vision-language-action models</strong>. I’m jointly supervised by <a href="https://luoxiao12.github.io/">Assistant Professor Xiao Luo</a> at the <a href="https://www.wisc.edu/">University of Wisconsin–Madison</a> and <a href="https://www.bza.edu.cn/teacher/j9n3khin72s1jan0vp9gbehuyivdvcxr">Assistant Professor Yiyang Gu</a> at the <a href="https://www.bza.edu.cn/">Beijing Zhongguancun Academy</a>.</p>
    <p>My earlier research at Shenzhen University of Advanced Technology focused on <strong>whole-slide image analysis</strong> in computational pathology.</p>
  </section>
  <section id="-news">
    <h2>News</h2>
    <ol class="news">
      <li><time datetime="2026-11">Nov 2026</time><div>Two new preprints on arXiv: <a href="https://arxiv.org/abs/2611.39487">PathSleuth</a> on tracing visual evidence in pathology models, and <a href="https://arxiv.org/abs/2611.39480">STRIDE</a> on humanoid motion under reworded commands.</div></li>
      <li><time datetime="2026-08">Aug 2026</time><div>Released the <a href="https://huggingface.co/datasets/OzzyChen97/TC-SSA">TC-SSA dataset</a> on Hugging Face.</div></li>
      <li><time datetime="2026-08">Aug 2026</time><div>Started working on QuantVLA as a Remote Research Assistant, jointly supervised by <a href="https://luoxiao12.github.io/">Assistant Professor Xiao Luo</a> (<a href="https://www.wisc.edu/">University of Wisconsin–Madison</a>) and <a href="https://www.bza.edu.cn/teacher/j9n3khin72s1jan0vp9gbehuyivdvcxr">Assistant Professor Yiyang Gu</a> (<a href="https://www.bza.edu.cn/">Beijing Zhongguancun Academy</a>).</div></li>
    </ol>
    <details class="archive">
      <summary><span>View all news</span><span>Show less</span></summary>
      <ol class="news">
      <li><time datetime="2026-06">Jun 2026</time><div>Joined Di² Lab at <a href="https://www.hkust-gz.edu.cn/">HKUST(GZ)</a> as a Research Assistant, supervised by <strong>Associate Professor Yutao YUE</strong>.</div></li>
      <li><time datetime="2026-06">Jun 2026</time><div>Our paper <strong>TC-SSA: Token Compression via Semantic Slot Aggregation</strong> was accepted to <strong>MICCAI 2026</strong>!</div></li>
      <li><time datetime="2026-06">Jun 2026</time><div><strong>SparseLearn: Learnable Token Pruning with Continuous Noise Gating for Gigapixel Whole-Slide Images</strong> is now available on <a href="https://arxiv.org/abs/2606.08641">arXiv</a>.</div></li>
      <li><time datetime="2026-03">Mar 2026</time><div><strong>TC-SSA: Token Compression via Semantic Slot Aggregation</strong> was released on arXiv.</div></li>
      <li><time datetime="2025-07">Jul 2025</time><div>Joined the Computer Vision and Recognition Center (AI觉-知研究中心) at Shenzhen University of Advanced Technology as a Research Assistant.</div></li>
      </ol>
    </details>
  </section>
</div>

<section class="publications" id="-publications">
  <div class="pub-head">
    <h2>Publications</h2>
    <a class="citations" href="{{ site.author.googlescholar }}">{% include garden-icon.html name="scholar" %} Google Scholar · <span id="total_cit">{{ site.data.homepage_stats.total_citations }}</span> total citations {% include garden-icon.html name="out" %}</a>
  </div>
  <div class="filters" role="group" aria-label="Filter by research area" hidden>
    <button data-area="all" aria-pressed="true">All</button>
    <button data-area="pathology" aria-pressed="false">Computational pathology</button>
    <button data-area="embodied" aria-pressed="false">Embodied AI</button>
  </div>
  <h3 class="group-title">Featured research</h3>

<article class="paper-box" data-area="pathology">
  <div class="paper-box-image">
    <a href="{{ '/images/tc_ssa.png' | relative_url }}" aria-label="View the full-size TC-SSA diagram">
      <img src="{{ '/images/tc_ssa.png' | relative_url }}" loading="lazy" alt="TC-SSA architecture">
      {% include garden-icon.html name="zoom" %}
    </a>
  </div>
  <div class="paper-box-text">
    <p class="label venue">MICCAI 2026 · Co-first author (listed first)</p>
    <h4><a href="https://arxiv.org/abs/2603.01143">TC-SSA: Token Compression via Semantic Slot Aggregation for Gigapixel Pathology Reasoning</a></h4>
    <p class="project-authors"><strong>Zhuo Chen</strong>, Xiaoyu Yang, Lijian Xu</p>
    <p class="resources"><a href="https://link.springer.com/chapter/10.1007/978-3-032-38059-3_58">Published version (Springer)</a> <a href="https://arxiv.org/abs/2603.01143">arXiv:2603.01143</a> {% include paper-citation.html arxiv="2603.01143" %}</p>
    <p class="dataset-stat"><a href="https://huggingface.co/datasets/OzzyChen97/TC-SSA">Dataset</a> · Total downloads: <strong id="tc_ssa_total_downloads">{{ site.data.homepage_stats.total_downloads }}</strong></p>
    <details>
      <summary>Research highlights</summary>
      <ul>
        <li>Aggregates all WSI patch features into a fixed budget of 32 semantic slots through sparse Top-2 routing.</li>
        <li>Retains global slide evidence with only <strong>1.7% of the original visual tokens</strong> and <strong>1.72T FLOPs</strong>.</li>
        <li>Achieves <strong>78.34% overall accuracy</strong> and <strong>77.14% diagnosis accuracy</strong> on SlideBench (TCGA).</li>
      </ul>
    </details>
  </div>
</article>

<article class="paper-box" data-area="pathology">
  <div class="paper-box-image">
    <a href="{{ '/images/pathsleuth-architecture.jpg' | relative_url }}" aria-label="View the full-size PathSleuth architecture">
      <img src="{{ '/images/pathsleuth-architecture-card.jpg' | relative_url }}" width="800" height="534" loading="lazy" alt="PathSleuth routes tissue patches into eight visual tokens for a language model, trains on controlled slide changes, and probes or swaps tokens to trace the answer.">
      {% include garden-icon.html name="zoom" %}
    </a>
  </div>
  <div class="paper-box-text">
    <p class="label">PathSleuth</p>
    <h4><a href="https://arxiv.org/abs/2611.39487">Guessing or Looking? Visual Evidence Tracing and Anchoring for Whole-Slide Pathology VLMs</a></h4>
    <p class="project-authors"><strong>Zhuo Chen</strong><sup>1</sup>, Wenshuo Chen<sup>1</sup>, Shaofeng Liang<sup>1</sup>, Lei Wang<sup>2</sup>, Le Yang<sup>3</sup>, Zirui Wang<sup>1</sup>, Kaishen Yuan<sup>1</sup>, Songning Lai<sup>1</sup>, Jin-Hao Sheng<sup>4</sup>, Lujundong Li<sup>1</sup>, Yutao Yue<sup>1</sup></p>
    <p class="resources"><a href="https://arxiv.org/abs/2611.39487">arXiv:2611.39487</a> <a href="https://arxiv.org/pdf/2611.39487" aria-label="Read the PathSleuth paper (PDF)">PDF</a> {% include paper-citation.html arxiv="2611.39487" %}</p>
    <details class="project-affiliations">
      <summary>Author affiliations</summary>
      <ol>
        <li>The Hong Kong University of Science and Technology (hkust-gz.edu.cn)</li>
        <li>Griffith University (griffith.edu.au)</li>
        <li>Sun Yat-sen University (mail.sysu.edu.cn)</li>
        <li>Nanjing University (nju.edu.cn)</li>
      </ol>
    </details>
    <details>
      <summary>Research highlights</summary>
      <ul>
        <li>PathSleuth traces tissue patches through eight compressed visual slots. Swapping one slot with its counterpart from another patient tests whether the model uses that evidence in its answer.</li>
        <li>Restoring the three highest-ranked slots after swapping all eight recovered <strong>81% of the mean loss</strong> in log probability for the correct answer.</li>
      </ul>
    </details>
  </div>
</article>

<article class="paper-box" data-area="embodied">
  <div class="paper-box-image">
    <a href="{{ '/images/vla-compression-pipeline.jpg' | relative_url }}" aria-label="View the full-size whole-checkpoint compression diagram">
      <img src="{{ '/images/vla-compression-pipeline-card.jpg' | relative_url }}" width="800" height="281" loading="lazy" alt="Whole-checkpoint pipeline: prune unused weights, quantize all live linear weights, package and reload the policy, then audit its size, behavior, and runtime.">
      {% include garden-icon.html name="zoom" %}
    </a>
  </div>
  <div class="paper-box-text">
    <p class="label">QuantVLA</p>
    <h4>Beyond Aggregate Success: Whole-Checkpoint Compression and Behavioral Auditing of Vision-Language-Action Policies</h4>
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
    <details>
      <summary>Research highlights</summary>
      <ul>
        <li>Quantizing linear weights across vision, language, and action modules shrinks the full GR00T and π0.5 checkpoints by factors of <strong>5.54 and 4.71</strong>, respectively.</li>
        <li>On LIBERO-Long, native and compressed GR00T solved nearly the same number of trials (86.9% vs. 86.7%). Starting both from identical states revealed that <strong>126 of 1,000 trials</strong> changed outcome.</li>
      </ul>
    </details>
  </div>
</article>

  <h3 class="group-title">Embodied AI</h3>

<article class="paper-box" data-area="embodied">
  <div class="paper-box-image">
    <a href="{{ '/images/stride-training-deployment.jpg' | relative_url }}" aria-label="View the full-size STRIDE architecture">
      <img src="{{ '/images/stride-training-deployment-card.jpg' | relative_url }}" width="800" height="400" loading="lazy" alt="STRIDE uses different trajectory targets for paraphrases and semantic edits during training, then generates motion from one instruction with the original sampler.">
      {% include garden-icon.html name="zoom" %}
    </a>
  </div>
  <div class="paper-box-text">
    <p class="label">STRIDE</p>
    <h4><a href="https://arxiv.org/abs/2611.39480">Say It Differently, Move the Same: Trustworthy Motion Generation for Language-Driven Humanoids</a></h4>
    <p class="project-authors">Wenshuo Chen<sup>1</sup>, <strong>Zhuo Chen</strong><sup>1</sup>, Honglin Chu<sup>2</sup>, Shaofeng Liang<sup>1</sup>, Lei Wang<sup>3</sup>, Shang Gao<sup>4</sup>, Jianfei Song<sup>2</sup>, Shiming Li<sup>2</sup>, Xiucheng Wang<sup>5</sup>, Le Yang<sup>6</sup>, Bowen Tian<sup>1</sup>, Jiemin Wu<sup>1</sup>, Songning Lai<sup>1</sup>, Yutao Yue<sup>1</sup></p>
    <p class="contribution"><strong class="contribution-role">Core Contributor</strong> I independently conducted all experiments and wrote the entire manuscript.</p>
    <p class="resources"><a href="https://arxiv.org/abs/2611.39480">arXiv:2611.39480</a> <a href="https://arxiv.org/pdf/2611.39480" aria-label="Read the STRIDE paper (PDF)">PDF</a> {% include paper-citation.html arxiv="2611.39480" %}</p>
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
    <details>
      <summary>Research highlights</summary>
      <ul>
        <li>STRIDE trains a motion generator to preserve the movement when a command is rephrased, but change it when an instruction changes meaning, such as switching from left to right.</li>
        <li>On ECHO Lite, motion similarity across paraphrases rose from <strong>0.571 to 0.835</strong>. On a physical Unitree G1, the robot crossed its forearms and walked forward under reworded commands.</li>
      </ul>
    </details>
  </div>
</article>

  <h3 class="group-title">Computational pathology</h3>

<article class="paper-box" data-area="pathology">
  <div class="paper-box-image">
    <a href="{{ '/images/sparselearn.png' | relative_url }}" aria-label="View the full-size SparseLearn diagram">
      <img src="{{ '/images/sparselearn.png' | relative_url }}" loading="lazy" alt="SparseLearn architecture">
      {% include garden-icon.html name="zoom" %}
    </a>
  </div>
  <div class="paper-box-text">
    <p class="label">SparseLearn</p>
    <h4><a href="https://arxiv.org/abs/2606.08641">SparseLearn: Learnable Token Pruning with Continuous Noise Gating for Gigapixel Whole-Slide Images</a></h4>
    <p class="resources"><a href="https://arxiv.org/abs/2606.08641">arXiv:2606.08641</a> {% include paper-citation.html arxiv="2606.08641" %}</p>
    <details>
      <summary>Research highlights</summary>
      <ul>
        <li>Learnable token pruning for gigapixel WSI reasoning: a lightweight scorer is optimized end-to-end from downstream supervision instead of relying on training-free spatial sampling.</li>
        <li>During training, a differentiable Soft Top-K turns scores into continuous token weights that gate variance-preserving noise injection, and a diagonal-attention denoiser recovers the features without cross-token leakage.</li>
        <li>At inference the gating and denoiser are removed and a deterministic Hard Top-K keeps just <strong>32 visual tokens</strong>, a <strong>128× reduction</strong> from the 4,096-token context, reaching <strong>73.32%</strong> overall accuracy on SlideBench (TCGA) versus 74.81% for the unpruned SlideChat baseline, with competitive zero-shot results on SlideBench (BCNB) and WSI-VQA.</li>
        <li>Preprint: <a href="https://arxiv.org/abs/2606.08641">arXiv:2606.08641</a>.</li>
      </ul>
    </details>
  </div>
</article>
</section>

<section id="-research-experience">
  <h2>Research experience</h2>
<div class="timeline">

  <div class="timeline-item">
    <div class="timeline-info">
      <div class="timeline-date">Sep 2024 – Jun 2028</div>
      <div class="timeline-logo">
        <img src="{{ '/images/UoN-Logo.jpg' | relative_url }}" alt="UoN">
      </div>
    </div>
    <div class="timeline-dot"></div>
    <div class="timeline-content">
      <h3>B.Sc. in Mathematics &amp; Applied Mathematics</h3>
      <p class="timeline-institution">University of Nottingham</p>
      <ul>
        <li>Relevant Coursework: Linear Algebra, Machine Learning, Deep Learning, Computer Vision.</li>
      </ul>
    </div>
  </div>

  <div class="timeline-item">
    <div class="timeline-info">
      <div class="timeline-date">Jul 2025 – Aug 2026</div>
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
      <div class="timeline-date">Jun 2026 – Present</div>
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
      <div class="timeline-date">Aug 2026 – Present</div>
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

</section>
