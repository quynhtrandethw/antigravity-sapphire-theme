import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const themesMod = (() => {
  const ctx = { module: { exports: null } };
  ctx.exports = ctx.module.exports;
  ctx.globalThis = ctx;
  ctx.window = ctx;
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'runtime', 'themes.js'), 'utf8'), ctx);
  return ctx.module.exports || ctx.__agSapphireThemes;
})();

export const { DEFAULT_THEME_ID, THEME_CATALOG, THEME_MAP, getThemeById, getThemeIds } = themesMod;
export const REPO_ROOT = path.resolve(__dirname, '..');
export const PLUGIN_NAME = 'antigravity-sapphire-theme';
export const DEFAULT_CONFIG_PATH = path.join(REPO_ROOT, 'config', 'default-theme.json');
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

const ALLOWED_FPS = new Set([60, 120, 144]);
const ALLOWED_PALETTES = new Set([
  'auto',
  'theme',
  'sapphire',
  'sakura',
  'amber',
  'emerald',
  'violet',
  'custom',
  ...THEME_CATALOG.map((t) => t.id),
]);
const ALLOWED_PET_MODES = new Set(['dock', 'app', 'desktop']);
const BLOCKED_PATH_SEGMENTS = new Set(['.ssh', '.aws', '.azure', '.kube', '.gnupg', '.gpg', '.docker', 'keychains']);
const EXT_TO_MIME = Object.freeze({
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
});
const MIME_TO_EXT = Object.freeze({
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/avif': '.avif',
});

export function getUserPaths(homeDir = os.homedir()) {
  const geminiConfigDir = path.join(homeDir, '.gemini', 'config');
  const pluginDir = path.join(geminiConfigDir, 'plugins', PLUGIN_NAME);
  const userMediaDir = path.join(homeDir, 'Pictures', 'Antigravity', 'sapphire-theme');
  return {
    homeDir,
    geminiConfigDir,
    pluginDir,
    userMediaDir,
    configFile: path.join(geminiConfigDir, `${PLUGIN_NAME}.json`),
    pidFile: path.join(pluginDir, '.daemon.pid'),
    petPidFile: path.join(pluginDir, '.desktop-pets.pid'),
    petStateFile: path.join(geminiConfigDir, `${PLUGIN_NAME}-pets.json`),
    petCmdFile: path.join(geminiConfigDir, `${PLUGIN_NAME}-pets.cmd`),
    petBinFile: path.join(pluginDir, 'bin', 'DesktopPets.exe'),
  };
}

function clamp(val, min, max, fallback, decimals = 2) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  const bounded = Math.min(max, Math.max(min, n));
  if (decimals <= 0) return Math.round(bounded);
  const f = 10 ** decimals;
  return Math.round(bounded * f) / f;
}

