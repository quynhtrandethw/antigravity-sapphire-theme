#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CdpClient, discoverCdpPort, isAntigravityTarget, listCdpPages } from '../src/cdp.mjs';
import { getUserPaths } from '../src/config.mjs';
import { DesktopPetSupervisor } from '../src/desktop-pet.mjs';
import { buildTeardownScript } from '../src/runtime/bundle.mjs';
import { stopExistingDaemon } from './install.mjs';

export async function uninstallTheme(options = {}) {
  const homeDir = options.homeDir || os.homedir();
  const purgeConfig = Boolean(options.purgeConfig);
  const skipLiveTeardown = Boolean(options.skipLiveTeardown);
  const paths = getUserPaths(homeDir);

  const stoppedPid = stopExistingDaemon(paths.pidFile);
  new DesktopPetSupervisor({ homeDir }).stop();

  let cleanedPages = 0;
  if (!skipLiveTeardown) {
    try {
      const port = discoverCdpPort();
      const pages = (await listCdpPages(port, 2000)).filter(isAntigravityTarget);
      const teardown = buildTeardownScript();
      for (const page of pages) {
        let client = null;
        try {
          client = await CdpClient.connect(page.webSocketDebuggerUrl, 3000);
          await client.evaluate(teardown, false, 3000);
          cleanedPages += 1;
        } catch {} finally {
          client?.close();
        }
      }
    } catch {}
  }

  let removedPluginDir = false;
  if (fs.existsSync(paths.pluginDir)) {
    fs.rmSync(paths.pluginDir, { recursive: true, force: true });
    removedPluginDir = true;
  }

  let removedConfig = false;
  if (purgeConfig && fs.existsSync(paths.configFile)) {
    fs.unlinkSync(paths.configFile);
    removedConfig = true;
  }

  return { ok: true, stoppedPid, cleanedPages, removedPluginDir, removedConfig };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const purgeConfig = process.argv.includes('--purge');
  uninstallTheme({ purgeConfig })
    .then((res) => process.stdout.write(JSON.stringify(res, null, 2) + '\n'))
    .catch((err) => {
      process.stderr.write(String(err?.message || err) + '\n');
      process.exit(1);
    });
}
