#!/usr/bin/env node
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { REPO_ROOT, getUserPaths, loadUserConfig, readDefaultConfig, writeJsonAtomic } from '../src/config.mjs';
import { isProcessAlive } from '../src/daemon.mjs';

const COPY_FILES = ['package.json', 'plugin.json'];
const COPY_DIRS = ['assets', 'config', 'sidecars', 'src'];

function copyRecursive(src, dst) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dst, entry));
    }
    return;
  }
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

export function stopExistingDaemon(pidFile) {
  try {
    if (!fs.existsSync(pidFile)) return null;
    const pid = Number.parseInt(fs.readFileSync(pidFile, 'utf8').trim(), 10);
    if (pid && isProcessAlive(pid)) {
      process.kill(pid, 'SIGTERM');
      return pid;
    }
  } catch {}
  return null;
}

export function installTheme(options = {}) {
  const homeDir = options.homeDir || os.homedir();
  const rootDir = options.rootDir || REPO_ROOT;
  const preserveConfig = Boolean(options.preserveConfig);
  const startDaemon = options.startDaemon !== false;

  const paths = getUserPaths(homeDir);
  const stoppedOldPid = stopExistingDaemon(paths.pidFile);

  // Clean up legacy v2.0.0 native DesktopPets artifacts if upgrading
  const legacyPetsPid = path.join(paths.pluginDir, '.desktop-pets.pid');
  const configBaseDir = path.dirname(paths.configFile);
  stopExistingDaemon(legacyPetsPid);
  for (const legacyPath of [
    legacyPetsPid,
    path.join(paths.pluginDir, 'bin'),
    path.join(configBaseDir, 'antigravity-sapphire-theme-pets.json'),
    path.join(configBaseDir, 'antigravity-sapphire-theme-pets.cmd'),
  ]) {
    try { fs.rmSync(legacyPath, { recursive: true, force: true }); } catch {}
  }

  fs.mkdirSync(paths.pluginDir, { recursive: true });
  for (const relFile of COPY_FILES) {
    fs.copyFileSync(path.join(rootDir, relFile), path.join(paths.pluginDir, relFile));
  }
  for (const relDir of COPY_DIRS) {
    copyRecursive(path.join(rootDir, relDir), path.join(paths.pluginDir, relDir));
  }

  // Mirror any bundled local wallpapers into the user media cache so Drive-hosted wallpapers stay instant locally
  const localWpSrcDir = path.join(rootDir, 'assets', 'wallpapers');
  const wpCacheDir = path.join(paths.userMediaDir, 'wallpapers');
  if (fs.existsSync(localWpSrcDir)) {
    fs.mkdirSync(wpCacheDir, { recursive: true });
    for (const fname of fs.readdirSync(localWpSrcDir)) {
      if (!/\.jpg$/i.test(fname)) continue;
      const dst = path.join(wpCacheDir, fname);
      if (!fs.existsSync(dst)) {
        try { fs.copyFileSync(path.join(localWpSrcDir, fname), dst); } catch {}
      }
    }
  }

  const defaults = readDefaultConfig();
  const nextCfg = preserveConfig && fs.existsSync(paths.configFile)
    ? loadUserConfig(homeDir)
    : defaults;
  writeJsonAtomic(paths.configFile, nextCfg);

  let daemonPid = null;
  if (startDaemon) {
    const daemonEntry = path.join(paths.pluginDir, 'src', 'daemon.mjs');
    const child = spawn(process.execPath, [daemonEntry], {
      cwd: paths.pluginDir,
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
    });
    child.unref();
    daemonPid = child.pid || null;
  }

  return {
    ok: true,
    pluginDir: '~/.gemini/config/plugins/antigravity-sapphire-theme',
    configFile: '~/.gemini/config/antigravity-sapphire-theme.json',
    targetFps: nextCfg.targetFps,
    stoppedOldPid,
    daemonPid,
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const preserveConfig = process.argv.includes('--preserve-config');
  const startDaemon = !process.argv.includes('--no-daemon');
  const res = installTheme({ preserveConfig, startDaemon });
  process.stdout.write(JSON.stringify(res, null, 2) + '\n');
}
