#!/usr/bin/env node
import { syncAllMedia } from '../src/media-sync.mjs';

const args = new Set(process.argv.slice(2));
const include4k = args.has('--4k');
const includeWallpapers = !args.has('--video-only');

syncAllMedia({ includeWallpapers, include4k })
  .then((res) => {
    process.stdout.write(JSON.stringify(res, null, 2) + '\n');
    if (!res.ok) process.exit(1);
  })
  .catch((err) => {
    process.stderr.write(`Error: ${err?.message || err}\n`);
    process.exit(1);
  });
