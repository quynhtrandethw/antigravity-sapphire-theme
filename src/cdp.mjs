import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

const ALLOWED_CDP_DOMAINS = new Set(['Page', 'Runtime', 'Target']);

export function getPortFileCandidates(platform = process.platform, env = process.env, homeDir = os.homedir()) {
  if (platform === 'win32') {
    const appData = env.APPDATA || path.join(homeDir, 'AppData', 'Roaming');
    return [path.join(appData, 'Antigravity', 'DevToolsActivePort')];
  }
  if (platform === 'darwin') {
    return [path.join(homeDir, 'Library', 'Application Support', 'Antigravity', 'DevToolsActivePort')];
  }
  const xdg = env.XDG_CONFIG_HOME || path.join(homeDir, '.config');
  return [path.join(xdg, 'Antigravity', 'DevToolsActivePort')];
}

export function discoverCdpPort(overridePort = null) {
  if (Number.isInteger(Number(overridePort)) && Number(overridePort) > 0) return Number(overridePort);
  if (process.env.AG_CDP_PORT) {
    const p = Number.parseInt(process.env.AG_CDP_PORT, 10);
    if (Number.isInteger(p) && p > 0 && p <= 65535) return p;
  }
  for (const file of getPortFileCandidates()) {
    try {
      if (!fs.existsSync(file)) continue;
      const firstLine = fs.readFileSync(file, 'utf8').split(/\r?\n/)[0]?.trim();
      const port = Number.parseInt(firstLine, 10);
      if (Number.isInteger(port) && port > 0 && port <= 65535) return port;
    } catch {}
  }
  return 9222;
}

export function listCdpPages(port, timeoutMs = 3000) {
  return new Promise((resolve, reject) => {
    const req = http.get(
      { host: '127.0.0.1', port, path: '/json/list', timeout: timeoutMs },
      (res) => {
        let body = '';
        res.setEncoding('utf8');
        res.on('data', (chunk) => { body += chunk; });
        res.on('end', () => {
          try {
            const parsed = JSON.parse(body);
            resolve(Array.isArray(parsed) ? parsed : []);
          } catch (err) {
            reject(err);
          }
        });
      }
    );
    req.on('timeout', () => { req.destroy(new Error('cdp-list-timeout')); });
    req.on('error', reject);
  });
}

export function isAntigravityTarget(page) {
  if (!page || page.type !== 'page' || !page.webSocketDebuggerUrl) return false;
  const title = String(page.title || '');
  const url = String(page.url || '');
  if (/^devtools:|^chrome-extension:/i.test(url) || /DevTools/i.test(title)) return false;
  return /Antigravity/i.test(title) || /antigravity|workbench|app:\/\//i.test(url);
}

export class CdpClient {
  constructor(ws) {
    this._ws = ws;
    this._nextId = 1;
    this._pending = new Map();
    this._listeners = new Map();
    this._closed = false;

    ws.addEventListener('message', (ev) => {
      let msg = null;
      try { msg = JSON.parse(String(ev.data || '')); } catch { return; }
      if (msg.id && this._pending.has(msg.id)) {
        const entry = this._pending.get(msg.id);
        this._pending.delete(msg.id);
        clearTimeout(entry.timer);
        if (msg.error) entry.reject(new Error(msg.error.message || 'cdp-error'));
        else entry.resolve(msg.result || {});
      } else if (msg.method) {
        const set = this._listeners.get(msg.method);
        if (set) for (const fn of set) { try { fn(msg.params || {}); } catch {} }
      }
    });

    const onEnd = () => {
      if (this._closed) return;
      this._closed = true;
      for (const entry of this._pending.values()) {
        clearTimeout(entry.timer);
        entry.reject(new Error('cdp-closed'));
      }
      this._pending.clear();
      const closeSet = this._listeners.get('__close');
      if (closeSet) for (const fn of closeSet) { try { fn(); } catch {} }
    };
    ws.addEventListener('close', onEnd);
    ws.addEventListener('error', onEnd);
  }

  static connect(wsUrl, timeoutMs = 8000) {
    return new Promise((resolve, reject) => {
      if (!/^ws:\/\/(?:127\.0\.0\.1|localhost):/i.test(wsUrl)) {
        return reject(new Error('refused-non-loopback-cdp'));
      }
      const ws = new WebSocket(wsUrl);
      const timer = setTimeout(() => {
        try { ws.close(); } catch {}
        reject(new Error('cdp-connect-timeout'));
      }, timeoutMs);
      ws.addEventListener('open', () => {
        clearTimeout(timer);
        resolve(new CdpClient(ws));
      }, { once: true });
      ws.addEventListener('error', () => {
        clearTimeout(timer);
        reject(new Error('cdp-connect-error'));
      }, { once: true });
    });
  }

  get isOpen() {
    return !this._closed && this._ws.readyState === WebSocket.OPEN;
  }

  on(eventName, handler) {
    let set = this._listeners.get(eventName);
    if (!set) this._listeners.set(eventName, (set = new Set()));
    set.add(handler);
    return () => set.delete(handler);
  }

  send(method, params = {}, timeoutMs = 8000) {
    const domain = String(method || '').split('.')[0];
    if (!ALLOWED_CDP_DOMAINS.has(domain)) {
      return Promise.reject(new Error(`cdp-domain-not-allowed:${domain}`));
    }
    if (!this.isOpen) return Promise.reject(new Error('cdp-not-open'));
    const id = this._nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (this._pending.delete(id)) reject(new Error(`cdp-timeout:${method}`));
      }, timeoutMs);
      this._pending.set(id, { resolve, reject, timer });
      try {
        this._ws.send(JSON.stringify({ id, method, params }));
      } catch (err) {
        clearTimeout(timer);
        this._pending.delete(id);
        reject(err);
      }
    });
  }

  async evaluate(expression, awaitPromise = false, timeoutMs = 6000) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise,
    }, timeoutMs);
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text || 'eval-failed');
    }
    return res.result?.value;
  }

  close() {
    this._closed = true;
    try { this._ws.close(); } catch {}
  }
}
