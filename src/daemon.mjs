#!/usr/bin/env node
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CdpClient, discoverCdpPort, isAntigravityTarget, listCdpPages } from './cdp.mjs';
import {
  REPO_ROOT,
  THEME_MAP,
  getUserPaths,
  loadSafeImageAsDataUri,
  loadUserConfig,
  resolveBundledAssetPath,
  saveUploadedWallpaper,
  saveUserConfig,
} from './config.mjs';
import { createMediaServer, validateSafeVideoFile } from './media-server.mjs';
import {
  ensureVideoFromManifest,
  ensureWallpaperFromManifest,
  findLocalVideoFile,
  findLocalWallpaperFile,
  syncAllMedia,
} from './media-sync.mjs';
import { buildClientBundle, buildTeardownScript } from './runtime/bundle.mjs';

const RPC_BINDING = '__agSapphireRpc';

export function isProcessAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err && err.code === 'EPERM';
  }
}

export function resolveWallpaperData(cfg, rootDir = REPO_ROOT, homeDir = os.homedir()) {
  if (!cfg?.enabled || !cfg?.wallpaper?.enabled) return { ok: true, dataUri: '', mime: '' };
  if (cfg.wallpaper.customPath) {
    const custom = loadSafeImageAsDataUri(cfg.wallpaper.customPath, rootDir);
    if (custom.ok) return custom;
  }
  const rel = cfg.wallpaper.asset || 'assets/wallpapers/shorekeeper-butterfly.jpg';
  const localFile = findLocalWallpaperFile(rel, { homeDir, rootDir }) || resolveBundledAssetPath(rel, rootDir);
  if (localFile) {
    const loaded = loadSafeImageAsDataUri(localFile, rootDir);
    if (loaded.ok) return loaded;
  }
  const fallback = resolveBundledAssetPath('assets/wallpapers/shorekeeper-butterfly.jpg', rootDir);
  return fallback ? loadSafeImageAsDataUri(fallback, rootDir) : { ok: false, error: 'invalid-asset' };
}

function openNativeVideoDialog() {
  if (process.platform !== 'win32') return Promise.resolve('');
  const psScript = [
    'Add-Type -AssemblyName System.Windows.Forms',
    '$d = New-Object System.Windows.Forms.OpenFileDialog',
    '$d.Title = "Select Live Wallpaper Video (.mp4, .webm)"',
    '$d.Filter = "Video Files (*.mp4;*.webm;*.m4v;*.mov)|*.mp4;*.webm;*.m4v;*.mov"',
    '$d.CheckFileExists = $true',
    'if ($d.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) { [Console]::Out.Write($d.FileName) }',
  ].join('; ');
  return new Promise((resolve) => {
    execFile(
      'powershell.exe',
      ['-NoProfile', '-STA', '-Command', psScript],
      { windowsHide: true, timeout: 120000, maxBuffer: 65536 },
      (err, stdout) => {
        if (err) return resolve('');
        resolve(String(stdout || '').trim());
      }
    );
  });
}

export class SapphireDaemon {
  constructor(options = {}) {
    this.homeDir = options.homeDir || os.homedir();
    this.rootDir = options.rootDir || REPO_ROOT;
    this.overridePort = options.port || null;
    this.sessions = new Map();
    this.timer = null;
    this.stopping = false;
    this.cfg = loadUserConfig(this.homeDir);
    this.mediaServer = createMediaServer();
    this.lastConfigMtimeMs = this._readConfigMtime();
    this.pickingVideo = false;
  }

  _readConfigMtime() {
    try {
      const { configFile } = getUserPaths(this.homeDir);
      return fs.existsSync(configFile) ? fs.statSync(configFile).mtimeMs : 0;
    } catch {
      return 0;
    }
  }

