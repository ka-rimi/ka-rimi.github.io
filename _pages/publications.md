---
layout: page
permalink: /publications/
title: publications
description: Publications ordered by Google Scholar citation count (highest first).
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<p class="text-muted">
  Sorted by citation count from
  <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}&amp;hl=en">Google Scholar</a>
  {% if site.data.citations.metadata.last_updated %}
    (citations last updated {{ site.data.citations.metadata.last_updated }}).
  {% endif %}
</p>

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">

{% bibliography %}

</div>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".publications ol.bibliography").forEach(function (list) {
      var items = Array.from(list.querySelectorAll(":scope > li"));
      items.sort(function (a, b) {
        var elA = a.querySelector("[data-citations]");
        var elB = b.querySelector("[data-citations]");
        var citA = elA ? parseInt(elA.getAttribute("data-citations"), 10) || 0 : 0;
        var citB = elB ? parseInt(elB.getAttribute("data-citations"), 10) || 0 : 0;
        if (citB !== citA) return citB - citA;
        var yearA = elA ? parseInt(elA.getAttribute("data-year"), 10) || 0 : 0;
        var yearB = elB ? parseInt(elB.getAttribute("data-year"), 10) || 0 : 0;
        return yearB - yearA;
      });
      items.forEach(function (item) {
        list.appendChild(item);
      });
    });
  });
</script>
