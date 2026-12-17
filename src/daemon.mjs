#!/usr/bin/env node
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
import { DesktopPetSupervisor } from './desktop-pet.mjs';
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

export function resolveWallpaperData(cfg, rootDir = REPO_ROOT) {
  if (!cfg?.enabled || !cfg?.wallpaper?.enabled) return { ok: true, dataUri: '', mime: '' };
  if (cfg.wallpaper.customPath) {
    const custom = loadSafeImageAsDataUri(cfg.wallpaper.customPath, rootDir);
    if (custom.ok) return custom;
  }
  const bundled = resolveBundledAssetPath(cfg.wallpaper.asset || 'assets/wallpapers/shorekeeper-butterfly.jpg', rootDir);
  return bundled ? loadSafeImageAsDataUri(bundled, rootDir) : { ok: false, error: 'invalid-asset' };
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
    this.petSupervisor = new DesktopPetSupervisor({
      homeDir: this.homeDir,
      rootDir: this.rootDir,
      watchProcess: options.watchProcess || 'Antigravity',
    });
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

  async _handleRpc(client, rawPayload) {
    let req = null;
    try { req = JSON.parse(String(rawPayload || '')); } catch { return; }
    const { id, action, payload } = req || {};
    if (!id || !action) return;

    let resp = { ok: false, error: 'unknown-action' };
    try {
      if (action === 'get-state') {
        this.cfg = loadUserConfig(this.homeDir);
        const wp = resolveWallpaperData(this.cfg, this.rootDir);
        resp = { ok: true, config: this.cfg, wallpaperDataUri: wp.ok ? wp.dataUri : '' };
      } else if (action === 'save-config') {
        this.cfg = saveUserConfig(payload || {}, this.homeDir);
        const wp = resolveWallpaperData(this.cfg, this.rootDir);
        resp = { ok: true, config: this.cfg, wallpaperDataUri: wp.ok ? wp.dataUri : '' };
        this.petSupervisor.sync(this.cfg, this.sessions.size > 0);
        await this._broadcastState(client);
      } else if (action === 'select-theme') {
        const themeId = String(payload?.themeId || '').trim().toLowerCase();
        const theme = THEME_MAP[themeId];
        if (!theme) {
          resp = { ok: false, error: 'unknown-theme' };
        } else {
          this.cfg = saveUserConfig(
            {
              enabled: true,
              theme: { preset: theme.id, paletteMode: 'theme' },
              wallpaper: {
                enabled: true,
                asset: theme.asset,
                customPath: '',
                opacity: theme.defaultOpacity,
                dimOverlay: theme.defaultDim,
              },
            },
            this.homeDir
          );
          const wp = resolveWallpaperData(this.cfg, this.rootDir);
          resp = { ok: true, config: this.cfg, wallpaperDataUri: wp.ok ? wp.dataUri : '' };
          this.petSupervisor.sync(this.cfg, this.sessions.size > 0);
          await this._broadcastState(client);
        }
      } else if (action === 'pet-activity') {
        this.petSupervisor.setActivity(String(payload?.activity || 'idle'), this.cfg);
        resp = { ok: true };
      } else if (action === 'upload-wallpaper') {
        const saved = saveUploadedWallpaper(payload?.dataUri || '', this.homeDir);
        if (!saved.ok) {
          resp = { ok: false, error: saved.error };
        } else {
          this.cfg = saveUserConfig(
            { wallpaper: { enabled: true, customPath: saved.savedPath }, theme: { paletteMode: 'auto' } },
            this.homeDir
          );
          const wp = resolveWallpaperData(this.cfg, this.rootDir);
          resp = { ok: true, config: this.cfg, wallpaperDataUri: wp.ok ? wp.dataUri : '' };
          this.petSupervisor.sync(this.cfg, this.sessions.size > 0);
          await this._broadcastState(client);
        }
      } else if (action === 'reset-wallpaper') {
        this.cfg = saveUserConfig({ wallpaper: { enabled: true, customPath: '' }, theme: { paletteMode: 'theme' } }, this.homeDir);
        const wp = resolveWallpaperData(this.cfg, this.rootDir);
        resp = { ok: true, config: this.cfg, wallpaperDataUri: wp.ok ? wp.dataUri : '' };
        this.petSupervisor.sync(this.cfg, this.sessions.size > 0);
        await this._broadcastState(client);
      } else if (action === 'ping') {
        resp = { ok: true, pid: process.pid, fps: this.cfg.targetFps };
      }
    } catch (err) {
      resp = { ok: false, error: String(err?.message || err) };
    }

    if (client.isOpen) {
      const expr = `window.__agSapphireResolve && window.__agSapphireResolve(${JSON.stringify(id)}, ${JSON.stringify(resp)})`;
      client.evaluate(expr).catch(() => {});
    }
  }

  async _broadcastState(skipClient = null) {
    const wp = resolveWallpaperData(this.cfg, this.rootDir);
    const expr = `window.__agSapphireTheme && window.__agSapphireTheme.applyState(${JSON.stringify(this.cfg)}, ${JSON.stringify(wp.ok ? wp.dataUri : '')})`;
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
      const wp = resolveWallpaperData(this.cfg, this.rootDir);
      const bundle = buildClientBundle({
        config: this.cfg,
        wallpaperDataUri: wp.ok ? wp.dataUri : '',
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
      const cmd = this.petSupervisor.consumeCommand();
      if (cmd === 'dock' || cmd === 'app') {
        this.cfg = saveUserConfig({ pets: { enabled: true, mode: cmd } }, this.homeDir);
        await this._broadcastState();
      } else if (cmd === 'off') {
        this.cfg = saveUserConfig({ pets: { enabled: false } }, this.homeDir);
        await this._broadcastState();
      } else {
        this.cfg = loadUserConfig(this.homeDir);
      }
      const port = discoverCdpPort(this.overridePort);
      const pages = await listCdpPages(port, 2500);
      const targets = pages.filter(isAntigravityTarget);
      for (const page of targets) {
        if (!this.sessions.has(page.id)) {
          await this._attachTarget(page);
        }
      }
      this.petSupervisor.sync(this.cfg, this.sessions.size > 0 || targets.length > 0);
    } catch {}
  }

  async start() {
    this._writePidLock();
    await this.pollOnce();
    const interval = Math.max(1500, Number(this.cfg.pollIntervalMs) || 4000);
    this.timer = setInterval(() => { void this.pollOnce(); }, interval);
    this.timer.unref?.();
  }

  async stop({ teardownDom = false } = {}) {
    if (this.stopping) return;
    this.stopping = true;
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    this.petSupervisor.stop(this.cfg);
    const teardown = teardownDom ? buildTeardownScript() : '';
    for (const client of this.sessions.values()) {
      if (teardown && client.isOpen) {
        await client.evaluate(teardown).catch(() => {});
      }
      client.close();
    }
    this.sessions.clear();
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
