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
  Cited <strong data-scholar-total>{{ total_citations }}</strong> times according to
  <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Google Scholar</a>
  (updated <span data-scholar-updated>{{ site.data.citations.metadata.last_updated | date: "%b %-d, %Y" }}</span>). The blue badge under each paper shows its own citation count.
</p>

<p class="reuse-note">
  If you need a high-resolution version of any figure or table from my papers, or the datasets behind them, please
  <a href="mailto:{{ site.email }}">email me</a>. I'm happy to share them.
</p>

<div class="topic-filter" role="group" aria-label="Filter publications by topic">
  <button type="button" class="btn btn-sm topic-btn active" data-topic="all" aria-pressed="true">All</button>
  <button type="button" class="btn btn-sm topic-btn" data-topic="magnetosphere" aria-pressed="false">Magnetospheric turbulence</button>
  <button type="button" class="btn btn-sm topic-btn" data-topic="solarwind" aria-pressed="false">Solar wind</button>
  <button type="button" class="btn btn-sm topic-btn" data-topic="markov" aria-pressed="false">Markov processes</button>
  <button type="button" class="btn btn-sm topic-btn" data-topic="lss" aria-pressed="false">Large-scale structure</button>
</div>

{% include bib_search.liquid %}

<div class="publications">

<section class="pub-section">
<h2 class="bibliography-section" id="peer-reviewed">Peer-reviewed papers</h2>
{% bibliography --group_by none --query @article %}
</section>

<section class="pub-section">
<h2 class="bibliography-section" id="other">Other publications</h2>
{% bibliography --group_by none --query @misc %}
</section>

<section class="pub-section">
<h2 class="bibliography-section" id="conferences">Conference contributions</h2>
<p class="text-muted small">Abstracts, posters and talks. More details and materials on the <a href="{{ '/projects/' | relative_url }}">Conferences &amp; Projects</a> page.</p>
{% bibliography --group_by none --query @inproceedings %}
</section>

<section class="pub-section">
<h2 class="bibliography-section" id="theses">Theses</h2>
{% bibliography --group_by none --query @phdthesis %}
{% bibliography --group_by none --query @mastersthesis %}
{% bibliography --group_by none --query @thesis %}
</section>

</div>

<script>
  // Topic filter: each entry carries data-topics (from the "topics" field in papers.bib).
  // The choice is kept in the URL as ?topic=..., so a filtered list can be shared.
  document.addEventListener("DOMContentLoaded", function () {
    var buttons = document.querySelectorAll(".topic-btn");
    var items = document.querySelectorAll(".publications .bibliography > li");

    function topicsOf(li) {
      var row = li.querySelector("[data-topics]");
      return row ? row.getAttribute("data-topics").split(/\s+/) : [];
    }

    buttons.forEach(function (btn) {
      var topic = btn.getAttribute("data-topic");
      if (topic === "all") return;
      var n = 0;
      items.forEach(function (li) {
        if (topicsOf(li).indexOf(topic) !== -1) n++;
      });
      btn.insertAdjacentHTML("beforeend", ' <span class="topic-count">' + n + "</span>");
    });

    function apply(topic) {
      buttons.forEach(function (btn) {
        var on = btn.getAttribute("data-topic") === topic;
        btn.classList.toggle("active", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
      items.forEach(function (li) {
        li.classList.toggle("topic-hidden", topic !== "all" && topicsOf(li).indexOf(topic) === -1);
      });
      document.querySelectorAll(".pub-section").forEach(function (section) {
        var visible = section.querySelectorAll(".bibliography > li:not(.topic-hidden)").length;
        section.classList.toggle("topic-hidden", visible === 0);
        section.querySelectorAll("ol.bibliography").forEach(function (ol) {
          ol.classList.toggle("topic-hidden", ol.querySelectorAll(":scope > li:not(.topic-hidden)").length === 0);
        });
      });
      var url = new URL(window.location.href);
      if (topic === "all") url.searchParams.delete("topic");
      else url.searchParams.set("topic", topic);
      history.replaceState(null, "", url);
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        apply(btn.getAttribute("data-topic"));
      });
    });

    var start = new URLSearchParams(window.location.search).get("topic");
    if (start && document.querySelector('.topic-btn[data-topic="' + start + '"]')) apply(start);
  });
</script>
