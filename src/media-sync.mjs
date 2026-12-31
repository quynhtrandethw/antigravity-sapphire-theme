import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { REPO_ROOT, detectImageMime, getUserPaths } from './config.mjs';
import { detectVideoMime, validateSafeVideoFile } from './media-server.mjs';

export function readMediaManifest(rootDir = REPO_ROOT) {
  const manifestPath = path.join(rootDir, 'config', 'media-manifest.json');
  try {
    if (!fs.existsSync(manifestPath)) return null;
    return JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  } catch {
    return null;
  }
}

export function getMediaDirs(homeDir = os.homedir()) {
  const { userMediaDir } = getUserPaths(homeDir);
  return {
    userMediaDir,
    videosDir: path.join(userMediaDir, 'videos'),
    wallpapersCacheDir: path.join(userMediaDir, 'wallpapers'),
  };
}

export function findLocalVideoFile(cfg, { homeDir = os.homedir(), rootDir = REPO_ROOT } = {}) {
  const wp = cfg?.wallpaper || {};
  if (wp.videoPath) {
    const chk = validateSafeVideoFile(wp.videoPath, rootDir);
    if (chk.ok) return chk;
  }

  const assetName = path.basename(String(wp.videoAsset || 'iuno-moonlight-lantern.mp4').trim() || 'iuno-moonlight-lantern.mp4');
  const { videosDir } = getMediaDirs(homeDir);
  const candidates = [
    path.join(videosDir, assetName),
    path.join(rootDir, 'assets', 'videos', assetName),
    path.join(homeDir, 'Videos', assetName),
  ];

  // Fallback for original MoeWalls filenames inside user's Videos directory
  const origFallbacks = {
    'iuno-moonlight-lantern.mp4': 'iuno-moonlight-lantern-wuthering-waves-moewalls-com.mp4',
    'iuno-moonlit-tide.mp4': 'iuno-arrow-of-the-moonlit-tide-wuthering-waves-moewalls-com.mp4',
    'hiyuki-wishes.mp4': 'hiyuki-entrust-your-wishes-to-me-wuthering-waves-moewalls-com.mp4',
    'hydrangeas-garden.mp4': 'hydrangeas-garden-wandering-witch-the-journey-of-elaina-moewalls-com.mp4',
  };
  if (origFallbacks[assetName]) {
    candidates.push(path.join(homeDir, 'Videos', origFallbacks[assetName]));
  }

  for (const cand of candidates) {
    const chk = validateSafeVideoFile(cand, rootDir);
    if (chk.ok) return chk;
  }
  return { ok: false, error: 'video-not-found', assetName };
}

export function findLocalWallpaperFile(assetRel, { homeDir = os.homedir(), rootDir = REPO_ROOT } = {}) {
  const rel = String(assetRel || '').trim();
  if (!rel) return '';
  const direct = path.resolve(rootDir, rel);
  const relCheck = path.relative(rootDir, direct);
  if (!relCheck.startsWith('..') && !path.isAbsolute(relCheck) && fs.existsSync(direct)) {
    return direct;
  }
  const { wallpapersCacheDir } = getMediaDirs(homeDir);
  const cached = path.join(wallpapersCacheDir, path.basename(rel));
  if (fs.existsSync(cached)) return cached;
  return '';
}

