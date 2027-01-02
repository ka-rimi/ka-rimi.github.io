---
layout: page
permalink: /ai-ic-design/
title: AI IC design
description: Quickstart guide for installing IIC-OSIC-TOOLS (OpenPDK), connecting AI coding agents to it, and exploring curated resources.
nav: true
nav_order: 4
---

<div class="ai-ic-cta">
  <div class="ai-ic-cta-body">
    <p class="ai-ic-cta-label">Resource Directory</p>
    <h3 class="ai-ic-cta-title">Browse Tools, Repos, OpenPDKs, Benchmarks &amp; Links</h3>
    <p class="ai-ic-cta-desc">
      Searchable, categorized list of 44 curated resources — AI agents, Virtuoso/MCP bridges, OpenPDKs, Xschem/ngspice/KLayout flows,
      benchmarks, profiles, and LinkedIn posts.
    </p>
  </div>
  <a class="ai-ic-cta-arrow" href="{{ '/ai-ic-design/tools/' | relative_url }}" aria-label="Browse the AI IC design resource directory">
    <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
  </a>
</div>

<section class="ai-ic-step-section" id="install-iic-osic" markdown="1">

<h2 class="ai-ic-heading">
  <i class="fa-solid fa-screwdriver-wrench" aria-hidden="true"></i>
  1. Install IIC-OSIC-TOOLS (OpenPDK Environment)
</h2>

[IIC-OSIC-TOOLS](https://github.com/iic-jku/IIC-OSIC-TOOLS) (from JKU Linz) bundles Xschem, ngspice, KLayout, Magic, Netgen, OpenROAD, Yosys, and OpenLane inside one Docker container — with `sky130A`, `gf180mcuD`, `ihp-sg13g2`, `ihp-sg13cmos5l`, and `asap7` pre-installed.

<div class="ai-ic-video-card">
  <a class="ai-ic-video-thumbnail" href="https://www.youtube.com/watch?v=MdywD87-DVg" target="_blank" rel="noopener noreferrer" aria-label="Watch the IIC-OSIC-TOOLS GF180MCU tutorial on YouTube">
    <img src="https://i.ytimg.com/vi/MdywD87-DVg/hqdefault.jpg" alt="Tutorial using Xschem and ngspice with gf180mcu (part 1)" loading="lazy">
  </a>
  <div class="ai-ic-video-body">
    <p class="ai-ic-cta-label"><i class="fa-brands fa-youtube" aria-hidden="true"></i> Video Tutorial</p>
    <h3><a href="https://www.youtube.com/watch?v=MdywD87-DVg" target="_blank" rel="noopener noreferrer">Tutorial using Xschem and ngspice with gf180mcu (part 1)</a></h3>
    <p>Step-by-step walkthrough by IIC-OSIC-TOOLS covering setup, schematic capture, and simulation with the GF180MCU PDK.</p>
  </div>
</div>

### Quick Installer (Recommended)

**Linux / macOS (Bash):**

```bash
curl -fsSL https://osic.tools/install.sh | bash
```

**Windows 10 / 11 (PowerShell as Administrator):**

```powershell
powershell -c "irm https://osic.tools/install.ps1 | iex"
```

### Option B — Manual Clone & Launch

If you already have Docker Desktop installed, clone the repo and start either the browser GUI (noVNC) or a headless shell:

```bash
git clone --depth=1 https://github.com/iic-jku/IIC-OSIC-TOOLS.git
cd IIC-OSIC-TOOLS

# Graphical desktop (XFCE in browser via noVNC)
./start_vnc.sh

# Or headless CLI shell (ideal for scripting & AI agents)
./start_shell.sh
```

### Select Your OpenPDK

Inside the container, switch PDKs by exporting environment variables (or placing them in your project's `.designinit`):

```bash
# GlobalFoundries GF180MCU (as in the video tutorial)
export PDK=gf180mcuD
export PDKPATH=$PDK_ROOT/$PDK
export STD_CELL_LIBRARY=gf180mcu_fd_sc_mcu7t5v0
export SPICE_USERINIT_DIR=$PDKPATH/libs.tech/ngspice
export KLAYOUT_PATH=$PDKPATH/libs.tech/klayout

# SkyWater SKY130
export PDK=sky130A
export PDKPATH=$PDK_ROOT/$PDK
export STD_CELL_LIBRARY=sky130_fd_sc_hd
```

</section>

<section class="ai-ic-step-section" id="link-ai" markdown="1">

<h2 class="ai-ic-heading">
  <i class="fa-solid fa-robot" aria-hidden="true"></i>
  2. Link AI Coding Agents to IIC-OSIC-TOOLS
</h2>

Because your project folder is mounted inside the container, any coding agent on your host machine (Claude Code, Codex, Cursor, Antigravity, etc.) can edit schematics, SPICE netlists, and Python scripts locally while running simulations and DRC/LVS directly inside `IIC-OSIC-TOOLS`.

### Step 1 — Run EDA Tools Headlessly via `docker exec`

Keep your `IIC-OSIC-TOOLS` container running, find its name, and invoke `ngspice`, `magic`, or `klayout` directly:

```bash
# Find the running container name
docker ps

# Run a headless ngspice simulation inside the container
docker exec -it <container_name> bash -lc "cd /foss/designs/my_amp && ngspice -b tb_amp.spice"
```

### Step 2 — Add a Short `AGENTS.md` in Your Design Repo

Give the AI agent clear instructions on the target PDK, simulator, and where outputs live:

```markdown
# IC Design Agent Instructions

- Run EDA tools inside the running `IIC-OSIC-TOOLS` container via `docker exec`.
- Target PDK: `gf180mcuD` (or `sky130A` / `ihp-sg13g2`).
- Schematic: Xschem (`.sch`) -> netlist (`.spice`) -> simulate with `ngspice -b`.
- Prefer `$TOOLS/sak` JSON summary scripts over parsing raw DRC/LVS logs.
```

### Step 3 — Use Built-in JSON Helpers for Clean Agent Feedback

`IIC-OSIC-TOOLS` includes `$TOOLS/sak` scripts that print compact JSON instead of verbose text logs — much more reliable for LLM loops:

- `sak-report.py` — Summarizes DRC (KLayout `lyrdb`, Magic, `gdscheck`) and LVS (KLayout `lvsdb`, Netgen) reports as JSON.
- `sak-gds-info.py` — Inspects layers, bounding box, cell hierarchy, and labels of GDSII/OASIS files.
- `sak-run-summary.py` — Summarizes timing slack, violations, checks, area, and runtime from LibreLane runs.
- `sak-job.py` — Runs long simulations/flows detached and polls `status`, `wait`, or `tail`.

### Step 4 — Plug In Analog Agent Skills & Bridges (Optional)

- [analog-agents](https://github.com/Arcadia-1/analog-agents) & [ams-skills](https://github.com/Arcadia-1/ams-skills) — Reusable analog/AMS checklists, skills, and runnable testbenches (SAR ADC, PLL, op amp, LDO, bandgap, Verilog-A).
- [analog-canvas](https://github.com/cascode-ai/analog-canvas) — Auditable agentic workflow with circuit assets and SPICE fixtures.
- [virtuoso-bridge-lite](https://github.com/Arcadia-1/virtuoso-bridge-lite) — If you also work with commercial tools, exposes Cadence Virtuoso and Spectre to AI agents via Python, SKILL, CLI, or MCP.
