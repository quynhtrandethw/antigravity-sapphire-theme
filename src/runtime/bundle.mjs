import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { REPO_ROOT, loadSafeImageAsDataUri, loadThemeThumbnails, resolveBundledAssetPath } from '../config.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function readRuntimePart(filename) {
  return fs.readFileSync(path.join(__dirname, filename), 'utf8');
}

export function buildClientBundle({ config, wallpaperDataUri = '', videoStreamUrl = '', rootDir = REPO_ROOT } = {}) {
  const themesSrc = readRuntimePart('themes.js');
  const paletteSrc = readRuntimePart('palette.js');
  const cssSrc = readRuntimePart('css.js');
  const mascotsSrc = readRuntimePart('mascots.js');
  const clientSrc = readRuntimePart('client.js');

  const avatarRel = config?.avatars?.asset || 'assets/avatars/furina-80.webp';
  const avatarAbs = resolveBundledAssetPath(avatarRel, rootDir);
  const avatarRes = avatarAbs ? loadSafeImageAsDataUri(avatarAbs, rootDir) : { ok: false };
  const defaultAvatarUri = avatarRes.ok ? avatarRes.dataUri : '';
  const themeThumbs = loadThemeThumbnails(rootDir);

  const bootPayload = JSON.stringify({
    config: config || {},
    wallpaperDataUri: String(wallpaperDataUri || ''),
    videoStreamUrl: String(videoStreamUrl || ''),
    defaultAvatarUri,
    themeThumbs,
  });

  return [
    '(function(){',
    '  "use strict";',
    '  if (window.__agSapphireTheme && typeof window.__agSapphireTheme.destroy === "function") {',
    '    try { window.__agSapphireTheme.destroy(); } catch {}',
    '  }',
    themesSrc,
    paletteSrc,
    cssSrc,
    mascotsSrc,
    clientSrc,
    `  var boot = ${bootPayload};`,
    '  if (typeof window.__agSapphireClientFactory === "function") {',
    '    window.__agSapphireTheme = window.__agSapphireClientFactory(boot);',
    '  }',
    '})();',
  ].join('\n');
}

export function buildTeardownScript() {
  return '(function(){ try { window.__agSapphireTheme && window.__agSapphireTheme.destroy && window.__agSapphireTheme.destroy(); delete window.__agSapphireTheme; } catch {} })();';
}
