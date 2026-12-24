import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

export const MAX_VIDEO_BYTES = 250 * 1024 * 1024;
const BLOCKED_PATH_SEGMENTS = new Set(['.ssh', '.aws', '.azure', '.kube', '.gnupg', '.gpg', '.docker', 'keychains']);
const VIDEO_EXT_TO_MIME = Object.freeze({
  '.mp4': 'video/mp4',
  '.m4v': 'video/mp4',
  '.mov': 'video/mp4',
  '.webm': 'video/webm',
});

export function detectVideoMime(buf) {
  if (!buf || buf.length < 12) return '';
  if (buf.subarray(4, 8).toString('ascii') === 'ftyp') return 'video/mp4';
  if (buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3) return 'video/webm';
  return '';
}

function hasBlockedSegment(filePath) {
  const parts = path.resolve(filePath).split(/[\\/]+/).map((s) => s.toLowerCase());
  return parts.some((seg) => BLOCKED_PATH_SEGMENTS.has(seg));
}

export function validateSafeVideoFile(candidatePath, baseDir = process.cwd()) {
  if (typeof candidatePath !== 'string' || !candidatePath.trim()) {
    return { ok: false, error: 'empty-path' };
  }
  const resolved = path.isAbsolute(candidatePath) ? path.resolve(candidatePath) : path.resolve(baseDir, candidatePath);
  if (hasBlockedSegment(resolved)) return { ok: false, error: 'blocked-path' };
  const ext = path.extname(resolved).toLowerCase();
  if (!VIDEO_EXT_TO_MIME[ext]) return { ok: false, error: 'unsupported-ext' };
  if (!fs.existsSync(resolved)) return { ok: false, error: 'not-found' };

  let stat;
  try {
    stat = fs.statSync(resolved);
  } catch {
    return { ok: false, error: 'stat-failed' };
  }
  if (!stat.isFile() || stat.size === 0 || stat.size > MAX_VIDEO_BYTES) {
    return { ok: false, error: 'invalid-size' };
  }

  let fd = null;
  try {
    fd = fs.openSync(resolved, 'r');
    const head = Buffer.alloc(16);
    const readBytes = fs.readSync(fd, head, 0, 16, 0);
    const mime = detectVideoMime(head.subarray(0, readBytes));
    if (!mime) return { ok: false, error: 'invalid-magic' };
    return { ok: true, filePath: resolved, mime, bytes: stat.size };
  } catch {
    return { ok: false, error: 'read-failed' };
  } finally {
    if (fd !== null) {
      try { fs.closeSync(fd); } catch {}
    }
  }
}

export function parseByteRange(rangeHeader, totalBytes) {
  if (typeof rangeHeader !== 'string' || !rangeHeader.startsWith('bytes=')) return null;
  const spec = rangeHeader.slice(6).split(',')[0].trim();
  const dash = spec.indexOf('-');
  if (dash < 0) return null;
  const startRaw = spec.slice(0, dash).trim();
  const endRaw = spec.slice(dash + 1).trim();

  let start;
  let end;
  if (!startRaw && endRaw) {
    const suffix = Number.parseInt(endRaw, 10);
    if (!Number.isFinite(suffix) || suffix <= 0) return { invalid: true };
    start = Math.max(0, totalBytes - suffix);
    end = totalBytes - 1;
  } else {
    start = Number.parseInt(startRaw, 10);
    end = endRaw ? Number.parseInt(endRaw, 10) : totalBytes - 1;
    if (!Number.isFinite(start) || !Number.isFinite(end)) return { invalid: true };
  }

  if (start < 0 || start >= totalBytes || end < start) return { invalid: true };
  end = Math.min(end, totalBytes - 1);
  return { start, end, length: end - start + 1 };
}

