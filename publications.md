---
layout: homepage
title: Publications
---

<style>
  .publication-cover {
    margin: 0 0 24px;
  }

  .publications-page-title {
    margin-top: 0;
  }

  .publication-cover img {
    aspect-ratio: 3 / 1;
    border-radius: 8px;
    display: block;
    object-fit: cover;
    object-position: center 76%;
    width: 100%;
  }

  .publication-cover figcaption {
    color: var(--site-muted, #6b7280);
    font-size: 12px;
    margin-top: 6px;
  }

  .working-papers {
    margin: 18px 0 28px;
    padding-left: 1.35rem;
  }

  .working-papers li {
    margin-bottom: 0.85rem;
  }

  .working-paper-title {
    color: var(--site-blue);
    font-weight: 700;
  }
</style>

<h2 class="publications-page-title no-outline">Full Publications</h2>

<figure class="publication-cover">
  <img src="{{ '/assets/img/publication/como-lake.jpg' | relative_url }}" alt="Como Lake photographed by Wenrui">
  <figcaption>cover image: Como Lake 📷 Wenrui</figcaption>
</figure>

You can download available full-text PDFs directly from this page.<br>
†Equal Contribution, *Corresponding Author

## Publications

{% include selected_publications.md items=site.data.publications.all %}

## Working Papers

<ol class="working-papers">
  <li>Dalin Lyu†, Chenguang Li†, Jiaying Li, <strong>Wenrui Xu</strong>, Xiaoyu Guan, Yi Wang, Yong Huo, and Tiantian Li*. <span class="working-paper-title">Urban Cardiac Emergency Survival Inequities from Seen Infrastructure and Unseen Operations.</span> Revised manuscript under review at <em>Nature Cities</em>, 2026.</li>
  <li><strong>Wenrui Xu</strong>, Xinyi Zhang, and Lu Liang*. <span class="working-paper-title">Scaling Property-Level Wildfire Risk Assessment in California with Fine-Tuned Vision-Language Models and Prediction-Powered Inference.</span> Manuscript in preparation, 2026.</li>
  <li>Dalin Lyu†, <strong>Wenrui Xu†</strong>, Weihang Wang, Chen Gao, Wei Zhuang*, and Yong Li*. <span class="working-paper-title">Vision Language Models Follow Human Aesthetic Trends Despite Systematic Biases.</span> Manuscript in preparation, 2026.</li>
  <li><strong>Wenrui Xu</strong> and Lu Liang*. <span class="working-paper-title">Temperature–Pollutant Coupling and Compound Heatwave–Air Pollution Hazards Across the United States.</span> Manuscript in preparation, 2026.</li>
</ol>
