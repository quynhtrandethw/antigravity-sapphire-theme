import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import {
  REPO_ROOT,
  THEME_CATALOG,
  loadSafeImageAsDataUri,
  loadThemeThumbnails,
  normalizeConfig,
  readDefaultConfig,
  saveUploadedWallpaper,
} from '../src/config.mjs';
import { buildClientBundle, buildTeardownScript } from '../src/runtime/bundle.mjs';
import { createMediaServer, detectVideoMime, parseByteRange, validateSafeVideoFile } from '../src/media-server.mjs';
import { readMediaManifest } from '../src/media-sync.mjs';
import { installTheme } from '../scripts/install.mjs';
import { uninstallTheme } from '../scripts/uninstall.mjs';
import { applyCustomization, parseCustomizeArgs } from '../scripts/customize.mjs';

function loadBrowserModule(relPath, globalKey) {
  const ctx = {};
  ctx.globalThis = ctx;
  ctx.window = ctx;
  vm.runInNewContext(fs.readFileSync(path.join(REPO_ROOT, relPath), 'utf8'), ctx);
  return ctx[globalKey];
}

const { buildSapphireCss, buildCornerSvg, buildOrnamentSvg } = loadBrowserModule('src/runtime/css.js', '__agSapphireCss');
const paletteMod = loadBrowserModule('src/runtime/palette.js', '__agSapphirePalette');

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

function makeSolidRgba(r, g, b, count = 64) {
  const out = new Uint8ClampedArray(count * 4);
  for (let i = 0; i < count; i++) {
    out[i * 4] = r;
    out[i * 4 + 1] = g;
    out[i * 4 + 2] = b;
    out[i * 4 + 3] = 255;
  }
  return out;
}

test('manifests and default config are valid, default to 60 FPS and Spring theme sync', () => {
  for (const rel of ['package.json', 'plugin.json', 'sidecars/daemon/sidecar.json', 'config/default-theme.json']) {
    const parsed = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8'));
    assert.ok(parsed && typeof parsed === 'object', `Invalid JSON: ${rel}`);
  }
  const cfg = readDefaultConfig();
  assert.equal(cfg.targetFps, 60);
  assert.equal(cfg.theme.paletteMode, 'theme');
  assert.equal(normalizeConfig({ targetFps: 999 }).targetFps, 60);
  assert.equal(normalizeConfig({ targetFps: 144 }).targetFps, 144);
  assert.equal(normalizeConfig({ theme: { paletteMode: 'sakura' } }).theme.paletteMode, 'sakura');
  assert.equal(normalizeConfig({ theme: { customAccent: '#F8A' } }).theme.customAccent, '#ff88aa');
});

test('adaptive palette engine extracts distinct hues from wallpapers and recolors CSS + SVG ornaments', () => {
  const pinkPal = paletteMod.extractPaletteFromRgba(makeSolidRgba(240, 82, 156));
  const greenPal = paletteMod.extractPaletteFromRgba(makeSolidRgba(40, 200, 120));
  const goldPal = paletteMod.extractPaletteFromRgba(makeSolidRgba(245, 180, 48));
  const grayPal = paletteMod.extractPaletteFromRgba(makeSolidRgba(128, 128, 128));

  assert.notEqual(pinkPal.primary, greenPal.primary);
  assert.notEqual(pinkPal.primary, goldPal.primary);
  assert.equal(grayPal.primary, paletteMod.PRESETS.sapphire.primary);

  const customPal = paletteMod.resolvePalette({ theme: { paletteMode: 'custom', customAccent: '#ff5599' } });
  const css = buildSapphireCss(readDefaultConfig(), '', customPal);
  assert.ok(css.includes(`--primary:${customPal.primary}!important`));
  assert.ok(css.includes(`background:linear-gradient(125deg,${customPal.bgElevated}c4,${customPal.primary}9e 58%,#fbbf2440)!important`));
  assert.ok(buildCornerSvg(customPal).includes(encodeURIComponent(customPal.glow)));
  assert.ok(buildOrnamentSvg(customPal).includes(encodeURIComponent(customPal.primary)));
});