export function sanitizeHexColor(raw, fallback = '#2b7fff') {
  if (typeof raw !== 'string') return fallback;
  const s = raw.trim();
  if (/^#[0-9a-f]{6}$/i.test(s)) return s.toLowerCase();
  if (/^#[0-9a-f]{3}$/i.test(s)) {
    return `#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`.toLowerCase();
  }
  return fallback;
}

export function sanitizeDataUri(raw, maxLen = 400000) {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > maxLen) return '';
  if (!/^data:image\/(?:webp|png|jpeg|jpg|svg\+xml|gif|avif);base64,/i.test(trimmed)) return '';
  return trimmed.replace(/[\r\n"\\]/g, '');
}

export function readDefaultConfig() {
  return JSON.parse(fs.readFileSync(DEFAULT_CONFIG_PATH, 'utf8'));
}

export function normalizeConfig(raw = {}, base = readDefaultConfig()) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const th = src.theme && typeof src.theme === 'object' ? src.theme : {};
  const wp = src.wallpaper && typeof src.wallpaper === 'object' ? src.wallpaper : {};
  const ui = src.ui && typeof src.ui === 'object' ? src.ui : {};
  const pt = src.pets && typeof src.pets === 'object' ? src.pets : {};
  const av = src.avatars && typeof src.avatars === 'object' ? src.avatars : {};
  const fpsNum = Number(src.targetFps);
  const modeRaw = typeof th.paletteMode === 'string' ? th.paletteMode.trim().toLowerCase() : '';
  const presetRaw = typeof th.preset === 'string' ? th.preset.trim().toLowerCase() : '';
  const resolvedPreset = THEME_MAP[presetRaw]
    ? presetRaw
    : THEME_MAP[modeRaw]
      ? modeRaw
      : (base.theme?.preset || DEFAULT_THEME_ID);
  const basePets = base.pets || { enabled: true, mode: 'dock', claude: true, gemini: true };
  const petModeRaw = typeof pt.mode === 'string' ? pt.mode.trim().toLowerCase() : '';
  const petsEnabled = pt.enabled !== undefined
    ? pt.enabled !== false
    : ui.mascots !== undefined
      ? ui.mascots !== false
      : basePets.enabled !== false;

  return {
    version: 2,
    enabled: src.enabled !== false,
    targetFps: ALLOWED_FPS.has(fpsNum) ? fpsNum : base.targetFps,
    pollIntervalMs: clamp(src.pollIntervalMs, 1500, 15000, base.pollIntervalMs, 0),
    theme: {
      preset: resolvedPreset,
      paletteMode: ALLOWED_PALETTES.has(modeRaw) ? modeRaw : base.theme.paletteMode,
      customAccent: sanitizeHexColor(th.customAccent, base.theme.customAccent),
    },
    wallpaper: {
      enabled: wp.enabled !== false,
      asset: typeof wp.asset === 'string' && wp.asset.trim() ? wp.asset.trim() : base.wallpaper.asset,
      customPath: typeof wp.customPath === 'string' ? wp.customPath.trim() : '',
      opacity: clamp(wp.opacity, 0.05, 0.95, base.wallpaper.opacity, 2),
      blurPx: clamp(wp.blurPx, 0, 24, base.wallpaper.blurPx, 0),
      dimOverlay: clamp(wp.dimOverlay, 0, 0.85, base.wallpaper.dimOverlay, 2),
      fit: wp.fit === 'contain' ? 'contain' : 'cover',
    },
    ui: {
      glassShell: ui.glassShell !== false,
      compactPills: ui.compactPills !== false,
      glassCards: ui.glassCards !== false,
      doubleBubble: ui.doubleBubble !== false,
      mascots: petsEnabled,
    },
    pets: {
      enabled: petsEnabled,
      mode: ALLOWED_PET_MODES.has(petModeRaw) ? petModeRaw : (basePets.mode || 'dock'),
      claude: pt.claude !== false,
      gemini: pt.gemini !== false,
    },
    avatars: {
      enabled: av.enabled !== false,
      asset: typeof av.asset === 'string' && av.asset.trim() ? av.asset.trim() : base.avatars.asset,
      sizePx: clamp(av.sizePx, 24, 44, base.avatars.sizePx, 0),
      radiusPct: clamp(av.radiusPct, 8, 50, base.avatars.radiusPct, 0),
      userDataUri: sanitizeDataUri(av.userDataUri),
      agentDataUri: sanitizeDataUri(av.agentDataUri),
    },
  };
}

export function writeJsonAtomic(filePath, value) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(value, null, 2) + '\n', { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tmpPath, filePath);
}

export function loadUserConfig(homeDir = os.homedir()) {
  const { configFile } = getUserPaths(homeDir);
  const defaults = readDefaultConfig();
  try {
    if (!fs.existsSync(configFile)) return normalizeConfig(defaults, defaults);
    const parsed = JSON.parse(fs.readFileSync(configFile, 'utf8'));
    return normalizeConfig(parsed, defaults);
  } catch {
    return normalizeConfig(defaults, defaults);
  }
}

export function saveUserConfig(patch, homeDir = os.homedir()) {
  const { configFile } = getUserPaths(homeDir);
  const current = loadUserConfig(homeDir);
  const nextUi = { ...current.ui, ...(patch?.ui || {}) };
  const nextPets = { ...(current.pets || { enabled: true, mode: 'dock', claude: true, gemini: true }), ...(patch?.pets || {}) };
  if (patch?.pets?.enabled !== undefined && patch?.ui?.mascots === undefined) {
    nextUi.mascots = patch.pets.enabled !== false;
  } else if (patch?.ui?.mascots !== undefined && patch?.pets?.enabled === undefined) {
    nextPets.enabled = patch.ui.mascots !== false;
  }
  const merged = {
    ...current,
    ...(patch && typeof patch === 'object' ? patch : {}),
    theme: { ...current.theme, ...(patch?.theme || {}) },
    wallpaper: { ...current.wallpaper, ...(patch?.wallpaper || {}) },
    ui: nextUi,
    pets: nextPets,
    avatars: { ...current.avatars, ...(patch?.avatars || {}) },
  };
  const next = normalizeConfig(merged);
  writeJsonAtomic(configFile, next);
  return next;
}

