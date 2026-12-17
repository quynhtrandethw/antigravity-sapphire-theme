#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import { discoverCdpPort, isAntigravityTarget, listCdpPages } from '../src/cdp.mjs';
import { getUserPaths, loadUserConfig } from '../src/config.mjs';
import { isProcessAlive } from '../src/daemon.mjs';
import { DesktopPetSupervisor } from '../src/desktop-pet.mjs';

async function main() {
  const paths = getUserPaths(os.homedir());
  const installed = fs.existsSync(paths.pluginDir);
  let daemonPid = null;
  let daemonAlive = false;

  if (fs.existsSync(paths.pidFile)) {
    const parsed = Number.parseInt(fs.readFileSync(paths.pidFile, 'utf8').trim(), 10);
    if (parsed > 0) {
      daemonPid = parsed;
      daemonAlive = isProcessAlive(parsed);
    }
  }

  const cfg = loadUserConfig(os.homedir());
  const petSup = new DesktopPetSupervisor({ homeDir: os.homedir() });
  let cdpPort = null;
  let antigravityPages = 0;
  try {
    cdpPort = discoverCdpPort();
    const pages = await listCdpPages(cdpPort, 2000);
    antigravityPages = pages.filter(isAntigravityTarget).length;
  } catch {}

  process.stdout.write(
    JSON.stringify(
      {
        installed,
        daemonPid,
        daemonAlive,
        themePreset: cfg.theme.preset,
        petMode: cfg.pets.mode,
        desktopPetsAlive: petSup.isRunning(),
        targetFps: cfg.targetFps,
        wallpaperEnabled: cfg.wallpaper.enabled,
        cdpPort,
        antigravityPages,
      },
      null,
      2
    ) + '\n'
  );
}

void main();
