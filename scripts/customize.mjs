#!/usr/bin/env node
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CdpClient, discoverCdpPort, isAntigravityTarget, listCdpPages } from '../src/cdp.mjs';
import {
  REPO_ROOT,
  THEME_MAP,
  copyExternalWallpaper,
  loadSafeImageAsDataUri,
  readDefaultConfig,
  saveUserConfig,
} from '../src/config.mjs';
import { resolveWallpaperData } from '../src/daemon.mjs';
import { validateSafeVideoFile } from '../src/media-server.mjs';

const HELP_TEXT = `
Antigravity Sapphire Theme — Quick Customizer CLI

Usage:
  npm run customize -- [options]

Options:
  --theme <id>           Select one of the 27 curated Spring / Tet themes (4 LIVE)
  --mode <video|image>   Switch between Live Video and Static Image wallpaper
  --video <path>         Set custom live wallpaper video (.mp4 / .webm)
  --pause-on-blur <bool> Pause live video when Antigravity loses focus (default: true)
  --speed <0.5-1.5>      Set live video playback speed (default: 1)
  --wallpaper <path>     Set custom background image (auto-syncs whole UI palette!)
  --avatar <path>        Set BOTH User & AI avatars from one image
  --user-avatar <path>   Set User avatar only
  --agent-avatar <path>  Set AI avatar only
  --palette <mode>       Color mode: auto | theme | sapphire | sakura | amber | emerald | violet | custom
  --accent <#rrggbb>     Set custom accent hex color (switches palette mode to custom)
  --fps <60|120|144>     Set target frame rate (default: 60)
  --opacity <0.05-0.95>  Set wallpaper opacity
  --dim <0-0.85>         Set wallpaper dim overlay
  --blur <0-24>          Set wallpaper blur in px
  --fit <cover|contain>  Set wallpaper fit mode
  --reset                Reset all settings back to clean defaults
  --no-live              Save config only without pushing live via CDP
  --help                 Show this help message
`.trim();

export function parseCustomizeArgs(argv) {
  const opts = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') opts.help = true;
    else if (arg === '--reset') opts.reset = true;
    else if (arg === '--no-live') opts.noLive = true;
    else if (arg.startsWith('--') && i + 1 < argv.length) {
      const key = arg.slice(2);
      opts[key] = argv[++i];
    }
  }
  return opts;
}

