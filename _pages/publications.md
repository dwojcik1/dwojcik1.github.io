---
layout: page
permalink: /publications/
title: Publications
description: My peer-reviewed papers (including those in review), other publications, conference contributions (abstracts, posters and talks), and theses. Use the buttons under each entry to read the abstract, open the paper, download the PDF, or copy the BibTeX citation. If you use any of this work, please cite it. I'm always happy to discuss it!
nav: true
nav_order: 2
social: true # includes social icons at the bottom of the page
---

<!-- _pages/publications.md -->

{% assign total_citations = 0 %}
{% for paper in site.data.citations.papers %}{% assign total_citations = total_citations | plus: paper[1].citations %}{% endfor %}

<p class="citation-summary">
  Cited <strong>{{ total_citations }}</strong> times according to
  <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Google Scholar</a>
  (updated {{ site.data.citations.metadata.last_updated | date: "%b %-d, %Y" }}). The blue badge under each paper shows its own citation count.
</p>

{% include bib_search.liquid %}

<div class="publications">

<h2 class="bibliography-section" id="peer-reviewed">Peer-reviewed papers</h2>
{% bibliography --group_by none --query @article %}

<h2 class="bibliography-section" id="other">Other publications</h2>
{% bibliography --group_by none --query @misc %}

<h2 class="bibliography-section" id="conferences">Conference contributions</h2>
<p class="text-muted small">Abstracts, posters and talks. More details and materials on the <a href="{{ '/projects/' | relative_url }}">Conferences &amp; Projects</a> page.</p>
{% bibliography --group_by none --query @inproceedings %}

<h2 class="bibliography-section" id="theses">Theses</h2>
{% bibliography --group_by none --query @phdthesis %}
{% bibliography --group_by none --query @mastersthesis %}
{% bibliography --group_by none --query @thesis %}

</div>