test('CSS generator emits balanced pure-ASCII CSS with 0 :has(), 0 backdrop-filter blur, and crystal sticky Projects', () => {
  const avatarRes = loadSafeImageAsDataUri('assets/avatars/furina-80.webp');
  assert.equal(avatarRes.ok, true);
  const css = buildSapphireCss(readDefaultConfig(), avatarRes.dataUri, paletteMod.PRESETS.sapphire);

  assert.ok(css.length > 2000);
  assert.equal(css.includes(':has('), false, 'Must not contain :has()');
  assert.equal(/backdrop-filter:\s*blur/i.test(css), false, 'Must not use backdrop-filter blur');
  assert.equal(/[^\x00-\x7F]/.test(css), false, 'CSS must stay 100% ASCII');
  assert.ok(css.includes(':is([style*="sticky"],.sticky).bg-sidebar'), 'Sticky Projects crystal glass rule must exist');
  assert.equal(css.includes('#040b1d!important'), false, 'Opaque black sticky Projects background must not remain');
  assert.ok(css.includes('sidecars-view'), 'Automations styling must exist');
  assert.ok(css.includes('settings-modal-container'), 'Settings modal styling must exist');
  assert.ok(css.includes('[data-testid="settings-sidebar"]'), 'Antigravity 2.37+ settings sidebar selector must exist');
  assert.ok(css.includes('[data-testid^="settings-nav-item-"].bg-sidebar-secondary'), 'Antigravity 2.37+ active nav pill selector must exist');
  assert.ok(css.includes('div[role="dialog"] .bg-background{background:transparent!important;}'), 'Settings modal inner bg-background must be transparent');
  assert.ok(css.includes('[data-testid="legacy-window-controls-reserve"]'), 'Antigravity 2.38+ header reserve transparency must exist');
  assert.ok(css.includes('[data-testid="window-controls-reserve"]'), 'Antigravity 2.39+ floating window controls reserve transparency must exist');
  assert.ok(css.includes('div.absolute.right-0>div'), 'Antigravity 2.39+ right floating aux toggle wrapper transparency must exist');
  assert.ok(css.includes('[data-testid="holiday-frost-overlay"]{z-index:2!important'), 'Holiday frost overlay visibility lift must exist');
  assert.ok(css.includes('[data-testid="holiday-snow-overlay"]{z-index:2!important'), 'Holiday snow overlay must stay at z-index 2 behind composer pets');
  assert.ok(css.includes('#ag-sapphire-noel-snow{position:fixed!important'), 'Full-window Noel snowfall canvas rule must exist');
  assert.ok(css.includes('[data-ag-has-glyph="1"] :is(img[data-testid="model-selector-icon"]'), 'Single model icon rule must suppress duplicate native icon when glyph fallback is mounted');
  assert.ok(css.includes('[data-testid="sidebar-split"]>div:nth-child(2):not([data-sash-handle]){opacity:0!important'), 'Borderless sidebar divider suppression rule must exist');
  assert.ok(css.includes('border-bottom:0!important;box-shadow:none!important'), 'Header must omit border seams');
  assert.ok(css.includes('html[data-ag-sapphire-sb-collapsed="1"] .agy-layout-vars{--static-cluster-width:48px!important;}'), 'Collapsed sidebar titlebar layout adjustment must exist');
  assert.ok(css.includes(':is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"]) svg:not([data-ag-sapphire-brand="1"]){display:none!important;}'), 'Collapsed sidebar must hide secondary chevron leaving only A logo');
  assert.ok(css.includes(':active{transform:scale(.92)!important'), 'Low-RAM GPU tactile press transition must exist');
  assert.equal(css.includes('#050e23f7'), false, 'Opaque overlay menu background must not return');
  assert.ok(css.includes('[data-ag-sapphire-clip="1"] :is(body,.agy-shell,.agy-inset-shell'), 'Antigravity 2.40+ localized browser-hole container transparency rule must exist');
  assert.ok(css.includes('[data-testid="browser-omnibox-pill"]'), 'Browser omnibox crystal glass rule must exist');
  assert.ok(css.includes('--glass:') && css.includes('--shell-canvas:transparent!important'), 'Antigravity 2.41+ glass & shell-canvas tokens must exist');
  assert.ok(css.includes('.surface-glass,.agy-takeover-card,.agy-fastpick'), 'Antigravity 2.41+ glass surface overrides must exist');
  assert.ok(css.includes('[data-testid="overview-panel-row-browser"]'), 'Antigravity 2.41+ Overview browser row tint must exist');
  assert.ok(css.includes('.agy-sheet[data-sheet-inset]') && css.includes('[data-split-sash]'), 'Antigravity 2.41+ browser-clip sheet-inset & sash cleanup must exist');
  assert.ok(css.includes(':focus-within') && css.includes('::-webkit-scrollbar-thumb'), 'Composer focus aurora & thin sapphire scrollbar must exist');
  assert.ok(css.includes('--font-sans:') && css.includes('line-height:1.62!important') && css.includes(':not(pre)>code'), 'Enhanced typography & inline code pill styling must exist');
  assert.ok(css.includes('contain:layout style!important;font-variant-numeric:tabular-nums'), 'Sidebar row containment and tabular numerals must exist');
  assert.ok(css.includes('[data-ag-cs-conv-seat="1"]'), 'Conversation seat transparency override must exist so wallpaper shows in chat');
  assert.ok(css.includes('svg[viewBox="0 0 180 180"]:not([data-ag-brand-custom="1"]):not([data-ag-sapphire-brand="1"]){display:none!important;}'), 'Permanent anti-duplicate Antigravity logo CSS rule must exist');
  assert.ok(css.includes('[data-testid="prism-glass-theme-card"]{display:none!important;}'), 'Legacy disabled prism-glass-theme card must stay hidden');
  assert.ok(css.includes('text-box:normal!important') && css.includes('overflow-y:visible!important'), 'Antigravity 2.43.1 model label descender clipping fix must exist');
  assert.ok(css.includes('.agy-home .surface-composer>[data-ag-cs-top-toolbar="1"]'), 'Home floating toolbar must override .agy-home specificity');
  assert.ok(css.includes('#ag-sapphire-tet-decor::before') && css.includes('#ag-sapphire-tet-decor .ag-sp-tet-lanterns') && css.includes('#ag-sapphire-tet-decor .ag-sp-tet-hanging-lixi') && css.includes('#ag-sapphire-tet-decor .ag-sp-tet-couplet') && css.includes('#ag-sapphire-tet-decor .ag-sp-tet-ribbon') && css.includes('#ag-sapphire-tet-decor .ag-sp-tet-cloud') && css.includes('#ag-sapphire-tet-decor::after'), 'Tet canopy branch, fairy-light ribbon, swaying lanterns, hanging branch Li Xi, Cau Doi couplet, auspicious cloud, and double Li Xi charm rules must exist');
  assert.ok(css.includes('#ag-sapphire-aurora .ag-sp-aurora-a') && css.includes('data-ag-sapphire-paused="1"'), 'Dreamy aurora layer and CSS animation pause-on-blur rule must exist');
  assert.ok(css.includes('[data-testid="step-plan"]'), 'Antigravity 2.43.1 frosted step-plan card rule must exist');
  assert.ok(buildOrnamentSvg(paletteMod.PRESETS.sapphire).includes('%23f9a8d4'), 'Ornament SVG should include spring pink-blossom glint');

  let depth = 0;
  let parenDepth = 0;
  for (const ch of css) {
    if (ch === '{') depth++;
    else if (ch === '}') depth--;
    else if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth--;
    assert.ok(depth >= 0, 'Unbalanced closing brace in CSS');
    assert.ok(parenDepth >= 0, 'Unbalanced closing paren in CSS');
  }
  assert.equal(depth, 0, 'Unbalanced braces in CSS');
  assert.equal(parenDepth, 0, 'Unbalanced parens in CSS');
});