export async function applyCustomization(opts = {}, { homeDir = os.homedir(), rootDir = REPO_ROOT } = {}) {
  if (opts.reset) {
    const nextCfg = saveUserConfig(readDefaultConfig(), homeDir);
    const liveUpdated = opts.noLive ? 0 : await pushLiveState(nextCfg, rootDir);
    return {
      ok: true,
      reset: true,
      themePreset: nextCfg.theme.preset,
      paletteMode: nextCfg.theme.paletteMode,
      wallpaperMode: nextCfg.wallpaper.mode,
      targetFps: nextCfg.targetFps,
      liveUpdated,
    };
  }

  const patch = { theme: {}, wallpaper: {}, avatars: {} };

  if (opts.theme) {
    const theme = THEME_MAP[String(opts.theme).trim().toLowerCase()];
    if (!theme) throw new Error(`Unknown theme preset: ${opts.theme}`);
    patch.enabled = true;
    patch.theme.preset = theme.id;
    patch.theme.paletteMode = 'theme';
    patch.wallpaper.enabled = true;
    patch.wallpaper.mode = theme.defaultMode === 'video' ? 'video' : 'image';
    patch.wallpaper.asset = theme.asset;
    patch.wallpaper.customPath = '';
    if (theme.videoAsset) {
      patch.wallpaper.videoAsset = theme.videoAsset;
      patch.wallpaper.videoPath = '';
    }
    if (opts.opacity === undefined) patch.wallpaper.opacity = theme.defaultOpacity;
    if (opts.dim === undefined) patch.wallpaper.dimOverlay = theme.defaultDim;
  }

  if (opts.mode) {
    patch.wallpaper.mode = String(opts.mode).trim().toLowerCase() === 'video' ? 'video' : 'image';
  }

  if (opts.video) {
    const checked = validateSafeVideoFile(opts.video, process.cwd());
    if (!checked.ok) throw new Error(`Invalid video file (${checked.error})`);
    patch.enabled = true;
    patch.wallpaper.enabled = true;
    patch.wallpaper.mode = 'video';
    patch.wallpaper.videoPath = checked.filePath;
  }

  if (opts['pause-on-blur'] !== undefined) {
    const raw = String(opts['pause-on-blur']).trim().toLowerCase();
    patch.wallpaper.pauseOnBlur = !(raw === 'false' || raw === '0' || raw === 'off' || raw === 'no');
  }
  if (opts.speed !== undefined) {
    patch.wallpaper.playbackRate = Number(opts.speed);
  }

  if (opts.wallpaper) {
    const copied = copyExternalWallpaper(opts.wallpaper, homeDir);
    if (!copied.ok) throw new Error(`Invalid wallpaper image (${copied.error})`);
    patch.wallpaper.enabled = true;
    patch.wallpaper.mode = 'image';
    patch.wallpaper.customPath = copied.savedPath;
    if (!opts.palette && !opts.accent) patch.theme.paletteMode = 'auto';
  }

  if (opts.avatar) {
    const img = loadSafeImageAsDataUri(opts.avatar, process.cwd());
    if (!img.ok) throw new Error(`Invalid avatar image (${img.error})`);
    patch.avatars.enabled = true;
    patch.avatars.userDataUri = img.dataUri;
    patch.avatars.agentDataUri = img.dataUri;
  }
  if (opts['user-avatar']) {
    const img = loadSafeImageAsDataUri(opts['user-avatar'], process.cwd());
    if (!img.ok) throw new Error(`Invalid user avatar image (${img.error})`);
    patch.avatars.enabled = true;
    patch.avatars.userDataUri = img.dataUri;
  }
  if (opts['agent-avatar']) {
    const img = loadSafeImageAsDataUri(opts['agent-avatar'], process.cwd());
    if (!img.ok) throw new Error(`Invalid agent avatar image (${img.error})`);
    patch.avatars.enabled = true;
    patch.avatars.agentDataUri = img.dataUri;
  }

  if (opts.palette) patch.theme.paletteMode = String(opts.palette).toLowerCase();
  if (opts.accent) {
    patch.theme.paletteMode = 'custom';
    patch.theme.customAccent = String(opts.accent);
  }
  if (opts.fps !== undefined) patch.targetFps = Number(opts.fps);
  if (opts.opacity !== undefined) patch.wallpaper.opacity = Number(opts.opacity);
  if (opts.dim !== undefined) patch.wallpaper.dimOverlay = Number(opts.dim);
  if (opts.blur !== undefined) patch.wallpaper.blurPx = Number(opts.blur);
  if (opts.fit) patch.wallpaper.fit = opts.fit === 'contain' ? 'contain' : 'cover';

  const nextCfg = saveUserConfig(patch, homeDir);
  const liveUpdated = opts.noLive ? 0 : await pushLiveState(nextCfg, rootDir);
  return {
    ok: true,
    themePreset: nextCfg.theme.preset,
    paletteMode: nextCfg.theme.paletteMode,
    wallpaperMode: nextCfg.wallpaper.mode,
    targetFps: nextCfg.targetFps,
    customWallpaper: Boolean(nextCfg.wallpaper.customPath),
    customVideo: Boolean(nextCfg.wallpaper.videoPath),
    customUserAvatar: Boolean(nextCfg.avatars.userDataUri),
    customAgentAvatar: Boolean(nextCfg.avatars.agentDataUri),
    liveUpdated,
  };
}

async function pushLiveState(cfg, rootDir) {
  let updated = 0;
  try {
    const port = discoverCdpPort();
    const pages = (await listCdpPages(port, 2000)).filter(isAntigravityTarget);
    const wp = resolveWallpaperData(cfg, rootDir);
    const expr = `window.__agSapphireTheme && window.__agSapphireTheme.applyState(${JSON.stringify(cfg)}, ${JSON.stringify(wp.ok ? wp.dataUri : '')})`;
    for (const page of pages) {
      let client = null;
      try {
        client = await CdpClient.connect(page.webSocketDebuggerUrl, 3000);
        await client.evaluate(expr, false, 4000);
        updated += 1;
      } catch {} finally {
        client?.close();
      }
    }
  } catch {}
  return updated;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const opts = parseCustomizeArgs(process.argv.slice(2));
  if (opts.help || Object.keys(opts).length === 0) {
    process.stdout.write(HELP_TEXT + '\n');
    process.exit(0);
  }
  applyCustomization(opts)
    .then((res) => process.stdout.write(JSON.stringify(res, null, 2) + '\n'))
    .catch((err) => {
      process.stderr.write(`Error: ${err?.message || err}\n`);
      process.exit(1);
    });
}