  _writePidLock() {
    const { pidFile } = getUserPaths(this.homeDir);
    fs.mkdirSync(path.dirname(pidFile), { recursive: true });
    if (fs.existsSync(pidFile)) {
      const oldPid = Number.parseInt(fs.readFileSync(pidFile, 'utf8').trim(), 10);
      if (oldPid && oldPid !== process.pid && isProcessAlive(oldPid)) {
        try { process.kill(oldPid, 'SIGTERM'); } catch {}
      }
    }
    fs.writeFileSync(pidFile, String(process.pid), 'utf8');
  }

  _clearPidLock() {
    const { pidFile } = getUserPaths(this.homeDir);
    try {
      if (fs.existsSync(pidFile) && fs.readFileSync(pidFile, 'utf8').trim() === String(process.pid)) {
        fs.unlinkSync(pidFile);
      }
    } catch {}
  }

  async _resolveActiveMedia(cfg, { allowDownload = false } = {}) {
    const enabled = Boolean(cfg?.enabled && cfg?.wallpaper?.enabled !== false);
    if (!enabled) {
      await this.mediaServer.clearActiveVideo();
      return { wallpaperDataUri: '', videoStreamUrl: '' };
    }

    // Ensure static wallpaper / poster is present (falls back to Drive manifest when allowed)
    let wp = resolveWallpaperData(cfg, this.rootDir, this.homeDir);
    if (allowDownload && !cfg.wallpaper.customPath && cfg.wallpaper.asset) {
      const localWp = findLocalWallpaperFile(cfg.wallpaper.asset, { homeDir: this.homeDir, rootDir: this.rootDir });
      if (!localWp) {
        const synced = await ensureWallpaperFromManifest(cfg.wallpaper.asset, { homeDir: this.homeDir, rootDir: this.rootDir });
        if (synced.ok) wp = resolveWallpaperData(cfg, this.rootDir, this.homeDir);
      }
    }

    let videoStreamUrl = '';
    if (cfg.wallpaper.mode === 'video') {
      let localVid = findLocalVideoFile(cfg, { homeDir: this.homeDir, rootDir: this.rootDir });
      if (!localVid.ok && allowDownload && !cfg.wallpaper.videoPath) {
        localVid = await ensureVideoFromManifest(cfg.wallpaper.videoAsset || 'iuno-moonlight-lantern.mp4', {
          homeDir: this.homeDir,
          rootDir: this.rootDir,
        });
      }
      if (localVid.ok && localVid.filePath) {
        const srv = await this.mediaServer.setActiveVideo(localVid.filePath, this.rootDir);
        if (srv.ok) videoStreamUrl = srv.url;
      } else {
        await this.mediaServer.clearActiveVideo();
      }
    } else {
      await this.mediaServer.clearActiveVideo();
    }

    return {
      wallpaperDataUri: wp.ok ? wp.dataUri : '',
      videoStreamUrl,
    };
  }