export function createMediaServer() {
  const token = crypto.randomBytes(24).toString('hex');
  const sockets = new Set();
  let server = null;
  let listenPort = 0;
  let active = null;
  let rev = 0;

  function handleRequest(req, res) {
    const method = String(req.method || 'GET').toUpperCase();
    if (method !== 'GET' && method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Method Not Allowed');
      return;
    }

    let parsedUrl;
    try {
      parsedUrl = new URL(req.url || '/', 'http://127.0.0.1');
    } catch {
      res.writeHead(400);
      res.end();
      return;
    }

    if (parsedUrl.pathname !== '/media' || parsedUrl.searchParams.get('t') !== token || !active) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    // Re-validate size/existence at read time to prevent TOCTOU errors
    const checked = validateSafeVideoFile(active.filePath);
    if (!checked.ok) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Media Unavailable');
      return;
    }

    const total = checked.bytes;
    const baseHeaders = {
      'Content-Type': checked.mime,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Access-Control-Allow-Origin': '*',
      'Cross-Origin-Resource-Policy': 'cross-origin',
    };

    const rangeHeader = req.headers.range;
    if (rangeHeader) {
      const rng = parseByteRange(rangeHeader, total);
      if (!rng || rng.invalid) {
        res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${total}` });
        res.end();
        return;
      }
      res.writeHead(206, {
        ...baseHeaders,
        'Content-Range': `bytes ${rng.start}-${rng.end}/${total}`,
        'Content-Length': String(rng.length),
      });
      if (method === 'HEAD') {
        res.end();
        return;
      }
      const stream = fs.createReadStream(checked.filePath, { start: rng.start, end: rng.end });
      const cleanup = () => { try { stream.destroy(); } catch {} };
      res.on('close', cleanup);
      stream.on('error', () => { if (!res.headersSent) res.writeHead(500); res.end(); });
      stream.pipe(res);
      return;
    }

    res.writeHead(200, { ...baseHeaders, 'Content-Length': String(total) });
    if (method === 'HEAD') {
      res.end();
      return;
    }
    const stream = fs.createReadStream(checked.filePath);
    const cleanup = () => { try { stream.destroy(); } catch {} };
    res.on('close', cleanup);
    stream.on('error', () => { if (!res.headersSent) res.writeHead(500); res.end(); });
    stream.pipe(res);
  }

  async function ensureListening() {
    if (server && listenPort > 0) return listenPort;
    server = http.createServer(handleRequest);
    server.on('connection', (sock) => {
      sockets.add(sock);
      sock.on('close', () => sockets.delete(sock));
    });
    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', () => {
        server.off('error', reject);
        const addr = server.address();
        listenPort = typeof addr === 'object' && addr ? addr.port : 0;
        resolve();
      });
    });
    return listenPort;
  }

  async function setActiveVideo(filePath, baseDir = process.cwd()) {
    const checked = validateSafeVideoFile(filePath, baseDir);
    if (!checked.ok) return checked;
    const changed = !active || active.filePath !== checked.filePath || active.bytes !== checked.bytes;
    active = checked;
    if (changed) rev += 1;
    const port = await ensureListening();
    return {
      ok: true,
      url: `http://127.0.0.1:${port}/media?t=${token}&r=${rev}`,
      mime: checked.mime,
      bytes: checked.bytes,
      filePath: checked.filePath,
      rev,
    };
  }

  async function close() {
    active = null;
    listenPort = 0;
    const srv = server;
    server = null;
    for (const sock of sockets) {
      try { sock.destroy(); } catch {}
    }
    sockets.clear();
    if (srv) {
      await new Promise((resolve) => {
        try { srv.close(() => resolve()); } catch { resolve(); }
      });
    }
  }

  async function clearActiveVideo() {
    await close();
  }

  function getStatus() {
    return {
      running: Boolean(server && listenPort > 0),
      port: listenPort,
      hasVideo: Boolean(active),
      mime: active?.mime || '',
      bytes: active?.bytes || 0,
      rev,
    };
  }

  return { setActiveVideo, clearActiveVideo, getStatus, close };
}