export function detectImageMime(buf) {
  if (!buf || buf.length < 12) return '';
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'image/png';
  if (buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP') return 'image/webp';
  if (buf.subarray(0, 3).toString('ascii') === 'GIF') return 'image/gif';
  if (buf.subarray(4, 8).toString('ascii') === 'ftyp') return 'image/avif';
  return '';
}

function hasBlockedSegment(filePath) {
  const parts = path.resolve(filePath).split(/[\\/]+/).map((s) => s.toLowerCase());
  return parts.some((seg) => BLOCKED_PATH_SEGMENTS.has(seg));
}

export function loadSafeImageAsDataUri(candidatePath, baseDir = REPO_ROOT) {
  if (typeof candidatePath !== 'string' || !candidatePath.trim()) {
    return { ok: false, error: 'empty-path' };
  }
  const resolved = path.isAbsolute(candidatePath) ? path.resolve(candidatePath) : path.resolve(baseDir, candidatePath);
  if (hasBlockedSegment(resolved)) return { ok: false, error: 'blocked-path' };
  const ext = path.extname(resolved).toLowerCase();
  if (!EXT_TO_MIME[ext]) return { ok: false, error: 'unsupported-ext' };
  if (!fs.existsSync(resolved)) return { ok: false, error: 'not-found' };

  const stat = fs.statSync(resolved);
  if (!stat.isFile() || stat.size === 0 || stat.size > MAX_IMAGE_BYTES) {
    return { ok: false, error: 'invalid-size' };
  }
  const buf = fs.readFileSync(resolved);
  const mime = detectImageMime(buf);
  if (!mime) return { ok: false, error: 'invalid-magic' };
  return { ok: true, mime, bytes: buf.length, dataUri: `data:${mime};base64,${buf.toString('base64')}` };
}

export function saveUploadedWallpaper(dataUri, homeDir = os.homedir()) {
  const clean = sanitizeDataUri(dataUri, Math.ceil(MAX_IMAGE_BYTES * 1.4));
  if (!clean) return { ok: false, error: 'invalid-data-uri' };
  const commaIdx = clean.indexOf(',');
  if (commaIdx < 0) return { ok: false, error: 'invalid-data-uri' };
  const buf = Buffer.from(clean.slice(commaIdx + 1), 'base64');
  if (!buf.length || buf.length > MAX_IMAGE_BYTES) return { ok: false, error: 'invalid-size' };
  const mime = detectImageMime(buf);
  const ext = MIME_TO_EXT[mime];
  if (!ext) return { ok: false, error: 'invalid-magic' };

  const { userMediaDir } = getUserPaths(homeDir);
  fs.mkdirSync(userMediaDir, { recursive: true });
  const targetPath = path.join(userMediaDir, `custom-wallpaper${ext}`);
  const tmpPath = `${targetPath}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, buf, { mode: 0o600 });
  fs.renameSync(tmpPath, targetPath);

  return { ok: true, mime, bytes: buf.length, savedPath: targetPath };
}

export function copyExternalWallpaper(srcPath, homeDir = os.homedir()) {
  const checked = loadSafeImageAsDataUri(srcPath, process.cwd());
  if (!checked.ok) return checked;
  return saveUploadedWallpaper(checked.dataUri, homeDir);
}

export function resolveBundledAssetPath(relPath, rootDir = REPO_ROOT) {
  const target = path.resolve(rootDir, relPath);
  const rel = path.relative(rootDir, target);
  if (rel.startsWith('..') || path.isAbsolute(rel)) return '';
  return target;
}

export function loadThemeThumbnails(rootDir = REPO_ROOT) {
  const out = {};
  for (const theme of THEME_CATALOG) {
    const abs = resolveBundledAssetPath(theme.thumb, rootDir);
    if (!abs) continue;
    const res = loadSafeImageAsDataUri(abs, rootDir);
    if (res.ok) out[theme.id] = res.dataUri;
  }
  return out;
}