  async _handleRpc(client, rawPayload) {
    let req = null;
    try { req = JSON.parse(String(rawPayload || '')); } catch { return; }
    const { id, action, payload } = req || {};
    if (!id || !action) return;

    let resp = { ok: false, error: 'unknown-action' };
    try {
      if (action === 'get-state') {
        this.cfg = loadUserConfig(this.homeDir);
        const media = await this._resolveActiveMedia(this.cfg, { allowDownload: false });
        resp = { ok: true, config: this.cfg, ...media };
      } else if (action === 'save-config') {
        this.cfg = saveUserConfig(payload || {}, this.homeDir);
        this.lastConfigMtimeMs = this._readConfigMtime();
        const media = await this._resolveActiveMedia(this.cfg, { allowDownload: true });
        resp = { ok: true, config: this.cfg, ...media };
        await this._broadcastState(client, media);
      } else if (action === 'select-theme') {
        const themeId = String(payload?.themeId || '').trim().toLowerCase();
        const theme = THEME_MAP[themeId];
        if (!theme) {
          resp = { ok: false, error: 'unknown-theme' };
        } else {
          const nextMode = theme.defaultMode === 'video' ? 'video' : 'image';
          this.cfg = saveUserConfig(
            {
              enabled: true,
              theme: { preset: theme.id, paletteMode: 'theme' },
              wallpaper: {
                enabled: true,
                mode: nextMode,
                asset: theme.asset,
                customPath: '',
                ...(theme.videoAsset ? { videoAsset: theme.videoAsset, videoPath: '' } : {}),
                opacity: theme.defaultOpacity,
                dimOverlay: theme.defaultDim,
              },
            },
            this.homeDir
          );
          this.lastConfigMtimeMs = this._readConfigMtime();
          const media = await this._resolveActiveMedia(this.cfg, { allowDownload: true });
          resp = { ok: true, config: this.cfg, ...media };
          await this._broadcastState(client, media);
        }
      } else if (action === 'pick-video') {
        if (this.pickingVideo) {
          resp = { ok: false, error: 'picker-busy' };
        } else {
          this.pickingVideo = true;
          try {
            const picked = await openNativeVideoDialog();
            if (!picked) {
              resp = { ok: false, canceled: true };
            } else {
              const checked = validateSafeVideoFile(picked);
              if (!checked.ok) {
                resp = { ok: false, error: checked.error };
              } else {
                this.cfg = saveUserConfig(
                  { enabled: true, wallpaper: { enabled: true, mode: 'video', videoPath: checked.filePath } },
                  this.homeDir
                );
                this.lastConfigMtimeMs = this._readConfigMtime();
                const media = await this._resolveActiveMedia(this.cfg, { allowDownload: false });
                resp = { ok: true, config: this.cfg, fileName: path.basename(checked.filePath), ...media };
                await this._broadcastState(client, media);
              }
            }
          } finally {
            this.pickingVideo = false;
          }
        }
      } else if (action === 'reset-video') {
        const theme = THEME_MAP['moonlight-lantern'];
        this.cfg = saveUserConfig(
          {
            enabled: true,
            theme: { preset: theme?.id || 'moonlight-lantern', paletteMode: 'theme' },
            wallpaper: {
              enabled: true,
              mode: 'video',
              asset: theme?.asset || 'assets/wallpapers/23-moonlight-lantern.jpg',
              customPath: '',
              videoAsset: 'iuno-moonlight-lantern.mp4',
              videoPath: '',
              opacity: theme?.defaultOpacity ?? 0.86,
              dimOverlay: theme?.defaultDim ?? 0.16,
            },
          },
          this.homeDir
        );
        this.lastConfigMtimeMs = this._readConfigMtime();
        const media = await this._resolveActiveMedia(this.cfg, { allowDownload: true });
        resp = { ok: true, config: this.cfg, ...media };
        await this._broadcastState(client, media);
      } else if (action === 'sync-media') {
        const synced = await syncAllMedia({ homeDir: this.homeDir, rootDir: this.rootDir, includeWallpapers: true, include4k: false });
        const media = await this._resolveActiveMedia(this.cfg, { allowDownload: false });
        resp = { ok: synced.ok, synced, config: this.cfg, ...media };
        await this._broadcastState(client, media);
      } else if (action === 'upload-wallpaper') {
        const saved = saveUploadedWallpaper(payload?.dataUri || '', this.homeDir);
        if (!saved.ok) {
          resp = { ok: false, error: saved.error };
        } else {
          this.cfg = saveUserConfig(
            { wallpaper: { enabled: true, mode: 'image', customPath: saved.savedPath }, theme: { paletteMode: 'auto' } },
            this.homeDir
          );
          this.lastConfigMtimeMs = this._readConfigMtime();
          const media = await this._resolveActiveMedia(this.cfg, { allowDownload: false });
          resp = { ok: true, config: this.cfg, ...media };
          await this._broadcastState(client, media);
        }
      } else if (action === 'reset-wallpaper') {
        this.cfg = saveUserConfig(
          { wallpaper: { enabled: true, mode: 'image', customPath: '' }, theme: { paletteMode: 'theme' } },
          this.homeDir
        );
        this.lastConfigMtimeMs = this._readConfigMtime();
        const media = await this._resolveActiveMedia(this.cfg, { allowDownload: true });
        resp = { ok: true, config: this.cfg, ...media };
        await this._broadcastState(client, media);
      } else if (action === 'ping') {
        resp = { ok: true, pid: process.pid, fps: this.cfg.targetFps, mediaServer: this.mediaServer.getStatus() };
      }
    } catch (err) {
      resp = { ok: false, error: String(err?.message || err) };
    }

    if (client.isOpen) {
      const expr = `window.__agSapphireResolve && window.__agSapphireResolve(${JSON.stringify(id)}, ${JSON.stringify(resp)})`;
      client.evaluate(expr).catch(() => {});
    }
  }

