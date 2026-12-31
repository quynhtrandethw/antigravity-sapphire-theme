<div align="center">

<img src="./assets/logo.svg" width="88" height="88" alt="Antigravity Sapphire Spring Studio Logo" />

# Antigravity Sapphire Theme

**Zero-Dependency Ultra-Smooth Live Video & Tết Glastic Glass Studio (27 Themes · 4 LIVE) for Google Antigravity**

[![Version](https://img.shields.io/badge/Version-2.5.0-2b7fff?style=flat-square)](./package.json)
[![Antigravity](https://img.shields.io/badge/Antigravity-2.33%20%E2%80%93%202.43%2B-38bdf8?style=flat-square)](./README.md)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.0-38bdf8?style=flat-square)](https://nodejs.org/)
[![Dependencies](https://img.shields.io/badge/Dependencies-0%20Zero-10b981?style=flat-square)](./package.json)
[![Target FPS](https://img.shields.io/badge/Target%20FPS-60%20%7C%20120%20%7C%20144-818cf8?style=flat-square)](#configuration-reference)
[![License: MIT](https://img.shields.io/badge/License-MIT-0f172a?style=flat-square)](./LICENSE)

<p>
  <a href="#features">Features</a> •
  <a href="#24-handcrafted-live-video--spring--tết-themes">24 Themes (Live + Static)</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#customization">Customization</a> •
  <a href="#configuration-reference">Configuration</a> •
  <a href="#architecture">Architecture</a>
</p>

</div>

---

## Overview

**Antigravity Sapphire Theme (`v2.5.0`)** transforms Google Antigravity (`2.33 – 2.43+`) with **4 built-in Live Video Backgrounds (`MP4` / `WebM` over loopback HTTP `206` Range streaming, auto-pausing on blur for 0% idle GPU)**, **27 bespoke Spring / Tết translucent Glastic themes**, **Google Drive media hosting (`npm run sync:media`)**, sweeping **Hoa Đào & Hoa Mai canopy with swaying red-gold Đèn Lồng lanterns & Câu Đối diamond medallion**, **double Lì Xì red envelopes charm**, **gold-crimson top ribbon**, and zero-duplicate coexistence with `obsidian-prism`.

---

## Features

### Live Video Backgrounds (`MP4` / `WebM`) & Google Drive Media Sync
- **Zero-Lag Loopback Streaming (`src/media-server.mjs`)**: Streams `.mp4` / `.webm` videos over `127.0.0.1` HTTP `206 Partial Content` byte ranges with per-session random tokens, magic-byte validation, and instant poster fallback (zero black frame, zero base64 RAM bloat).
- **0% Idle GPU Power Saver**: Automatically pauses playback (`pauseOnBlur: true`) whenever Antigravity is minimized, unfocused, or covered by a full browser hole, and frees decoder VRAM cleanly on mode switch or teardown.
- **Google Drive Asset Hosting (`config/media-manifest.json`)**: Heavy live videos (`1080p60` smooth + `4K60` archive) and the full 24-wallpaper HD pack live in Google Drive ([Tài Nguyên Ảnh Video UI/UX Antigravity](https://drive.google.com/drive/folders/1tKs-UIXx7dcN7f31s0cVcNa7m_C0FIs4)) so Git pushes stay fast and lightweight. Run `npm run sync:media` anytime to sync missing assets into `~/Pictures/Antigravity/sapphire-theme/`.

### 27 Handcrafted Live Video & Spring / Tết Themes (4 LIVE)
Switch themes in one click inside **Settings -> Appearance -> Sapphire Spring Studio (Tet Edition)** or via CLI. Every theme bundles calibrated dark-glass opacity & contrast tokens so white typography remains crisp even over bright artwork.

| Preset ID | Display Name | Spring / Tết Mood & Palette | Ambient FX |
| :--- | :--- | :--- | :--- |
| `moonlight-lantern` | **Moonlight Lantern** *(Default · LIVE)* | Live MP4 video, moonlight sapphire `#050e20`, lantern gold `#fde047`, sky `#38bdf8` | Floating lanterns & glints |
| `moonlit-tide` | **Moonlit Tide** *(LIVE)* | Live MP4 video, moonlit cerulean `#07132c`, water cyan `#67e8f9`, antique gold `#f5c97a` | Aqua petals & sparkles |
| `hiyuki-wishes` | **Crimson Wishes** *(LIVE)* | Live MP4 video, red silk ribbon `#e11d48`, glacier `#bae6fd`, tassel gold `#fbbf24` | Crimson & gold lanterns |
| `hydrangeas-garden` | **Hydrangea Spring** *(LIVE)* | Live MP4 video, periwinkle `#6366f1`, sakura `#f472b6`, bow gold `#facc15` | Hydrangea & blush petals |
| `sapphire-winter` | **Azure Spring** | Deep sapphire `#040a18`, ice cyan `#67e8f9`, peach blossom `#f9a8d4` | Peach petals & gold glints |
| `thunder-flash` | **Golden Apricot** | Royal indigo `#060d24`, Tết Hoa Mai `#f5b731`, electric cyan `#38e8ff` | Apricot gold petals |
| `astral-halo` | **Imperial Blossom** | Silk slate `#0c131c`, imperial gold `#e8c47c`, lotus cyan `#a5e3f2` | Gold & rose petals |
| `jade-dragon` | **Jade Spring** | Deep jade `#051411`, emerald bud `#10b981`, crimson blossom `#fb566c` | Rose & jade petals |
| `nebula-mirror` | **Orchid Moon Tet** | Cosmic plum `#0c061c`, orchid `#c06bff`, lantern gold `#f6c96e` | Orchid & gold petals |
| `frost-katana` | **Spring Mist Teal** | Tactical teal `#05131a`, fresh cyan `#38e8ff`, vermilion seal `#ff4d6d` | Mint & peach petals |
| `prism-shards` | **Crystal Blossom** | Twilight indigo `#0c0f24`, lilac `#8b80ff`, apricot gold `#f5c97a` | Lilac & gold petals |
| `crimson-noel` | **Crimson Tet** | Festive plum `#170712`, lucky crimson `#ff3d5e`, gold `#ffd166` | Crimson & gold petals |
| `verdant-clover` | **Emerald Spring Bud** | Canopy green `#07170d`, new sprout `#65d63e`, golden dew `#fde047` | Rising spring fireflies |
| `dawn-horizon` | **First Dawn Spring** | Dawn navy `#09111f`, sunrise apricot `#fb923c`, sky `#7cc6ff` | Sunrise peach petals |
| `seraphic-sky` | **Sakura Skyline** | Eclipse indigo `#0e0f2b`, sakura pink `#ff79c6`, gold `#fde68a` | Drifting sakura petals |
| `celestial-prism` | **Starlight Spring** | Deep cobalt `#050c24`, prism sky `#38b6ff`, festive gold `#fbbf24` | Starlight gold petals |
| `sunset-tide` | **Sunset Tide** | Dusk plum `#150d1c`, sunset coral `#ff7847`, molten gold `#ffd166` | Apricot sunset petals |
| `coral-orchid` | **Coral Orchid** | Abyss navy `#071128`, orchid `#a855f7`, aqua mist `#38bdf8` | Orchid & aqua petals |
| `meadow-breeze` | **Meadow Breeze** | Dew slate `#08181f`, sky blue `#0ea5e9`, sunlit lime `#a3e635` | Golden butterfly glow |
| `lotus-radiance` | **Lotus Radiance** | Temple plum `#1a0e1d`, sakura `#f472b6`, radiant gold `#fde047` | Pink & gold petals |
| `golden-reef` | **Golden Reef** | Ocean indigo `#081430`, koi gold `#fbbf24`, aqua `#38bdf8` | Golden koi sparkles |
| `violet-horizon` | **Violet Horizon** | Twilight violet `#130a26`, lavender `#8b5cf6`, blush `#f9a8d4` | Violet & rose petals |
| `dragon-sakura` | **Dragon Sakura** | Shrine plum `#160814`, crimson `#e11d48`, ice cyan `#38bdf8` | Crimson & gold lanterns |
| `astral-veil` | **Astral Veil** | Midnight navy `#040b1d`, astral sky `#0284c7`, glow `#7dd3fc` | Starlit cyan petals |
| `pastel-carnival` | **Pastel Carnival** | Dream plum `#180a29`, melody pink `#ff6bb5`, lilac `#c084fc` | Pink & lilac petals |
| `fuji-torii` | **Fuji Torii** | Cosmic navy `#070b22`, magenta sakura `#ec4899`, comet `#38bdf8` | Sakura & comet glints |
| `chrono-gold` | **Chrono Gold** | Obsidian slate `#070c1a`, antique gold `#d99b1e`, cobalt `#60a5fa` | Gold sand sparkles |

> Prefer your own photo? Upload any local `.jpg`, `.png`, `.webp`, `.gif`, or `.avif` (`<= 8 MB`) and the 24-bucket chroma extractor (`src/runtime/palette.js`) automatically builds a matching high-contrast glass palette.

---

### Smooth Performance & Clean UI Engineering
- **Full Conversation Wallpaper Visibility**: Overrides opaque chat seat layers (`[data-ag-cs-conv-seat="1"]`) while keeping AI cards (`[data-testid="agent-response"]`), user bubbles, sidebar, sticky `Projects`, Settings modal (`92%` frosted glass), Automations, and Plugins crisp and effortless to read.
- **Zero Lag, Low RAM/CPU**:
  - Defaults to smooth **60 FPS** (`60 / 120 / 144 FPS` selectable).
  - Ultra-light **16-particle** Spring blossom canvas at `1× DPR` capped at `~30 FPS`, automatically pausing to **0 FPS** when hidden, unfocused, or covered by a full browser hole.
  - Zero `:has()`, zero `backdrop-filter: blur`, zero `innerHTML`, zero background polling timers, and `180 ms` coalesced `MutationObserver`.
- **Single Crisp Logos & Clean Coexistence**:
  - Permanent CSS + DOM guard guarantees **exactly one** 4-color Antigravity `"A"` logo in the titlebar across React re-renders.
  - Responsive `shape(...) view-box` Gemini 4-color star glyphs prevent cropping at `15–16 px`.
  - Yields composer companion slot automatically when `obsidian-prism`'s original dual-mascot-rig is active (zero duplicate pets, zero desktop helper bloat).
- **Built-in Browser Tab Preservation (`clip-path` Cutout)**: Keeps wallpaper, Spring petals, and sidebar glass intact around `[data-testid="wcv-browser-proxy"]`.

---

## Quick Start

### Prerequisites
- **Node.js `>= 22.0.0`** (`node -v`)
- **Google Antigravity `2.33 – 2.41+`** launched with `--remote-debugging-port=0`

### Installation
```bash
git clone https://github.com/quynhtrandethw/antigravity-sapphire-theme.git
cd antigravity-sapphire-theme
npm run sync:media       # Downloads default live video & HD wallpapers from Google Drive
npm run install:theme
```

No `npm install` step is needed.

---

## Customization

### Option 1: In-App Studio UI
Open **Settings -> Appearance** inside Antigravity and scroll to **Sapphire Spring Studio (Tet Edition)**:
- Click any of the **24 Spring & Tết Glastic Themes** (including **Moonlight Lantern · LIVE**) for instant switching.
- Toggle **`Live Video`** / **`Static Image`**, click **`Pick Video`** to choose any local `.mp4` / `.webm`, toggle **`Pause on Blur`** or **`0.75x / 1x`** speed, or restore **`Moonlight Video`**.
- Upload a custom background or circular User / AI avatars, adjust `Opacity`, `Dim`, `Blur`, `60 / 120 / 144 FPS`, or toggle `Tet Decor` and glass modules.

### Option 2: CLI (`npm run customize`)
```bash
# Switch to Live Video mode or use a custom .mp4 / .webm video
npm run customize -- --theme moonlight-lantern
npm run customize -- --video ./path/to/live-wallpaper.mp4 --speed 1 --pause-on-blur true
npm run customize -- --mode image --theme dragon-sakura

# Sync media assets from Google Drive (add --4k to include the 4K original video)
npm run sync:media

# Reset everything back to Moonlight Lantern live video defaults
npm run customize -- --reset
```

---

## Configuration Reference

Settings persist atomically at `~/.gemini/config/antigravity-sapphire-theme.json`:

| Key | Default | Values & Description |
| :--- | :---: | :--- |
| `enabled` | `true` | Master toggle (`true` \| `false`) |
| `targetFps` | `60` | `60` \| `120` \| `144` — Target animation frame rate |
| `theme.preset` | `"moonlight-lantern"` | Any of the 24 built-in theme IDs |
| `theme.paletteMode` | `"theme"` | `"theme"` \| `"auto"` \| `"sapphire"` \| `"sakura"` \| `"amber"` \| `"emerald"` \| `"violet"` \| `"custom"` |
| `wallpaper.mode` | `"video"` | `"video"` (Live MP4/WebM) \| `"image"` (Static wallpaper) |
| `wallpaper.videoAsset` | `"iuno-moonlight-lantern.mp4"` | Default live video filename synced from Google Drive |
| `wallpaper.pauseOnBlur` | `true` | Automatically pause video when unfocused / minimized (`0%` idle GPU) |
| `wallpaper.playbackRate` | `1` | `0.5`–`1.5` — Live video playback speed |
| `wallpaper.opacity` | `0.86` | `0.05`–`0.95` — Wallpaper opacity |
| `wallpaper.dimOverlay` | `0.16` | `0`–`0.85` — Contrast-boosting scrim |
| `wallpaper.blurPx` | `0` | `0`–`24` px — Optional blur (`0` recommended for lowest GPU load) |
| `ui.glassShell` | `true` | Crystal header, sidebar, modals, and sticky `Projects` bar |
| `ui.glassCards` | `true` | Translucent card framing for AI responses |
| `ui.doubleBubble` | `true` | Spring blossom ornaments & glowing border on user bubbles |
| `ui.mascots` | `true` | Lightweight drifting 5-petal Spring blossom FX |
| `ui.tetDecor` | `true` | Corner Hoa Mai/Hoa Đào canopy, swaying lanterns & Lì Xì charm |

---

## Architecture

```text
.
├── assets/
│   ├── avatars/furina-80.webp              # Default compact avatar
│   ├── thumbs/                             # 12 lightweight 120x68 theme thumbnails
│   ├── wallpapers/                         # 12 curated high-res background wallpapers
│   └── logo.svg                            # Plugin emblem
├── config/default-theme.json               # Default v2.1 configuration (60 FPS, Azure Spring)
├── scripts/
│   ├── install.mjs                         # Installer & background daemon launcher
│   ├── customize.mjs                       # Live CLI customizer
│   ├── status.mjs                          # Runtime status & CDP diagnostics
│   └── uninstall.mjs                       # Clean DOM teardown & removal
├── src/
│   ├── cdp.mjs                             # Minimal 127.0.0.1 CDP client
│   ├── config.mjs                          # Atomic config & magic-byte validation
│   ├── daemon.mjs                          # Single-instance daemon & RPC handler
│   └── runtime/
│       ├── themes.js                       # 12 handcrafted Spring / Tet Glastic themes
│       ├── palette.js                      # Adaptive 24-bucket chroma extractor & preset resolver
│       ├── css.js                          # Pure-ASCII Spring Glastic CSS & blossom SVG generator
│       ├── mascots.js                      # Lightweight Spring petal FX & standalone fallback
│       ├── client.js                       # Client controller, browser cutout & Studio UI
│       └── bundle.mjs                      # Runtime bundler & teardown script
├── test/theme.test.mjs                     # Automated test suite
└── package.json
```

---

## License

Licensed under the [MIT License](./LICENSE).