test('zero innerHTML / outerHTML / eval writes across source and scripts', () => {
  const codeFiles = walkFiles(REPO_ROOT).filter((f) => /\.(?:m?js|cjs)$/.test(f) && !f.endsWith('theme.test.mjs'));
  for (const file of codeFiles) {
    const src = fs.readFileSync(file, 'utf8');
    assert.equal(/\b(?:innerHTML|outerHTML|insertAdjacentHTML)\b/.test(src), false, `Forbidden DOM HTML sink in ${file}`);
    assert.equal(/\beval\s*\(/.test(src), false, `Forbidden eval() in ${file}`);
  }
});

test('bundled assets pass magic-byte validation, uploads persist safely, and blocked paths are rejected', () => {
  const wp = loadSafeImageAsDataUri('assets/wallpapers/shorekeeper-butterfly.jpg');
  assert.equal(wp.ok, true);
  assert.equal(wp.mime, 'image/jpeg');

  const av = loadSafeImageAsDataUri('assets/avatars/furina-80.webp');
  assert.equal(av.ok, true);
  assert.equal(av.mime, 'image/webp');

  const blocked = loadSafeImageAsDataUri(path.join(os.homedir(), '.ssh', 'id_rsa.png'));
  assert.equal(blocked.ok, false);
  assert.equal(blocked.error, 'blocked-path');

  const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-sapphire-up-'));
  try {
    const saved = saveUploadedWallpaper(wp.dataUri, tmpHome);
    assert.equal(saved.ok, true);
    assert.ok(fs.existsSync(saved.savedPath));
    const bad = saveUploadedWallpaper('data:image/png;base64,bm90LWEtcG5n', tmpHome);
    assert.equal(bad.ok, false);
    assert.equal(bad.error, 'invalid-magic');
  } finally {
    fs.rmSync(tmpHome, { recursive: true, force: true });
  }
});

test('runtime bundle compiles cleanly via vm.Script and mounts/destroys cleanly', () => {
  const cfg = readDefaultConfig();
  const wp = loadSafeImageAsDataUri('assets/wallpapers/shorekeeper-butterfly.jpg');
  const scriptSrc = buildClientBundle({ config: cfg, wallpaperDataUri: wp.dataUri });
  assert.doesNotThrow(() => new vm.Script(scriptSrc));
  assert.doesNotThrow(() => new vm.Script(buildTeardownScript()));

  const attrs = new Map();
  const nodes = new Map();
  const mkNode = (tag) => ({
    tagName: tag.toUpperCase(),
    id: '',
    className: '',
    textContent: '',
    style: {},
    children: [],
    _attrs: new Map(),
    setAttribute(k, v) { this._attrs.set(k, String(v)); if (k === 'id') this.id = String(v); },
    getAttribute(k) { return this._attrs.get(k) ?? null; },
    removeAttribute(k) { this._attrs.delete(k); },
    appendChild(c) { this.children.push(c); c.parentElement = this; if (c.id) nodes.set(c.id, c); return c; },
    insertBefore(c) { this.children.unshift(c); c.parentElement = this; if (c.id) nodes.set(c.id, c); return c; },
    querySelector(sel) { return sel === 'img' ? this.children.find((x) => x.tagName === 'IMG') || null : null; },
    remove() { if (this.id) nodes.delete(this.id); },
  });

  const head = mkNode('head');
  const body = mkNode('body');
  const documentElement = {
    setAttribute: (k, v) => attrs.set(k, String(v)),
    getAttribute: (k) => attrs.get(k) ?? null,
    removeAttribute: (k) => attrs.delete(k),
  };
  const doc = {
    head,
    body,
    documentElement,
    hidden: false,
    hasFocus: () => true,
    createElement: (t) => mkNode(t),
    getElementById: (id) => nodes.get(id) || null,
    querySelector: () => null,
    addEventListener: () => {},
  };
  const sandbox = {
    window: null,
    document: doc,
    setTimeout,
    clearTimeout,
    addEventListener: () => {},
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  vm.runInNewContext(scriptSrc, sandbox);
  assert.equal(attrs.get('data-ag-sapphire'), 'on');
  assert.equal(attrs.get('data-ag-sapphire-wp'), 'on');
  assert.ok(nodes.get('ag-sapphire-theme-css'));
  assert.ok(nodes.get('ag-sapphire-wallpaper'));

  vm.runInNewContext(buildTeardownScript(), sandbox);
  assert.equal(attrs.has('data-ag-sapphire'), false);
  assert.equal(nodes.has('ag-sapphire-theme-css'), false);
  assert.equal(nodes.has('ag-sapphire-wallpaper'), false);
});

test('Antigravity 2.37+ Settings Studio mounts inside exact Appearance p-6 container and reacts to Base UI data-open', async () => {
  const cfg = readDefaultConfig();
  const wp = loadSafeImageAsDataUri('assets/wallpapers/shorekeeper-butterfly.jpg');
  const scriptSrc = buildClientBundle({ config: cfg, wallpaperDataUri: wp.dataUri });

  const makeEl = (tag, cls = '', text = '') => {
    const el = {
      tagName: tag.toUpperCase(),
      nodeType: 1,
      id: '',
      className: cls,
      _text: text,
      get textContent() { return this.children.length ? this.children.map((c) => c.textContent).join(' ') : this._text; },
      set textContent(v) { this.children.length = 0; this._text = String(v); },
      style: {},
      children: [],
      parentElement: null,
      _attrs: new Map(),
      _listeners: new Map(),
      setAttribute(k, v) { this._attrs.set(k, String(v)); if (k === 'id') this.id = String(v); },
      getAttribute(k) { return this._attrs.get(k) ?? null; },
      removeAttribute(k) { this._attrs.delete(k); },
      appendChild(c) { this.children.push(c); c.parentElement = this; return c; },
      append(...items) { for (const c of items) this.appendChild(c); },
      insertBefore(c) { this.children.unshift(c); c.parentElement = this; return c; },
      addEventListener(t, fn) { this._listeners.set(t, fn); },
      closest(sel) {
        for (let cur = this; cur; cur = cur.parentElement) {
          if (sel === 'div.p-6' && cur.tagName === 'DIV' && String(cur.className).split(/\s+/).includes('p-6')) return cur;
        }
        return null;
      },
      querySelectorAll(sel) {
        const out = [];
        const walk = (n) => {
          for (const c of n.children || []) {
            if (sel === 'h2, h3' && (c.tagName === 'H2' || c.tagName === 'H3')) out.push(c);
            else if (sel === 'section, div' && (c.tagName === 'SECTION' || c.tagName === 'DIV')) out.push(c);
            walk(c);
          }
        };
        walk(this);
        return out;
      },
      querySelector(sel) {
        if (sel === 'h2, h3') return this.querySelectorAll('h2, h3')[0] || null;
        return null;
      },
      remove() {
        if (this.parentElement) {
          this.parentElement.children = this.parentElement.children.filter((c) => c !== this);
        }
      },
    };
    return el;
  };

  const dlg = makeEl('div', 'agy-dialog settings-modal-container');
  dlg.setAttribute('role', 'dialog');
  const splitRoot = makeEl('div');
  dlg.appendChild(splitRoot);
  const accountP6 = makeEl('div', 'p-6 flex flex-col gap-4');
  accountP6.appendChild(makeEl('h2', '', 'Account'));
  const appearanceP6 = makeEl('div', 'p-6 flex flex-col gap-4');
  appearanceP6.appendChild(makeEl('h2', '', 'Appearance'));
  splitRoot.append(accountP6, appearanceP6);

  const head = makeEl('head');
  const body = makeEl('body');
  let moCallback = null;
  let observedOpts = null;
  class FakeMO {
    constructor(cb) { moCallback = cb; }
    observe(_target, opts) { observedOpts = opts; }
    disconnect() {}
  }

  const attrs = new Map();
  const findById = (root, id) => {
    if (root.id === id) return root;
    for (const c of root.children || []) {
      const hit = findById(c, id);
      if (hit) return hit;
    }
    return null;
  };
  const doc = {
    head,
    body,
    documentElement: {
      setAttribute: (k, v) => attrs.set(k, String(v)),
      getAttribute: (k) => attrs.get(k) ?? null,
      removeAttribute: (k) => attrs.delete(k),
    },
    hidden: false,
    hasFocus: () => true,
    createElement: (t) => makeEl(t),
    getElementById: (id) => findById(head, id) || findById(body, id) || findById(dlg, id),
    querySelector: (sel) => (sel === '[role="dialog"]' ? body._dlg || null : null),
    addEventListener: () => {},
  };
  const sandbox = {
    window: null,
    document: doc,
    MutationObserver: FakeMO,
    setTimeout,
    clearTimeout,
    addEventListener: () => {},
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  vm.runInNewContext(scriptSrc, sandbox);
  assert.equal(findById(appearanceP6, 'ag-sapphire-settings-card'), null);
  assert.ok(observedOpts?.attributes === true);
  assert.ok(observedOpts?.attributeFilter?.includes('data-open'));

  // Simulate Antigravity 2.37+ Base UI flipping data-open on keepMounted Settings dialog
  body._dlg = dlg;
  moCallback([{ type: 'attributes', attributeName: 'data-open', target: dlg }]);
  await new Promise((r) => setTimeout(r, 240));

  assert.equal(findById(accountP6, 'ag-sapphire-settings-card'), null);
  assert.ok(doc.getElementById('ag-sapphire-settings-card'));
  assert.equal(appearanceP6.children.some((c) => c.id === 'ag-sapphire-settings-card'), true);
  assert.equal(findById(appearanceP6, 'ag-sapphire-settings-card').querySelectorAll('section, div').length >= 12, true, 'Studio card should include theme gallery & companion rows');

  vm.runInNewContext(buildTeardownScript(), sandbox);
  assert.equal(findById(appearanceP6, 'ag-sapphire-settings-card'), null);
});

test('Antigravity 2.38+ model icon deduplication injects single multi-color glyphs and tears down cleanly', () => {
  const cfg = readDefaultConfig();
  const scriptSrc = buildClientBundle({ config: cfg });
  const makeNode = (tag, cls = '', text = '', attrsObj = {}) => {
    const el = {
      tagName: tag.toUpperCase(),
      nodeType: 1,
      id: '',
      className: cls,
      _text: text,
      get textContent() { return this.children.length ? this.children.map((c) => c.textContent).join(' ') : this._text; },
      set textContent(v) { this.children.length = 0; this._text = String(v); },
      style: {},
      children: [],
      parentElement: null,
      _attrs: new Map(Object.entries(attrsObj)),
      setAttribute(k, v) { this._attrs.set(k, String(v)); if (k === 'id') this.id = String(v); },
      getAttribute(k) { return this._attrs.get(k) ?? null; },
      removeAttribute(k) { this._attrs.delete(k); },
      get firstChild() { return this.children[0] || null; },
      appendChild(c) { this.children.push(c); c.parentElement = this; return c; },
      removeChild(c) { this.children = this.children.filter((x) => x !== c); c.parentElement = null; return c; },
      insertBefore(c, ref) {
        const idx = ref ? this.children.indexOf(ref) : -1;
        if (idx >= 0) this.children.splice(idx, 0, c);
        else this.children.unshift(c);
        c.parentElement = this;
        return c;
      },
      remove() {
        if (this.parentElement) this.parentElement.removeChild(this);
      },
      querySelector(sel) {
        return this.querySelectorAll(sel)[0] || null;
      },
      querySelectorAll(sel) {
        const out = [];
        const walk = (n) => {
          for (const c of n.children || []) {
            if (sel.includes('[role="menuitem"]') && (c.getAttribute('role') === 'menuitem' || c.tagName === 'BUTTON')) out.push(c);
            else if (sel === '.ag-sapphire-model-glyph' && String(c.className || '').includes('ag-sapphire-model-glyph')) out.push(c);
            else if (sel === '[data-ag-has-glyph]' && c.getAttribute('data-ag-has-glyph') !== null) out.push(c);
            else if (sel.includes('img[data-testid="model-selector-icon"]') && c.tagName === 'IMG' && (c.getAttribute('data-testid') === 'model-selector-icon' || c.getAttribute('data-icon')) && c.getAttribute('src')) out.push(c);
            else if (sel === 'svg' && c.tagName === 'SVG') out.push(c);
            else if (sel.includes('svg[data-ag-sapphire-brand="1"]') && c.tagName === 'SVG' && c.getAttribute('data-ag-sapphire-brand') === '1') out.push(c);
            walk(c);
          }
        };
        walk(this);
        return out;
      },
    };
    return el;
  };

  const trig = makeNode('button', '', 'Gemini 4 Hydrogen Extra High', { 'data-testid': 'model-selector-trigger' });
  const panel = makeNode('div', '', '', { 'data-testid': 'model-selector-panel' });
  const claudeRow = makeNode('div', '', '', { role: 'menuitem' });
  const claudeLead = makeNode('span', 'flex items-center gap-1.5', 'Claude Sonnet 5.5');
  claudeRow.appendChild(claudeLead);
  panel.appendChild(claudeRow);

  const appBtn = makeNode('button', '', '', { 'data-testid': 'app-logo-menu-trigger', 'aria-label': 'Application Menu' });
  const appOrigSvg = makeNode('svg', '', '');
  const appChevronSvg = makeNode('svg', '', '');
  appBtn.appendChild(appOrigSvg);
  appBtn.appendChild(appChevronSvg);
  const toggleClicks = [];
  const sbToggleBtn = makeNode('button', '', '', { 'data-testid': 'sidebar-toggle', 'aria-label': 'Toggle Sidebar', 'aria-expanded': 'true' });
  sbToggleBtn.click = () => {
    toggleClicks.push('toggle');
    sbToggleBtn.setAttribute('aria-expanded', sbToggleBtn.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
  };

  const nativeGemRow = makeNode('div', '', '', { role: 'menuitem' });
  const nativeGemImg = makeNode('img', '', '', { 'data-testid': 'model-selector-icon', src: 'https://www.gstatic.com/images/branding/productlogos/gemini_2026/v1/192px.svg' });
  const nativeGemSpan = makeNode('span', 'flex items-center gap-1.5', 'Gemini 4 Neon');
  nativeGemRow.appendChild(nativeGemImg);
  nativeGemRow.appendChild(nativeGemSpan);
  panel.appendChild(nativeGemRow);

  const argonRow = makeNode('div', '', '', { role: 'menuitem' });
  const argonLead = makeNode('span', 'flex items-center gap-1.5', 'Argon Preview');
  argonRow.appendChild(argonLead);
  panel.appendChild(argonRow);

  const head = makeNode('head');
  const body = makeNode('body');
  body.appendChild(appBtn);
  body.appendChild(sbToggleBtn);
  body.appendChild(trig);
  body.appendChild(panel);
  const rootAttrs = new Map();
  const doc = {
    head,
    body,
    documentElement: {
      setAttribute: (k, v) => rootAttrs.set(k, String(v)),
      getAttribute: (k) => rootAttrs.get(k) ?? null,
      removeAttribute: (k) => rootAttrs.delete(k),
    },
    hidden: false,
    hasFocus: () => true,
    createElement: (t) => makeNode(t),
    createElementNS: (_ns, t) => makeNode(t),
    getElementById: (id) => [...head.children, ...body.children].find((x) => x.id === id) || null,
    querySelector: (sel) => (
      sel === '[data-testid="model-selector-trigger"]' ? trig
        : sel === '[data-testid="model-selector-panel"]' ? panel
          : sel.includes('app-logo-menu-trigger') ? appBtn
            : sel === '[data-testid="sidebar-toggle"][aria-label*="Sidebar"]' ? sbToggleBtn
              : null
    ),
    querySelectorAll: (sel) => {
      if (sel.includes('data-ag-sapphire-brand')) {
        const matchAttr = sel.includes('orig') ? 'data-ag-sapphire-brand-orig' : 'data-ag-sapphire-brand';
        return appBtn.children.filter((c) => c.getAttribute(matchAttr) === '1');
      }
      return body.querySelectorAll(sel);
    },
    addEventListener: () => {},
  };
  const winListeners = [];
  const sandbox = {
    window: null,
    document: doc,
    AbortController,
    setTimeout,
    clearTimeout,
    requestAnimationFrame: (fn) => fn(),
    addEventListener: (ev, fn) => { winListeners.push([ev, fn]); },
    removeEventListener: () => {},
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  vm.runInNewContext(scriptSrc, sandbox);
  assert.equal(trig.getAttribute('data-ag-has-glyph'), '1');
  assert.equal(trig.children[0].getAttribute('data-brand'), 'gemini');
  const gemSvg = trig.children[0].children[0];
  assert.equal(gemSvg.tagName, 'SVG');
  const gemDefs = gemSvg.children[0];
  const gemClipG = gemSvg.children[1];
  assert.equal(gemDefs.tagName, 'DEFS', 'Gemini/Orchestrator glyph must define crisp pure-SVG clipPath and radialGradients');
  assert.equal(gemDefs.children.filter((c) => c.tagName === 'RADIALGRADIENT').length, 4, 'Gemini/Orchestrator glyph must use 4 smooth radial gradients');
  assert.ok(String(gemClipG.getAttribute('clip-path') || '').startsWith('url(#ag-sp-gem-'), 'Gemini/Orchestrator group must clip via SVG url(#clipPath)');
  assert.equal(gemClipG.children.length, 5, 'Gemini/Orchestrator clip group must layer base + 4 color radial gradients');
  assert.ok(doc.getElementById('ag-sapphire-tet-decor'), 'Global Tet decor overlay must mount on document.body');
  assert.equal(nativeGemRow.getAttribute('data-ag-has-glyph'), null, 'Rows with native 192px img must keep crisp official Gemini icon and never get replaced');
  assert.equal(claudeLead.getAttribute('data-ag-has-glyph'), '1');
  assert.equal(claudeRow.getAttribute('data-ag-has-glyph'), '1');
  assert.equal(claudeLead.children[0].getAttribute('data-brand'), 'claude');
  assert.equal(claudeLead.children[0].children[0].children.length, 1, 'Claude glyph must use a single sharp path (zero overlap)');
  assert.equal(claudeLead.children[0].getAttribute('data-panel-row'), '1');
  assert.equal(argonLead.getAttribute('data-ag-has-glyph'), '1', 'Argon row without native img must receive Gemini star glyph');
  assert.equal(argonLead.children[0].getAttribute('data-brand'), 'gemini');
  assert.ok(appBtn.children[0] && appBtn.children[0].getAttribute('data-ag-sapphire-brand') === '1', 'Custom 4-color Google Antigravity A mark must insert before chevron SVG');
  assert.equal(appOrigSvg.getAttribute('data-ag-sapphire-brand-orig'), '1');
  assert.equal(appChevronSvg.getAttribute('data-ag-sapphire-brand-orig'), null, 'Dropdown chevron SVG in Antigravity 2.39+ must remain untouched');
  assert.ok(doc.getElementById('ag-sapphire-noel-snow'), 'Global Noel snowfall canvas must mount on document.body');

  // Verify sidebar collapse -> logo-only -> click Antigravity "A" logo to reopen roundtrip
  const clickHandlers = winListeners.filter(([ev]) => ev === 'click').map(([, fn]) => fn);
  assert.ok(clickHandlers.length >= 2, 'Capture click handler must bind to window alongside mascot click listener');
  sbToggleBtn.setAttribute('aria-expanded', 'false');
  sandbox.__agSapphireTheme.syncAll();
  assert.equal(doc.documentElement.getAttribute('data-ag-sapphire-sb-collapsed'), '1');
  assert.equal(appBtn.getAttribute('aria-label'), 'Open Sidebar');
  let prevented = false;
  const fakeClickEv = {
    target: { closest: (s) => (s.includes('app-logo-menu-trigger') ? appBtn : null) },
    preventDefault: () => { prevented = true; },
    stopPropagation: () => {},
    stopImmediatePropagation: () => {},
  };
  for (const h of clickHandlers) h(fakeClickEv);
  assert.equal(prevented, true, 'Clicking Antigravity A logo while collapsed must prevent new conversation navigation');
  assert.equal(toggleClicks.length, 1, 'Clicking Antigravity A logo while collapsed must click sidebar-toggle to reopen');
  assert.equal(sbToggleBtn.getAttribute('aria-expanded'), 'true');
  assert.equal(doc.documentElement.getAttribute('data-ag-sapphire-sb-collapsed'), null);
  assert.equal(appBtn.getAttribute('aria-label'), 'Application Menu');

  const proxyNode = makeNode('div', '', '', { 'data-testid': 'wcv-browser-proxy' });
  proxyNode.getBoundingClientRect = () => ({ left: 620, top: 86, right: 1388, bottom: 735, width: 768, height: 649 });
  body.appendChild(proxyNode);
  let roDisconn = 0;
  const wpAsset = loadSafeImageAsDataUri('assets/wallpapers/shorekeeper-butterfly.jpg');
  assert.equal(wpAsset.ok, true);
  const cfg240 = { ...cfg, wallpaper: { ...cfg.wallpaper, enabled: true } };
  const script240 = buildClientBundle({ config: cfg240, wallpaperDataUri: wpAsset.dataUri });
  // Extend querySelector in sandbox just before running 2.40 cutout verification
  doc.querySelector = (sel) => (
    sel.includes('wcv-browser-proxy') ? proxyNode
      : sel === '[data-testid="model-selector-trigger"]' ? trig
        : sel === '[data-testid="model-selector-panel"]' ? panel
          : sel.includes('app-logo-menu-trigger') ? appBtn
            : sel === '[data-testid="sidebar-toggle"][aria-label*="Sidebar"]' ? sbToggleBtn
              : null
  );
  doc.documentElement.clientWidth = 1400;
  doc.documentElement.clientHeight = 800;
  sandbox.innerWidth = 1400;
  sandbox.innerHeight = 800;
  sandbox.ResizeObserver = class FakeRO {
    observe() {}
    disconnect() { roDisconn += 1; }
  };
  vm.runInNewContext(script240, sandbox);
  const wpEl = doc.getElementById('ag-sapphire-wallpaper');
  const snowEl = doc.getElementById('ag-sapphire-noel-snow');
  assert.ok(wpEl, 'Wallpaper layer must mount before localized hole check');
  body.setAttribute('data-has-browser-hole', 'true');
  sandbox.__agSapphireTheme.syncAll();
  assert.equal(doc.documentElement.getAttribute('data-ag-sapphire-clip'), '1');
  assert.equal(doc.documentElement.getAttribute('data-ag-sapphire-hole'), null);
  assert.ok(wpEl.style.clipPath.includes('polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,620px 86px,1388px 86px,1388px 735px,620px 735px,620px 86px)'));
  assert.equal(snowEl.style.clipPath, wpEl.style.clipPath);
  body.removeAttribute('data-has-browser-hole');
  sandbox.__agSapphireTheme.syncAll();
  assert.equal(doc.documentElement.getAttribute('data-ag-sapphire-clip'), null);
  assert.equal(wpEl.style.clipPath, '');
  assert.equal(snowEl.style.clipPath, '');
  assert.ok(roDisconn >= 1, 'ResizeObserver must disconnect when browser tab closes');

  sbToggleBtn.setAttribute('aria-expanded', 'false');
  sandbox.__agSapphireTheme.syncAll();
  vm.runInNewContext(buildTeardownScript(), sandbox);
  assert.equal(trig.getAttribute('data-ag-has-glyph'), null);
  assert.equal(claudeLead.getAttribute('data-ag-has-glyph'), null);
  assert.equal(body.querySelectorAll('.ag-sapphire-model-glyph').length, 0);
  assert.equal(appOrigSvg.getAttribute('data-ag-sapphire-brand-orig'), null, 'Original Antigravity A SVG must restore on teardown');
  assert.equal(appBtn.children.filter((c) => c.getAttribute('data-ag-sapphire-brand') === '1').length, 0);
  assert.equal(doc.getElementById('ag-sapphire-noel-snow'), null, 'Global Noel snowfall canvas must be removed on teardown');
  assert.equal(doc.getElementById('ag-sapphire-aurora'), null, 'Dreamy aurora layer must be removed on teardown');
  assert.equal(doc.getElementById('ag-sapphire-tet-decor'), null, 'Global Tet decor overlay must be removed on teardown');
  assert.equal(doc.documentElement.getAttribute('data-ag-sapphire-sb-collapsed'), null, 'Collapsed sidebar attr must clear on teardown');
  assert.equal(doc.documentElement.getAttribute('data-ag-sapphire-clip'), null, 'Browser clip attr must clear on teardown');
  assert.equal(appBtn.getAttribute('aria-label'), 'Application Menu', 'Original Antigravity 2.39+ Application Menu label must restore on teardown');
});

test('install, customize CLI, and uninstall work end-to-end in isolated temp home directory', async () => {
  const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-sapphire-test-'));
  try {
    const installed = installTheme({ homeDir: tmpHome, startDaemon: false });
    assert.equal(installed.ok, true);
    assert.equal(installed.targetFps, 60);

    const parsed = parseCustomizeArgs([
      '--wallpaper', path.join(REPO_ROOT, 'assets', 'wallpapers', 'shorekeeper-butterfly.jpg'),
      '--avatar', path.join(REPO_ROOT, 'assets', 'avatars', 'furina-80.webp'),
      '--fps', '144',
      '--opacity', '0.9',
      '--no-live',
    ]);
    const cust = await applyCustomization(parsed, { homeDir: tmpHome });
    assert.equal(cust.ok, true);
    assert.equal(cust.paletteMode, 'auto');
    assert.equal(cust.targetFps, 144);
    assert.equal(cust.customWallpaper, true);
    assert.equal(cust.customUserAvatar, true);
    assert.equal(cust.customAgentAvatar, true);

    const reset = await applyCustomization({ reset: true, noLive: true }, { homeDir: tmpHome });
    assert.equal(reset.ok, true);
    assert.equal(reset.targetFps, 60);

    const removed = await uninstallTheme({ homeDir: tmpHome, purgeConfig: true, skipLiveTeardown: true });
    assert.equal(removed.ok, true);
    assert.equal(removed.removedPluginDir, true);
    assert.equal(removed.removedConfig, true);

    // Verify --theme CLI preset & reset
    const themed = await applyCustomization(
      parseCustomizeArgs(['--theme', 'thunder-flash', '--no-live']),
      { homeDir: tmpHome }
    );
    assert.equal(themed.ok, true);
    assert.equal(themed.themePreset, 'thunder-flash');
    assert.equal(themed.paletteMode, 'theme');

    const reset2 = await applyCustomization({ reset: true, noLive: true }, { homeDir: tmpHome });
    assert.equal(reset2.themePreset, 'moonlight-lantern');
    assert.equal(reset2.wallpaperMode, 'video');
  } finally {
    fs.rmSync(tmpHome, { recursive: true, force: true });
  }
});

test('lightweight Spring petal FX & standalone fallback yield cleanly to original obsidian-prism pets', () => {
  const mascotMod = loadBrowserModule('src/runtime/mascots.js', '__agSapphireMascots');
  const fills = [];
  const fakeCtx = {
    imageSmoothingEnabled: true,
    fillStyle: '',
    globalAlpha: 1,
    clearRect() {},
    setTransform() {},
    save() {},
    restore() {},
    translate() {},
    rotate() {},
    beginPath() {},
    arc() {},
    ellipse() {},
    fill() {},
    fillRect(_x, _y, _w, _h) { fills.push(String(this.fillStyle).toLowerCase()); },
  };
  let clickCb = null;
  let rafCb = null;
  let snowCanvas = null;
  let hasPrismPets = false;
  const composer = {
    appendChild(el) { composer.child = el; el.parentElement = composer; },
    remove() {},
  };
  const mkCanvasNode = () => ({
    width: 0,
    height: 0,
    className: '',
    style: {},
    isConnected: true,
    setAttribute() {},
    getContext() { return fakeCtx; },
    remove() { this.isConnected = false; },
  });
  const hostNode = {
    className: '',
    parentElement: null,
    isConnected: true,
    style: {},
    setAttribute() {},
    appendChild() {},
    addEventListener(ev, fn) { if (ev === 'click') clickCb = fn; },
    removeEventListener(ev) { if (ev === 'click') clickCb = null; },
    remove() { this.isConnected = false; },
  };
  const fakeDoc = {
    hidden: false,
    body: {
      getAttribute: () => null,
      appendChild(el) { if (el.id === 'ag-sapphire-noel-snow') snowCanvas = el; },
    },
    documentElement: { getAttribute: () => null, clientWidth: 1280, clientHeight: 800 },
    hasFocus: () => true,
    getElementById: () => null,
    querySelector: (sel) => (
      sel.includes('data-ag-cs-crab-anchor') ? (hasPrismPets ? {} : null)
        : sel.includes('surface-composer') ? composer : null
    ),
    createElement: (tag) => (tag === 'canvas' ? mkCanvasNode() : hostNode),
  };
  const fakeWin = {
    innerWidth: 1280,
    innerHeight: 800,
    devicePixelRatio: 2,
    addEventListener() {},
    removeEventListener() {},
    requestAnimationFrame(fn) { rafCb = fn; return 1; },
    cancelAnimationFrame() { rafCb = null; },
  };
  const ctrl = mascotMod.createMascotController(fakeDoc, fakeWin, () => 60);
  ctrl.mount();
  assert.equal(snowCanvas?.width, 1280, 'Spring FX canvas must stay at 1x DPR for low VRAM even on HiDPI screens');
  assert.equal(typeof clickCb, 'function', 'Clicking standalone companions should be interactive');
  clickCb();
  if (typeof rafCb === 'function') rafCb(40);
  assert.equal(fills.includes('#fda4af'), true, 'Crab blush / floating heart color should render');
  assert.equal(fills.includes('#f9a8d4'), true, 'Cat blush / Spring blossom color should render');

  // When obsidian-prism original pets are present, standalone mascot yields cleanly to avoid duplicates
  hasPrismPets = true;
  ctrl.mount();
  assert.equal(clickCb, null, 'Standalone mascot must unmount when obsidian-prism original pets exist');

  ctrl.destroy();
  assert.equal(clickCb, null, 'Click listener must clean up on destroy');
});

test('all 27 curated Spring / Tet themes (4 LIVE) have valid thumbnails, distinct palettes, and blossom ornaments', () => {
  assert.equal(THEME_CATALOG.length, 27, 'Must ship exact 27 Spring / Tet themes (4 Live Video + 23 static)');
  const thumbs = loadThemeThumbnails(REPO_ROOT);
  const manifest = readMediaManifest(REPO_ROOT);
  const seenPalettes = new Set();
  const seenOrnaments = new Set();

  for (const t of THEME_CATALOG) {
    const wp = loadSafeImageAsDataUri(t.asset, REPO_ROOT);
    const inManifest = Boolean(manifest?.wallpapers?.[t.asset]?.id);
    assert.equal(wp.ok || inManifest, true, `Wallpaper must exist locally or in Drive manifest for ${t.id}: ${t.asset}`);
    assert.ok(thumbs[t.id] && thumbs[t.id].startsWith('data:image/jpeg;base64,'), `Thumbnail missing for ${t.id}`);
    assert.ok(t.springFx && t.springFx.petalA && t.springFx.petalB, `Spring FX palette missing for ${t.id}`);
    seenPalettes.add(`${t.palette.bgDeep}|${t.palette.primary}|${t.palette.glow}`);
    seenOrnaments.add(t.ornamentKind);

    const css = buildSapphireCss(normalizeConfig({ theme: { preset: t.id, paletteMode: 'theme' } }), '', t.palette, t);
    assert.equal(css.includes(':has('), false, `${t.id} CSS must not use :has()`);
    assert.equal(/backdrop-filter:\s*blur/i.test(css), false, `${t.id} CSS must not use backdrop-filter blur`);
    assert.equal(/[^\x00-\x7F]/.test(css), false, `${t.id} CSS must remain pure ASCII`);
    assert.ok(css.includes(`--primary:${t.palette.primary}!important`), `${t.id} CSS must apply primary accent`);
  }

  const liveThemes = THEME_CATALOG.filter((t) => t.defaultMode === 'video');
  assert.equal(liveThemes.length, 4, 'Must ship 4 Live Video themes');
  for (const lt of liveThemes) {
    assert.ok(manifest?.videos?.[lt.videoAsset]?.id, `Live video missing from Drive manifest: ${lt.videoAsset}`);
  }
  assert.equal(seenPalettes.size, 27, 'All 27 themes must have unique color palettes');
  assert.equal(seenOrnaments.size, 27, 'All 27 themes must have distinct Spring SVG ornaments');
});

test('loopback HTTP 206 video streaming server validates magic bytes, enforces token, and streams ranges cleanly', async () => {
  const mp4Magic = Buffer.concat([Buffer.from([0x00, 0x00, 0x00, 0x18]), Buffer.from('ftypmp42'), Buffer.alloc(64, 0x41)]);
  const webmMagic = Buffer.from([0x1a, 0x45, 0xdf, 0xa3, 0x9f, 0x42, 0x86, 0x81, 0x01, 0x42, 0xf7, 0x81]);
  assert.equal(detectVideoMime(mp4Magic), 'video/mp4');
  assert.equal(detectVideoMime(webmMagic), 'video/webm');
  assert.equal(detectVideoMime(Buffer.from('not a video file!!')), '');
  assert.deepEqual(parseByteRange('bytes=0-15', 100), { start: 0, end: 15, length: 16 });
  assert.equal(parseByteRange('bytes=200-300', 100).invalid, true);

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-sapphire-vid-'));
  const srv = createMediaServer();
  try {
    const fakeMp4 = path.join(tmpDir, 'loop.mp4');
    const badMp4 = path.join(tmpDir, 'spoof.mp4');
    fs.writeFileSync(fakeMp4, mp4Magic);
    fs.writeFileSync(badMp4, Buffer.from('<!doctype html>not-a-video'));

    assert.equal(validateSafeVideoFile(badMp4).ok, false, 'Spoofed magic bytes must be rejected');
    assert.equal(validateSafeVideoFile(path.join(tmpDir, '.ssh', 'loop.mp4')).ok, false, 'Sensitive path segments must be blocked');

    const started = await srv.setActiveVideo(fakeMp4);
    assert.equal(started.ok, true);
    assert.ok(started.url.startsWith('http://127.0.0.1:'));
    assert.equal(started.mime, 'video/mp4');

    // Unauthorized request without token must return 403
    const noTok = await fetch(started.url.replace(/\?t=[^&]+/, '?t=wrong'));
    assert.equal(noTok.status, 403);

    // Full 200 fetch
    const fullRes = await fetch(started.url);
    assert.equal(fullRes.status, 200);
    assert.equal(fullRes.headers.get('content-type'), 'video/mp4');
    assert.equal(fullRes.headers.get('accept-ranges'), 'bytes');
    assert.equal((await fullRes.arrayBuffer()).byteLength, mp4Magic.length);

    // 206 Partial Content byte range fetch
    const rngRes = await fetch(started.url, { headers: { Range: 'bytes=4-11' } });
    assert.equal(rngRes.status, 206);
    assert.equal(rngRes.headers.get('content-range'), `bytes 4-11/${mp4Magic.length}`);
    const slice = Buffer.from(await rngRes.arrayBuffer());
    assert.equal(slice.toString('ascii'), 'ftypmp42');

    // Out-of-bounds range must return 416
    const oobRes = await fetch(started.url, { headers: { Range: 'bytes=9999-10000' } });
    assert.equal(oobRes.status, 416);

    await srv.clearActiveVideo();
    assert.equal(srv.getStatus().running, false);
  } finally {
    await srv.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('client controller mounts hardware-accelerated <video> wallpaper, pauses on blur, and releases buffers on teardown', () => {
  const cfg = normalizeConfig({
    enabled: true,
    wallpaper: { enabled: true, mode: 'video', pauseOnBlur: true, playbackRate: 0.75 },
  });
  const poster = loadSafeImageAsDataUri('assets/wallpapers/23-moonlight-lantern.jpg');
  assert.equal(poster.ok, true);
  const scriptSrc = buildClientBundle({
    config: cfg,
    wallpaperDataUri: poster.dataUri,
    videoStreamUrl: 'http://127.0.0.1:54321/media?t=abc&r=1',
  });

  let focused = true;
  const winEvents = new Map();
  let videoNode = null;
  let playCalls = 0;
  let pauseCalls = 0;
  let loadCalls = 0;
  const nodesById = new Map();
  const makeEl = (tag) => {
    const attrs = new Map();
    const el = {
      tagName: tag.toUpperCase(),
      nodeType: 1,
      id: '',
      className: '',
      children: [],
      style: { setProperty() {}, removeProperty() {} },
      setAttribute(k, v) { attrs.set(k, String(v)); if (k === 'id') { this.id = String(v); nodesById.set(this.id, this); } },
      getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
      removeAttribute(k) { attrs.delete(k); },
      appendChild(c) { this.children.push(c); c.parentElement = this; if (c.id) nodesById.set(c.id, c); return c; },
      insertBefore(c) { this.children.unshift(c); c.parentElement = this; if (c.id) nodesById.set(c.id, c); return c; },
      querySelector(sel) {
        for (const c of this.children) {
          if (sel === 'img' && c.tagName === 'IMG') return c;
          if (sel === '.ag-sapphire-wp-dim' && c.className === 'ag-sapphire-wp-dim') return c;
        }
        return null;
      },
      querySelectorAll() { return []; },
      addEventListener() {},
      remove() { if (this.id) nodesById.delete(this.id); },
    };
    if (tag.toLowerCase() === 'video') {
      videoNode = el;
      el.play = () => { playCalls += 1; return Promise.resolve(); };
      el.pause = () => { pauseCalls += 1; };
      el.load = () => { loadCalls += 1; };
    }
    return el;
  };
  const doc = {
    hidden: false,
    hasFocus: () => focused,
    documentElement: makeEl('html'),
    head: makeEl('head'),
    body: makeEl('body'),
    createElement: (t) => makeEl(t),
    createElementNS: (_ns, t) => makeEl(t),
    getElementById: (id) => nodesById.get(id) || null,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: () => {},
  };
  const sandbox = {
    window: null,
    document: doc,
    setTimeout,
    clearTimeout,
    addEventListener: (ev, fn) => { winEvents.set(ev, fn); },
    removeEventListener: () => {},
    AbortController,
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  vm.runInNewContext(scriptSrc, sandbox);
  assert.ok(videoNode, '<video> element must mount in live video mode');
  assert.equal(videoNode.getAttribute('src'), 'http://127.0.0.1:54321/media?t=abc&r=1');
  assert.equal(videoNode.getAttribute('poster'), poster.dataUri);
  assert.equal(videoNode.muted, true);
  assert.equal(videoNode.loop, true);
  assert.equal(videoNode.playbackRate, 0.75);
  assert.ok(playCalls >= 1, 'Live video must start playback when focused');

  // Losing focus must pause video and CSS animations immediately for 0% idle GPU usage
  focused = false;
  winEvents.get('blur')?.();
  assert.ok(pauseCalls >= 1, 'Live video must pause when window loses focus');
  assert.equal(doc.documentElement.getAttribute('data-ag-sapphire-paused'), '1', 'CSS animations must pause when window loses focus');
  focused = true;
  winEvents.get('focus')?.();
  assert.equal(doc.documentElement.getAttribute('data-ag-sapphire-paused'), null, 'CSS animations must resume on window focus');

  // Teardown must pause, strip src, and call load() to release decoder buffers
  vm.runInNewContext(buildTeardownScript(), sandbox);
  assert.equal(videoNode.getAttribute('src'), null, 'Teardown must strip video src');
  assert.ok(loadCalls >= 1, 'Teardown must call video.load() to release VRAM');
  assert.equal(doc.getElementById('ag-sapphire-wallpaper'), null);
});

test('privacy guard: zero personal machine paths or personal emails in repo', () => {
  const textFiles = walkFiles(REPO_ROOT).filter((f) => /\.(?:m?js|cjs|json|md|svg|txt)$/.test(f) && !f.endsWith('theme.test.mjs'));
  const forbidden = /(?:C:\\Users\\|C:\/Users\/|\/Users\/[a-z0-9_-]+\/|@[a-z0-9.-]+\.(?:gmail|outlook|yahoo)\.)/i;
  for (const file of textFiles) {
    const content = fs.readFileSync(file, 'utf8');
    const match = content.match(forbidden);
    assert.equal(match, null, `Sensitive token "${match?.[0]}" found in ${path.relative(REPO_ROOT, file)}`);
  }
});
