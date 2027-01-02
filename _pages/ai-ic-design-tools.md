---
layout: page
permalink: /ai-ic-design/tools/
title: AI IC design tools
description: Categorized list of GitHub repositories, OpenPDKs, IC design tools, benchmarks, and useful links.
nav: false
---

<p class="ai-ic-back">
  <a href="{{ '/ai-ic-design/' | relative_url }}">
    <i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Back to AI IC design tutorial
  </a>
</p>

<div class="ai-ic-controls">
  <input
    type="text"
    id="ai-ic-search"
    class="search bibsearch-form-input"
    spellcheck="false"
    autocomplete="off"
    placeholder="Filter by name, tool, PDK, or keyword..."
  >
  <div class="ai-ic-filters" role="group" aria-label="Filter by category">
    <button type="button" class="ai-ic-pill active" data-filter="all">All</button>
    {% for group in site.data.ai_ic_design %}
      <button type="button" class="ai-ic-pill" data-filter="{{ group.id }}">
        {% if group.icon %}<i class="{{ group.icon }}" aria-hidden="true"></i> {% endif %}{{ group.category }}
      </button>
    {% endfor %}
  </div>
</div>

<div class="ai-ic-directory">
  {% for group in site.data.ai_ic_design %}
    <section class="ai-ic-section" id="{{ group.id }}" data-category="{{ group.id }}">
      <h2 class="ai-ic-heading">
        {% if group.icon %}<i class="{{ group.icon }}" aria-hidden="true"></i> {% endif %}{{ group.category }}
      </h2>
      {% if group.description %}
        <p class="ai-ic-section-desc">{{ group.description }}</p>
      {% endif %}
      <div class="ai-ic-grid">
        {% for item in group.items %}
          <a
            class="ai-ic-card"
            href="{{ item.url }}"
            target="_blank"
            rel="noopener noreferrer"
            data-search="{{ item.name | downcase }} {{ item.type | downcase }} {{ item.description | downcase }} {{ item.tags | join: ' ' | downcase }} {{ group.category | downcase }}"
          >
            <div class="ai-ic-card-top">
              <h3 class="ai-ic-card-title">{{ item.name }}</h3>
              {% if item.type %}
                <span class="ai-ic-badge">{{ item.type }}</span>
              {% endif %}
            </div>
            <p class="ai-ic-card-desc">{{ item.description }}</p>
            {% if item.tags and item.tags.size > 0 %}
              <div class="ai-ic-tags">
                {% for tag in item.tags %}
                  <span class="ai-ic-tag">{{ tag }}</span>
                {% endfor %}
              </div>
            {% endif %}
          </a>
        {% endfor %}
      </div>
    </section>
  {% endfor %}
  <p class="ai-ic-empty" id="ai-ic-empty" style="display: none">No resources match your filter.</p>
</div>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    var searchInput = document.getElementById("ai-ic-search");
    var pills = Array.from(document.querySelectorAll(".ai-ic-pill"));
    var sections = Array.from(document.querySelectorAll(".ai-ic-section"));
    var emptyMsg = document.getElementById("ai-ic-empty");
    var activeFilter = "all";

    function applyFilter() {
      var query = (searchInput.value || "").trim().toLowerCase();
      var totalVisible = 0;

      sections.forEach(function (section) {
        var cat = section.getAttribute("data-category");
        var catMatch = activeFilter === "all" || cat === activeFilter;
        var sectionVisible = 0;

        section.querySelectorAll(".ai-ic-card").forEach(function (card) {
          var haystack = card.getAttribute("data-search") || "";
          var show = catMatch && (!query || haystack.indexOf(query) !== -1);
          card.style.display = show ? "" : "none";
          if (show) {
            sectionVisible++;
            totalVisible++;
          }
        });

        section.style.display = sectionVisible > 0 ? "" : "none";
      });

      emptyMsg.style.display = totalVisible === 0 ? "" : "none";
    }

    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        pills.forEach(function (p) {
          p.classList.remove("active");
        });
        pill.classList.add("active");
        activeFilter = pill.getAttribute("data-filter");
        applyFilter();
      });
    });

    searchInput.addEventListener("input", applyFilter);
  });
</script>
