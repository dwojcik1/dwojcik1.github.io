---
layout: page
title: Conferences & Projects
permalink: /projects/
description: International conferences and workshops where I have presented my work, with abstracts, posters and slides. You're welcome to download any materials that interest you, but please cite them if you use them in your own work. If you have any questions, don't hesitate to reach out!
nav: true
nav_order: 3
display_categories: ["2023", "2024", "2025", "2026", "2027"]
horizontal: false
---

<!-- pages/projects.md : conferences grouped in tabs by year; the current year opens by default -->

{% assign years = page.display_categories %}
{% assign default_year = "2026" %}

<ul class="nav nav-tabs year-tabs" id="conference-years" role="tablist">
  {% for year in years %}
    <li class="nav-item" role="presentation">
      <a
        class="nav-link{% if year == default_year %} active{% endif %}"
        id="tab-{{ year }}"
        data-toggle="tab"
        href="#y{{ year }}"
        role="tab"
        aria-controls="y{{ year }}"
        aria-selected="{% if year == default_year %}true{% else %}false{% endif %}"
      >{{ year }}</a>
    </li>
  {% endfor %}
  <li class="nav-item" role="presentation">
    <a class="nav-link" id="tab-projects" data-toggle="tab" href="#projects" role="tab" aria-controls="projects" aria-selected="false">Projects</a>
  </li>
</ul>

<div class="tab-content projects pt-4" id="conference-years-content">
  {% for year in years %}
    {% assign year_projects = site.projects | where: "category", year | sort: "importance" %}
    <div
      class="tab-pane fade{% if year == default_year %} show active{% endif %}"
      id="y{{ year }}"
      role="tabpanel"
      aria-labelledby="tab-{{ year }}"
    >
      {% if year_projects.size > 0 %}
        <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3">
          {% for project in year_projects %}
            {% include projects.liquid %}
          {% endfor %}
        </div>
      {% else %}
        <p class="text-muted empty-year">No conferences in {{ year }} yet. Stay tuned!</p>
      {% endif %}
    </div>
  {% endfor %}

  <div class="tab-pane fade" id="projects" role="tabpanel" aria-labelledby="tab-projects">
    {% for rp in site.data.research_projects %}
      <div class="card research-project mb-4">
        <div class="card-body">
          <div class="rp-meta">
            <span class="rp-period">{{ rp.period }}</span>
            <span class="badge rp-status rp-{{ rp.status }}">{{ rp.status }}</span>
          </div>
          <h2 class="card-title">{{ rp.title }}</h2>
          <p class="rp-host">{{ rp.where | markdownify | remove: '<p>' | remove: '</p>' | strip }}</p>
          <p class="rp-people">
            {{ rp.people }}. Role: {{ rp.role }}.{% if rp.grant %} {{ rp.grant }}.{% endif %}{% if rp.support %} {{ rp.support }}.{% endif %}
          </p>
          <p class="card-text">{{ rp.summary }}</p>
        </div>
      </div>
    {% endfor %}
  </div>
</div>

<script>
  // Open the tab named in the URL hash (e.g. /projects/#y2024) and keep the hash in sync.
  document.addEventListener("DOMContentLoaded", function () {
    if (window.location.hash && window.jQuery) {
      var link = document.querySelector('#conference-years a[href="' + window.location.hash + '"]');
      if (link) jQuery(link).tab("show");
    }
    if (window.jQuery) {
      jQuery('#conference-years a[data-toggle="tab"]').on("shown.bs.tab", function (e) {
        history.replaceState(null, "", e.target.getAttribute("href"));
      });
    }
  });
</script>
