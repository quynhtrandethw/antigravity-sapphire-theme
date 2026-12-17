<div align="center">

<img src="./assets/logo.svg" width="88" height="88" alt="Antigravity Sapphire Theme Logo" />

# Antigravity Sapphire Theme

**Zero-Dependency 120 FPS Adaptive Glass UI, Wallpaper & Avatar Studio for Google Antigravity**

[![Version](https://img.shields.io/badge/Version-1.8.1-2b7fff?style=flat-square)](./package.json)
[![Antigravity](https://img.shields.io/badge/Antigravity-2.33%20%E2%80%93%202.41%2B-38bdf8?style=flat-square)](./README.md)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.0-38bdf8?style=flat-square)](https://nodejs.org/)
[![Dependencies](https://img.shields.io/badge/Dependencies-0%20Zero-10b981?style=flat-square)](./package.json)
[![Target FPS](https://img.shields.io/badge/Target%20FPS-60%20%7C%20120%20%7C%20144-818cf8?style=flat-square)](#configuration-reference)
[![License: MIT](https://img.shields.io/badge/License-MIT-0f172a?style=flat-square)](./LICENSE)

<p>
  <a href="#features">Features</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#customization">Customization</a> •
  <a href="#configuration-reference">Configuration</a> •
  <a href="#architecture">Architecture</a> •
  <a href="#troubleshooting">Troubleshooting</a>
</p>

</div>

---

## Overview

**Antigravity Sapphire Theme** transforms Google Antigravity (`2.33 – 2.41+`) with an adaptive Winter Noel galactic glass interface. Drop in any wallpaper and an offscreen color extractor re-themes the entire workspace—headers, sidebar, conversation cards, `Automations`, `Plugins`, `Overview`, `Settings`, avatar frames, and SVG ornaments—in under `2 ms` with zero third-party packages.

---

## Features

- **Wallpaper-Adaptive Color Engine (`Auto Sync`)**
  - Samples custom images (`.jpg`, `.png`, `.webp`, `.gif`, `.avif` up to `8 MB`) on a `48×27` offscreen canvas (`< 2 ms`) and clusters hues across 24 buckets to derive harmonious dark-glass tokens with legible foreground contrast.
  - Also includes 5 curated presets (`Sapphire`, `Sakura`, `Amber`, `Emerald`, `Violet`) and arbitrary custom hex accent overrides.

- **Built for Antigravity `2.33 – 2.41+`**
  - **2.41+ Glass Tokens & Inset Sheet Integration**: Translucent `--glass`, `--glass-border`, `--glass-highlight`, `--shell-canvas`, `.surface-glass`, `.agy-takeover-card`, `.agy-fastpick`, `.compact-tooltip`, and Browser overview row accents blend seamlessly into the active wallpaper palette.
  - **Built-in Browser Tab Preservation (`clip-path` Cutout)**: When an in-app Browser pane opens, the runtime isolates `[data-testid="wcv-browser-proxy"]` via `clip-path: polygon(evenodd, ...)` and an on-demand, `requestAnimationFrame`-coalesced `ResizeObserver` instead of disabling the background window-wide—including `2.41+` inset sheet panes and sashes. Wallpaper, Noel snowfall, sidebar, chat, titlebar, and the frosted browser omnibox stay intact while web content remains unobstructed.
  - **Glastic Sticky `Projects` Header**: Renders the sticky sidebar `Projects` bar as a translucent crystalline sapphire pill (`border-radius: 9px`, specular highlight border) rather than an opaque dark block, with smooth focus-ring suppression and thin translucent scrollbars.
  - **Collapse-to-Logo Sidebar**: Supports Antigravity `2.39+` (`[data-testid="app-logo-menu-trigger"]`) and `2.38` navigation clusters; collapsing the sidebar hides the secondary cluster and leaves the 4-color `"A"` emblem as a one-click reopen trigger.
  - **Crisp Model Glyphs & Interactive Noel Companions**: Supports `Argon`, `Gemini`, `Orchestrator`, `Claude`, `OpenAI`, `DeepSeek`, and `ZCode` with native 192px icon preservation and sharp vector fallbacks, paired with 120 FPS twinkling snowfall (`Hide snow` / `Show snow`) and interactive click-to-pet rosy-cheek companions with floating pixel hearts above the composer.

- **Crisp Typography & Low-Resource Performance**
  - Uses variable UI/code fonts (`Google Sans Flex`, `Inter`, `Segoe UI Variable Text`, `Google Sans Code`) with `1.62` chat line-height, frosted inline code pills, CSS `contain: layout style`, 1x-DPR `~40 FPS` snow canvas throttling, and auto-sleep to **0 FPS** when backgrounded or obscured by a full-window browser hole.
  - Avoids expensive CSS `:has()` selectors and avoids `backdrop-filter: blur` across chrome and scrolling containers.
  - Uses an owner-filtered `MutationObserver` coalesced at `90 ms` so active AI response streaming never triggers synchronous DOM churn.

- **Zero External Dependencies & Local-Only Security**
  - Pure Node.js (`>= 22.0.0`) standard library + dependency-free browser runtime.
  - Connects exclusively over local loopback `127.0.0.1` CDP (`Page`, `Runtime`, `Target`), validates image magic bytes strictly (`MAX_IMAGE_BYTES = 8 MB`), blocks credential paths, and never accesses Antigravity's conversation SQLite databases.

---

## Quick Start

### Prerequisites

- **Node.js `>= 22.0.0`** (`node -v`)
- **Google Antigravity `2.33 – 2.41+`** launched with `--remote-debugging-port=0` enabled (see [Troubleshooting](#troubleshooting) if CDP discovery returns `0` windows)

### Installation

```bash
git clone https://github.com/quynhtrandethw/antigravity-sapphire-theme.git
cd antigravity-sapphire-theme
npm run install:theme
```

No `npm install` step is needed. `install:theme` installs the plugin to `~/.gemini/config/plugins/antigravity-sapphire-theme`, initializes `~/.gemini/config/antigravity-sapphire-theme.json` with `120 FPS` and `Auto Sync` defaults, and starts the single-instance background daemon.

---

## Customization

All changes apply live to running Antigravity windows with zero restart required.

### Option 1: In-App Studio UI (Recommended)

Open **Settings -> Appearance** inside Antigravity and scroll down to **Sapphire Theme Studio**:

| Section | Controls |
| :--- | :--- |
| **Background** | `Change Background` (local file picker + automatic palette sync), `Default BG`, `Fit: Cover / Contain`, sliders for `Opacity`, `Dim`, and `Blur` |
| **Color Palette** | `Auto (Sync BG)` adaptive extractor, 5 presets (`Sapphire`, `Sakura`, `Amber`, `Emerald`, `Violet`), and `Custom Accent` color picker |
| **Chat Avatars** | `Sync Both Avatars` (shared image), individual `User` / `AI` uploads, `24–44 px` size slider, `Circle / Soft` corner toggle, `Reset Avatars` |
| **Performance & Effects** | Live switcher for `60 / 120 / 144 FPS` plus toggles for `Glass UI`, `AI Cards`, `Bubble Frame`, and `Mascots` |

### Option 2: Command-Line Interface (`npm run customize`)

```bash
# Set a custom wallpaper and auto-sync the UI palette
npm run customize -- --wallpaper ./path/to/background.jpg

# Apply one avatar image to both User and AI messages
npm run customize -- --avatar ./path/to/avatar.png

# Or configure separate User and AI avatars
npm run customize -- --user-avatar ./me.png --agent-avatar ./ai.webp

# Select a built-in palette preset or custom hex accent
npm run customize -- --palette sakura
npm run customize -- --accent "#ff6b9d"

# Tune target FPS and wallpaper presentation
npm run customize -- --fps 120 --opacity 0.88 --dim 0.10 --blur 0 --fit cover

# Save configuration without pushing to a live CDP window
npm run customize -- --palette emerald --no-live

# Restore default settings
npm run customize -- --reset
```

---

## How Adaptive Palette Sync Works

```text
  Selected Wallpaper (Studio UI or CLI)
                  │
                  ▼
    Magic-Byte & 8 MB Guard (src/config.mjs)
                  │
                  ▼
    48×27 Offscreen Canvas Sampling (< 2 ms)
     └─ Filters dark/neutral pixels, scores 24 hue buckets by chroma
                  │
                  ▼
    Adaptive Token Generation (src/runtime/palette.js)
     ├─ Deep glass surfaces & translucent Glastic sticky Projects bar
     ├─ High-contrast foreground, links, active pills & selection tints
     └─ Glow borders, avatar rings & recolored corner/butterfly SVGs
                  │
                  ▼
    Live Style Injection & 120 FPS Canvas Loop
```

---

## Configuration Reference

User preferences are stored atomically at `~/.gemini/config/antigravity-sapphire-theme.json`:

| Key | Default | Allowed Values & Notes |
| :--- | :---: | :--- |
| `enabled` | `true` | Master toggle (`true` \| `false`) |
| `targetFps` | `120` | `60` \| `120` \| `144` — Canvas animation frame rate target |
| `pollIntervalMs` | `4000` | `1500`–`15000` ms — Re-scan interval for newly opened Antigravity windows |
| `theme.paletteMode` | `"auto"` | `"auto"` \| `"sapphire"` \| `"sakura"` \| `"amber"` \| `"emerald"` \| `"violet"` \| `"custom"` |
| `theme.customAccent` | `"#2b7fff"` | Hex color `#rrggbb` used when `paletteMode` is `"custom"` |
| `wallpaper.enabled` | `true` | Enable or disable custom background rendering |
| `wallpaper.opacity` | `0.85` | `0.05`–`0.95` — Wallpaper opacity |
| `wallpaper.dimOverlay` | `0.08` | `0`–`0.85` — Contrast-boosting dark scrim over the wallpaper |
| `wallpaper.blurPx` | `0` | `0`–`24` px — Optional wallpaper blur (`0` recommended for best performance) |
| `wallpaper.fit` | `"cover"` | `"cover"` \| `"contain"` |
| `avatars.sizePx` | `32` | `24`–`44` px — Rendered avatar dimensions in chat |
| `avatars.radiusPct` | `50` | `8`–`50` % (`50` = circular, lower = rounded square) |
| `ui.glassShell` | `true` | Crystal header, sidebar, modals, and Glastic sticky `Projects` bar |
| `ui.compactPills` | `true` | Compact bottom toolbar selector pills inside the composer |
| `ui.glassCards` | `true` | Translucent card framing for AI responses and panels |
| `ui.doubleBubble` | `true` | Dual-layered aurora border & Noel corners on user message bubbles |
| `ui.mascots` | `true` | 120 FPS Noel snowfall & pixel companions above the composer |

---

## Management Commands

```bash
# Inspect plugin install state, daemon PID, target FPS, and attached CDP windows
npm run status

# Run the automated test suite (CSS safety, palette math, DOM injection, CLI & privacy checks)
npm test

# Uninstall the theme and restore the native Antigravity DOM
npm run uninstall:theme

# Uninstall and remove ~/.gemini/config/antigravity-sapphire-theme.json
npm run uninstall:theme -- --purge
```

---

## Architecture

```text
.
├── assets/
│   ├── avatars/furina-80.webp              # Default compact WebP avatar (~1.7 KB)
│   ├── wallpapers/shorekeeper-butterfly.jpg # Default background wallpaper (~146 KB)
│   └── logo.svg                            # Plugin icon
├── config/
│   └── default-theme.json                  # Default theme preset (120 FPS, Auto Sync)
├── scripts/
│   ├── install.mjs                         # Plugin installer & background daemon launcher
│   ├── customize.mjs                       # CLI for live theme, wallpaper & avatar updates
│   ├── status.mjs                          # Runtime status, PID & CDP diagnostic output
│   └── uninstall.mjs                       # Clean DOM teardown & file removal
├── sidecars/daemon/sidecar.json            # Sidecar manifest for background execution
├── src/
│   ├── cdp.mjs                             # Minimal local-loopback CDP client (127.0.0.1)
│   ├── config.mjs                          # Atomic config store & magic-byte image validator
│   ├── daemon.mjs                          # Single-instance daemon (PID lock + RPC handler)
│   └── runtime/
│       ├── palette.js                      # Wallpaper chroma extractor & contrast palette builder
│       ├── css.js                          # Pure-ASCII CSS & SVG ornament generator
│       ├── mascots.js                      # 120 FPS Noel snowfall & pixel companion renderer
│       ├── client.js                       # Client controller, browser cutout & Settings Studio UI
│       └── bundle.mjs                      # Browser payload bundler & teardown script
├── test/theme.test.mjs                     # End-to-end node:test suite
├── package.json
├── plugin.json
└── LICENSE
```

---

## Troubleshooting

- **Theme installed, but Antigravity looks unchanged**
  Run `npm run status`. If `antigravityPages` is `0`, verify that your Antigravity launch shortcut ends with `--remote-debugging-port=0` (for example in the **Target** field on Windows), then fully restart Antigravity so the debugging port is active.
- **Text readability feels slightly low over a bright wallpaper**
  Increase `Dim` (`0.12`–`0.22`) or add slight wallpaper `Blur` (`2`–`4 px`) in **Settings -> Appearance -> Sapphire Theme Studio** (or via `--dim 0.16`).
- **Keep one fixed accent color regardless of wallpaper changes**
  Switch `Color Palette` from `Auto (Sync BG)` to `Sapphire`, `Sakura`, `Amber`, `Emerald`, `Violet`, or set `--accent "#hex"`.

---

## License

Licensed under the [MIT License](./LICENSE).