function sha256Buffer(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

export async function downloadGoogleDriveFile(fileId, destPath, { expectedKind = 'any', expectedSha256 = '', timeoutMs = 45000 } = {}) {
  if (!fileId || !/^[A-Za-z0-9_-]{10,}$/.test(fileId)) {
    return { ok: false, error: 'invalid-drive-id' };
  }

  const fetchWithConfirm = async (url) => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, { redirect: 'follow', signal: ctrl.signal });
      if (!res.ok) return { ok: false, error: `http-${res.status}` };
      const ctype = String(res.headers.get('content-type') || '').toLowerCase();
      if (ctype.includes('text/html')) {
        const html = await res.text();
        const uuidMatch = html.match(/name="uuid"\s+value="([^"]+)"/i);
        const confirmMatch = html.match(/name="confirm"\s+value="([^"]+)"/i);
        const actionMatch = html.match(/id="download-form"\s+action="([^"]+)"/i);
        if (uuidMatch || confirmMatch) {
          const base = actionMatch ? actionMatch[1].replace(/&amp;/g, '&') : 'https://drive.usercontent.google.com/download';
          const u = new URL(base);
          u.searchParams.set('id', fileId);
          u.searchParams.set('export', 'download');
          u.searchParams.set('confirm', confirmMatch ? confirmMatch[1] : 't');
          if (uuidMatch) u.searchParams.set('uuid', uuidMatch[1]);
          const res2 = await fetch(u.toString(), { redirect: 'follow', signal: ctrl.signal });
          if (!res2.ok) return { ok: false, error: `http-${res2.status}` };
          const buf2 = Buffer.from(await res2.arrayBuffer());
          return { ok: true, buf: buf2 };
        }
        return { ok: false, error: 'drive-html-gate' };
      }
      const buf = Buffer.from(await res.arrayBuffer());
      return { ok: true, buf };
    } catch (err) {
      return { ok: false, error: String(err?.message || err) };
    } finally {
      clearTimeout(timer);
    }
  };

  const primaryUrl = `https://drive.usercontent.google.com/download?id=${encodeURIComponent(fileId)}&export=download&confirm=t`;
  let res = await fetchWithConfirm(primaryUrl);
  if (!res.ok) {
    const fallbackUrl = `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`;
    res = await fetchWithConfirm(fallbackUrl);
  }
  if (!res.ok || !res.buf?.length) return { ok: false, error: res.error || 'empty-download' };

  if (expectedKind === 'video' && !detectVideoMime(res.buf)) {
    return { ok: false, error: 'invalid-video-magic' };
  }
  if (expectedKind === 'image' && !detectImageMime(res.buf)) {
    return { ok: false, error: 'invalid-image-magic' };
  }
  if (expectedSha256 && sha256Buffer(res.buf) !== expectedSha256.toLowerCase()) {
    return { ok: false, error: 'sha256-mismatch' };
  }

  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  const tmpPath = `${destPath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, res.buf, { mode: 0o600 });
  fs.renameSync(tmpPath, destPath);
  return { ok: true, bytes: res.buf.length, path: destPath };
}

export async function ensureVideoFromManifest(videoAsset, { homeDir = os.homedir(), rootDir = REPO_ROOT } = {}) {
  const existing = findLocalVideoFile({ wallpaper: { videoAsset } }, { homeDir, rootDir });
  if (existing.ok) return { ...existing, downloaded: false };
  const manifest = readMediaManifest(rootDir);
  const entry = manifest?.videos?.[videoAsset];
  if (!entry?.id) return { ok: false, error: 'manifest-missing-video' };
  const { videosDir } = getMediaDirs(homeDir);
  const destPath = path.join(videosDir, path.basename(videoAsset));
  const dl = await downloadGoogleDriveFile(entry.id, destPath, {
    expectedKind: 'video',
    expectedSha256: entry.sha256 || '',
  });
  if (!dl.ok) return dl;
  const verified = validateSafeVideoFile(destPath, rootDir);
  return verified.ok ? { ...verified, downloaded: true } : verified;
}

export async function ensureWallpaperFromManifest(assetRel, { homeDir = os.homedir(), rootDir = REPO_ROOT } = {}) {
  const existing = findLocalWallpaperFile(assetRel, { homeDir, rootDir });
  if (existing) return { ok: true, filePath: existing, downloaded: false };
  const manifest = readMediaManifest(rootDir);
  const entry = manifest?.wallpapers?.[assetRel];
  if (!entry?.id) return { ok: false, error: 'manifest-missing-wallpaper' };
  const { wallpapersCacheDir } = getMediaDirs(homeDir);
  const destPath = path.join(wallpapersCacheDir, path.basename(assetRel));
  const dl = await downloadGoogleDriveFile(entry.id, destPath, {
    expectedKind: 'image',
    expectedSha256: entry.sha256 || '',
  });
  if (!dl.ok) return dl;
  return { ok: true, filePath: destPath, downloaded: true };
}

export async function syncAllMedia({ homeDir = os.homedir(), rootDir = REPO_ROOT, includeWallpapers = true, include4k = false } = {}) {
  const manifest = readMediaManifest(rootDir);
  if (!manifest) return { ok: false, error: 'manifest-not-found', downloaded: [], skipped: [], failed: [] };

  const downloaded = [];
  const skipped = [];
  const failed = [];

  for (const [name, entry] of Object.entries(manifest.videos || {})) {
    if (!entry.default && !include4k) continue;
    const res = await ensureVideoFromManifest(name, { homeDir, rootDir });
    if (res.ok && res.downloaded) downloaded.push(name);
    else if (res.ok) skipped.push(name);
    else failed.push({ name, error: res.error });
  }

  if (includeWallpapers) {
    for (const rel of Object.keys(manifest.wallpapers || {})) {
      const res = await ensureWallpaperFromManifest(rel, { homeDir, rootDir });
      if (res.ok && res.downloaded) downloaded.push(rel);
      else if (res.ok) skipped.push(rel);
      else failed.push({ name: rel, error: res.error });
    }
  }

  return { ok: failed.length === 0, downloaded, skipped, failed };
}
