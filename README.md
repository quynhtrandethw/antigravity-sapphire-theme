<div align="center">

<img src="./assets/logo.svg" width="88" height="88" alt="Antigravity Sapphire Theme Logo" />

# Antigravity Sapphire Theme

**Zero-Dependency 120 FPS Glastic Glass Studio, 12 Curated Themes & 3-Mode Desktop Companions for Google Antigravity**

[![Version](https://img.shields.io/badge/Version-2.0.0-2b7fff?style=flat-square)](./package.json)
[![Antigravity](https://img.shields.io/badge/Antigravity-2.33%20%E2%80%93%202.41%2B-38bdf8?style=flat-square)](./README.md)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.0-38bdf8?style=flat-square)](https://nodejs.org/)
[![Dependencies](https://img.shields.io/badge/Dependencies-0%20Zero-10b981?style=flat-square)](./package.json)
[![Target FPS](https://img.shields.io/badge/Target%20FPS-60%20%7C%20120%20%7C%20144-818cf8?style=flat-square)](#configuration-reference)
[![License: MIT](https://img.shields.io/badge/License-MIT-0f172a?style=flat-square)](./LICENSE)

<p>
  <a href="#features">Features</a> •
  <a href="#12-handcrafted-glastic-themes">12 Themes</a> •
  <a href="#dual-ai-companions--3-roaming-modes">Dual Pets</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#customization">Customization</a> •
  <a href="#configuration-reference">Configuration</a> •
  <a href="#architecture">Architecture</a>
</p>

</div>

---

## Overview

**Antigravity Sapphire Theme (`v2.0.0`)** transforms Google Antigravity (`2.33 – 2.41+`) with **12 bespoke translucent Glastic themes**, matching theme-reactive ambient weather FX, recolored sidebar & composer SVG accents, and **Claude + Official 4-Color Gemini Pixel Companions** that react live to your coding workflow—including roaming freely across your Windows desktop outside Antigravity.

---

## Features

### 12 Handcrafted Glastic Themes
One click in **Settings -> Appearance -> Sapphire Theme Studio** (or via CLI) swaps the background wallpaper, frosted glass tokens, sidebar icon colors, Orchestrator effort slider accents, corner SVG ornaments, chat bubble borders, pet accessories, and ambient particle effects in unison.

| Preset ID | Name | Visual Palette & Mood | Weather FX |
| :--- | :--- | :--- | :--- |
| `sapphire-winter` | **Sapphire Winter** *(Default)* | Deep sapphire `#040a18`, ice cyan `#67e8f9`, indigo `#818cf8` | Twinkling snow |
| `thunder-flash` | **Thunder Flash** | Storm navy `#060d26`, electric amber `#f5b731`, cyan arc `#38e8ff` | Electric sparks |
| `astral-halo` | **Astral Halo** | Misty slate `#0c141d`, celestial gold `#e8c47c`, ice aura `#a5e3f2` | Golden stardust |
| `jade-dragon` | **Jade Dragon** | Veridian `#061513`, emerald `#10b981`, coral contrast `#f45b69` | Jade petals |
| `nebula-mirror` | **Nebula Mirror** | Cosmic violet `#0c061c`, orchid `#b56bff`, star gold `#f5c97a` | Astral glints |
| `frost-katana` | **Frost Katana** | Tactical teal `#05131a`, glacial cyan `#38e8ff`, crimson edge `#ff4d6d` | Frost sparks |
| `prism-shards` | **Prism Shards** | Twilight indigo `#0c0f26`, periwinkle `#7c7aff`, prism sky `#67d8ff` | Refracted shards |
| `crimson-noel` | **Crimson Noel** | Arctic blue `#07142b`, holiday crimson `#ff3d5e`, gold `#ffd166` | Festive snowfall |
| `verdant-clover` | **Verdant Clover** | Forest canopy `#07170d`, chartreuse `#65d63e`, dew glow `#b8ff6b` | Rising fireflies |
| `dawn-horizon` | **Dawn Horizon** | Dawn navy `#09111f`, sunrise amber `#f59e42`, sky blue `#7cc6ff` | Morning embers |
| `seraphic-sky` | **Seraphic Sky** | Eclipse indigo `#0d0f2b`, rose neon `#ff79c6`, lavender `#c4b5fd` | Drifting feathers |
| `celestial-prism` | **Celestial Prism** | Cobalt `#050c24`, prism azure `#38b6ff`, amethyst `#b078ff` | Prism starlight |

> Prefer your own image? Upload any local `.jpg`, `.png`, `.webp`, `.gif`, or `.avif` (`<= 8 MB`) and the 24-bucket chroma extractor (`src/runtime/palette.js`) automatically builds a matching high-contrast glass palette in `< 2 ms`.

---

### Dual AI Companions & 3 Roaming Modes
- **Claude Pet**: Terracotta coral pixel crab (`#d97757`, `#f0a37e`, rosy cheeks) with theme-matched seasonal gear.
- **Gemini 4-Color Pet**: Styled directly from the official 4-color Gemini star palette—**Red crown** (`#ea4335`), **Yellow cheek** (`#fbbc04`), **Green paws** (`#34a853`), and **Blue flank** (`#4285f4`) with a crisp white star glint (`#ffffff`).
- **Live Activity Actions**:
  - **Working / Typing / AI Streaming**: Both companions pull out glowing **mini RGB mechanical keyboards**, rapidly alternate their paws typing (`~11 Hz`), and emit floating 4-color sparks.
  - **Task Completed / Petted**: Joyful spring jumps with happy eyes, floating hearts, and 4-color Gemini stars.
  - **Idle / Napping**: Gentle strolls, interactive duo encounters, and peaceful naps (`Zzz`) until clicked, dragged, or woken by activity.
- **3 Selectable Movement Modes**:
  1. **`dock` — Chat Bar *(Default)***: Pets stroll and type right on top of the composer bar inside Antigravity.
  2. **`app` — In-App Roam**: Independent GPU-transformed sprites roam freely across the entire Antigravity window, perch on the composer bar, follow the cursor, and support click-and-drag with gravity bounce.
  3. **`desktop` — Free Desktop *(Windows)***: Compiles zero-dependency native layered overlays (`src/native/DesktopPets.cs` via `.NET Framework csc.exe`) that roam freely over your Windows taskbar and all applications outside Antigravity. Minimizing Antigravity keeps your companions active; they automatically exit only when Antigravity actually closes (`~3s` process watchdog).

---

### Antigravity `2.33 – 2.41+` Compatibility & Low-Resource Engineering
- **Built-in Browser Tab Preservation (`clip-path` Cutout)**: Uses `clip-path: polygon(evenodd, ...)` around `[data-testid="wcv-browser-proxy"]` so wallpapers, ambient particles, sidebar glass, and browser omnibox styling stay intact without covering live webviews.
- **Collapse-to-Logo Sidebar & Crisp Model Icons**: Collapses smoothly to the 4-color Antigravity `"A"` mark and renders single sharp responsive `shape(...) view-box` icons across `Orchestrator`, `Gemini`, `Claude`, `OpenAI`, `DeepSeek`, and `ZCode`.
- **Zero `:has()`, Zero `backdrop-filter: blur` Chrome Overhead, 0 `innerHTML`**: Coalesced `90 ms` observer, 1× DPR ambient FX canvas throttled cleanly, and **0 FPS sleep** when backgrounded.

---

## Quick Start

### Prerequisites
- **Node.js `>= 22.0.0`** (`node -v`)
- **Google Antigravity `2.33 – 2.41+`** launched with `--remote-debugging-port=0`
- *(Optional for `desktop` mode on Windows)* Built-in .NET Framework 4.x (`C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe`, preinstalled on Windows 10/11)

### Installation
```bash
git clone https://github.com/quynhtrandethw/antigravity-sapphire-theme.git
cd antigravity-sapphire-theme
npm run install:theme
```

No `npm install` step is needed. `install:theme` installs the plugin into `~/.gemini/config/plugins/antigravity-sapphire-theme`, initializes `~/.gemini/config/antigravity-sapphire-theme.json`, compiles `DesktopPets.exe` on Windows if available, and starts the single-instance daemon.

---

## Customization

### Option 1: In-App Studio UI
Open **Settings -> Appearance** inside Antigravity and scroll to **Sapphire Theme Studio**:
- **12 Glastic Themes Grid**: Click any thumbnail card to switch wallpaper, glass palette, icon hues, ornaments, and ambient weather live.
- **Claude & Gemini 4-Color Companions**: Switch between `Chat Bar`, `In-App Roam`, and `Desktop Roam`, toggle either pet individually, or click `Test Typing` to preview keyboard actions live.
- **Custom Background, Avatars & FPS**: Upload custom wallpapers or separate User/AI avatars, tune `Opacity`, `Dim`, `Blur`, `60 / 120 / 144 FPS`, and individual glass modules.

### Option 2: CLI (`npm run customize`)
```bash
# Switch to any of the 12 curated Glastic themes live
npm run customize -- --theme thunder-flash
npm run customize -- --theme nebula-mirror

# Switch companion roaming mode (dock | app | desktop)
npm run customize -- --pet-mode app
npm run customize -- --pet-mode desktop

# Toggle individual companions or upload custom images
npm run customize -- --claude-pet on --gemini-pet on
npm run customize -- --wallpaper ./path/to/background.jpg --avatar ./path/to/avatar.png

# Reset everything back to clean defaults
npm run customize -- --reset
```

---

## Configuration Reference

Settings persist atomically at `~/.gemini/config/antigravity-sapphire-theme.json`:

| Key | Default | Values & Description |
| :--- | :---: | :--- |
| `enabled` | `true` | Master toggle (`true` \| `false`) |
| `targetFps` | `120` | `60` \| `120` \| `144` — Canvas animation frame rate |
| `theme.preset` | `"sapphire-winter"` | Any of the 12 built-in theme IDs above |
| `theme.paletteMode` | `"auto"` | `"auto"` \| `"theme"` \| `"sapphire"` \| `"sakura"` \| `"amber"` \| `"emerald"` \| `"violet"` \| `"custom"` |
| `pets.enabled` | `true` | Enable/disable Claude & Gemini 4-color companions |
| `pets.mode` | `"dock"` | `"dock"` (Chat Bar) \| `"app"` (In-App Roam) \| `"desktop"` (Free Windows Desktop) |
| `pets.claude` | `true` | Show Claude crab companion |
| `pets.gemini` | `true` | Show Gemini 4-color companion |
| `wallpaper.opacity` | `0.85` | `0.05`–`0.95` — Wallpaper opacity |
| `wallpaper.dimOverlay` | `0.08` | `0`–`0.85` — Contrast scrim over wallpaper |
| `wallpaper.blurPx` | `0` | `0`–`24` px — Optional blur (`0` recommended) |

---

## Management Commands

```bash
npm run status                 # Check daemon PID, active theme, pet mode & CDP windows
npm test                       # Run full test suite (themes, CSS, mascots, CLI, C# build & privacy)
npm run uninstall:theme        # Tear down cleanly and remove plugin
npm run uninstall:theme -- --purge  # Also remove ~/.gemini/config/antigravity-sapphire-theme.json
```

---

## Architecture

```text
.
├── assets/
│   ├── avatars/furina-80.webp              # Default compact avatar
│   ├── thumbs/                             # 12 lightweight 120x68 gallery thumbnails
│   ├── wallpapers/                         # 12 curated high-res background wallpapers
│   └── logo.svg                            # Plugin emblem
├── config/default-theme.json               # Default v2 configuration
├── scripts/
│   ├── install.mjs                         # Installer, C# DesktopPets builder & daemon launcher
│   ├── customize.mjs                       # Live CLI customizer
│   ├── status.mjs                          # Status & diagnostics
│   └── uninstall.mjs                       # Clean teardown across app & desktop
├── src/
│   ├── native/DesktopPets.cs               # Zero-dep WinForms/GDI+ layered desktop companions
│   ├── cdp.mjs                             # Minimal 127.0.0.1 CDP client
│   ├── config.mjs                          # Atomic config & magic-byte validation
│   ├── daemon.mjs                          # Single-instance daemon, RPC & theme selector
│   ├── desktop-pet.mjs                     # Native desktop pet compiler & lifecycle supervisor
│   └── runtime/
│       ├── themes.js                       # 12 handcrafted Glastic theme definitions
│       ├── palette.js                      # Adaptive 24-bucket chroma extractor & preset resolver
│       ├── css.js                          # Pure-ASCII Glastic CSS & SVG ornament builder
│       ├── mascots.js                      # Claude + 4-color Gemini pets, keyboards & weather FX
│       ├── client.js                       # Client controller, activity detector & Studio UI
│       └── bundle.mjs                      # Runtime bundler & teardown script
├── test/theme.test.mjs                     # Automated test suite
└── package.json
```

---

## License

Licensed under the [MIT License](./LICENSE).