  async _broadcastState(skipClient = null, preResolvedMedia = null) {
    const media = preResolvedMedia || (await this._resolveActiveMedia(this.cfg, { allowDownload: false }));
    const expr =
      `window.__agSapphireTheme && window.__agSapphireTheme.applyState(` +
      `${JSON.stringify(this.cfg)}, ${JSON.stringify(media.wallpaperDataUri)}, ${JSON.stringify(media.videoStreamUrl)})`;
    for (const sess of this.sessions.values()) {
      if (sess === skipClient || !sess.isOpen) continue;
      sess.evaluate(expr).catch(() => {});
    }
  }

  async _attachTarget(page) {
    if (this.sessions.has(page.id) || this.stopping) return;
    let client = null;
    try {
      client = await CdpClient.connect(page.webSocketDebuggerUrl);
      this.sessions.set(page.id, client);
      client.on('__close', () => { this.sessions.delete(page.id); });

      await client.send('Page.enable');
      await client.send('Runtime.enable');
      await client.send('Runtime.addBinding', { name: RPC_BINDING });

      client.on('Runtime.bindingCalled', (params) => {
        if (params?.name === RPC_BINDING) {
          void this._handleRpc(client, params.payload);
        }
      });

      this.cfg = loadUserConfig(this.homeDir);
      this.lastConfigMtimeMs = this._readConfigMtime();
      const media = await this._resolveActiveMedia(this.cfg, { allowDownload: true });
      const bundle = buildClientBundle({
        config: this.cfg,
        wallpaperDataUri: media.wallpaperDataUri,
        videoStreamUrl: media.videoStreamUrl,
        rootDir: this.rootDir,
      });

      await client.send('Page.addScriptToEvaluateOnNewDocument', { source: bundle });
      await client.evaluate(bundle);
    } catch {
      if (client) client.close();
      this.sessions.delete(page.id);
    }
  }

  async pollOnce() {
    if (this.stopping) return;
    try {
      const nextMtime = this._readConfigMtime();
      const configChanged = nextMtime !== this.lastConfigMtimeMs;
      this.cfg = loadUserConfig(this.homeDir);
      if (configChanged && this.sessions.size > 0) {
        this.lastConfigMtimeMs = nextMtime;
        await this._broadcastState(null);
      }

      const port = discoverCdpPort(this.overridePort);
      const pages = await listCdpPages(port, 2500);
      const targets = pages.filter(isAntigravityTarget);
      for (const page of targets) {
        if (!this.sessions.has(page.id)) {
          await this._attachTarget(page);
        }
      }
    } catch {}
  }

  async start() {
    this._writePidLock();
    await this.pollOnce();
    const interval = Math.max(1500, Number(this.cfg.pollIntervalMs) || 4000);
    this.timer = setInterval(() => { void this.pollOnce(); }, interval);
  }

  async stop({ teardownDom = false } = {}) {
    if (this.stopping) return;
    this.stopping = true;
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    const teardown = teardownDom ? buildTeardownScript() : '';
    for (const client of this.sessions.values()) {
      if (teardown && client.isOpen) {
        await client.evaluate(teardown).catch(() => {});
      }
      client.close();
    }
    this.sessions.clear();
    await this.mediaServer.close();
    this._clearPidLock();
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const daemon = new SapphireDaemon();
  const shutdown = () => { daemon.stop().finally(() => process.exit(0)); };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
  daemon.start().catch(() => process.exit(1));
}
