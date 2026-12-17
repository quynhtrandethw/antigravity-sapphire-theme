(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.__agSapphireClientFactory = api.createSapphireClient;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : null, function (G) {
  'use strict';

  const STYLE_ID = 'ag-sapphire-theme-css';
  const WP_ID = 'ag-sapphire-wallpaper';
  const CARD_ID = 'ag-sapphire-settings-card';
  const GLYPH_CLS = 'ag-sapphire-model-glyph';
  const ATTRS = ['data-ag-sapphire', 'data-ag-sapphire-wp', 'data-ag-sapphire-hole', 'data-ag-sapphire-clip', 'data-ag-sapphire-sb-collapsed'];
  const HOLE_PROXY_SEL = '[data-testid="wcv-browser-proxy"],[data-testid="builtin-browser-placeholder"][data-browser-hole="true"]';
  const SB_COLLAPSED_ATTR = 'data-ag-sapphire-sb-collapsed';
  const SB_TOGGLE_SEL = '[data-testid="sidebar-toggle"][aria-label*="Sidebar"]';
  const APP_BTN_SEL = '[data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"]';
  const TAP_EASING = 'cubic-bezier(.22,1,.36,1)';
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const ANTIGRAVITY_A_PATH =
    'M144.248 149.062C151.748 154.688 162.998 150.938 152.685 140.625C121.748 110.625 128.31 28.125 89.8727 28.125' +
    'C51.4352 28.125 57.9977 110.625 27.0602 140.625C15.8102 151.875 27.9977 154.688 35.4977 149.062' +
    'C64.5602 129.375 62.6852 94.6875 89.8727 94.6875C117.06 94.6875 115.185 129.375 144.248 149.062Z';
  const GEMINI_SHAPE_CLIP = 'shape(from 50% 4%,curve to 96% 50% with 51.5% 28.3%/71.7% 48.5%,curve to 50% 96% with 71.7% 51.5%/51.5% 71.7%,curve to 4% 50% with 48.5% 71.7%/28.3% 51.5%,curve to 50% 4% with 28.3% 48.5%/48.5% 28.3%,close) view-box';
  const BRAND_PATHS = {
    gemini: 'M12 1C12.35 6.8 17.2 11.65 23 12C17.2 12.35 12.35 17.2 12 23C11.65 17.2 6.8 12.35 1 12C6.8 11.65 11.65 6.8 12 1Z',
    claude: 'm4.714 15.956l4.718-2.648l.079-.23l-.08-.128h-.23l-.79-.048l-2.695-.073l-2.337-.097l-2.265-.122l-.57-.121l-.535-.704l.055-.353l.48-.321l.685.06l1.518.104l2.277.157l1.651.098l2.447.255h.389l.054-.158l-.133-.097l-.103-.098l-2.356-1.596l-2.55-1.688l-1.336-.972l-.722-.491L2 6.223l-.158-1.008l.656-.722l.88.06l.224.061l.893.686l1.906 1.476l2.49 1.833l.364.304l.146-.104l.018-.072l-.164-.274l-1.354-2.446l-1.445-2.49l-.644-1.032l-.17-.619a3 3 0 0 1-.103-.729L6.287.133L6.7 0l.995.134l.42.364l.619 1.415L9.735 4.14l1.555 3.03l.455.898l.243.832l.09.255h.159V9.01l.127-1.706l.237-2.095l.23-2.695l.08-.76l.376-.91l.747-.492l.583.28l.48.685l-.067.444l-.286 1.851l-.558 2.903l-.365 1.942h.213l.243-.242l.983-1.306l1.652-2.064l.728-.82l.85-.904l.547-.431h1.032l.759 1.129l-.34 1.166l-1.063 1.347l-.88 1.142l-1.263 1.7l-.79 1.36l.074.11l.188-.02l2.853-.606l1.542-.28l1.84-.315l.832.388l.09.395l-.327.807l-1.967.486l-2.307.462l-3.436.813l-.043.03l.049.061l1.548.146l.662.036h1.62l3.018.225l.79.522l.473.638l-.08.485l-1.213.62l-1.64-.389l-3.825-.91l-1.31-.329h-.183v.11l1.093 1.068l2.003 1.81l2.508 2.33l.127.578l-.321.455l-.34-.049l-2.204-1.657l-.85-.747l-1.925-1.62h-.127v.17l.443.649l2.343 3.521l.122 1.08l-.17.353l-.607.213l-.668-.122l-1.372-1.924l-1.415-2.168l-1.141-1.943l-.14.08l-.674 7.254l-.316.37l-.728.28l-.607-.461l-.322-.747l.322-1.476l.388-1.924l.316-1.53l.285-1.9l.17-.632l-.012-.042l-.14.018l-1.432 1.967l-2.18 2.945l-1.724 1.845l-.413.164l-.716-.37l.066-.662l.401-.589l2.386-3.036l1.439-1.882l.929-1.086l-.006-.158h-.055L4.138 18.56l-1.13.146l-.485-.456l.06-.746l.231-.243l1.907-1.312Z',
    openai: 'M20.562 10.188c.25-.688.313-1.376.25-2.063c-.062-.687-.312-1.375-.625-2c-.562-.937-1.375-1.687-2.312-2.125c-1-.437-2.063-.562-3.125-.312c-.5-.5-1.063-.938-1.688-1.25S11.687 2 11 2a5.17 5.17 0 0 0-3 .938c-.875.624-1.5 1.5-1.813 2.5c-.75.187-1.375.5-2 .875c-.562.437-1 1-1.375 1.562c-.562.938-.75 2-.625 3.063a5.44 5.44 0 0 0 1.25 2.874a4.7 4.7 0 0 0-.25 2.063c.063.688.313 1.375.625 2c.563.938 1.375 1.688 2.313 2.125c1 .438 2.062.563 3.125.313c.5.5 1.062.937 1.687 1.25S12.312 22 13 22a5.17 5.17 0 0 0 3-.937c.875-.625 1.5-1.5 1.812-2.5a4.54 4.54 0 0 0 1.938-.875c.562-.438 1.062-.938 1.375-1.563c.562-.937.75-2 .625-3.062c-.125-1.063-.5-2.063-1.188-2.876m-7.5 10.5c-1 0-1.75-.313-2.437-.875c0 0 .062-.063.125-.063l4-2.312a.5.5 0 0 0 .25-.25a.57.57 0 0 0 .062-.313V11.25l1.688 1v4.625a3.685 3.685 0 0 1-3.688 3.813M5 17.25c-.438-.75-.625-1.625-.438-2.5c0 0 .063.063.125.063l4 2.312a.56.56 0 0 0 .313.063c.125 0 .25 0 .312-.063l4.875-2.812v1.937l-4.062 2.375A3.7 3.7 0 0 1 7.312 19c-1-.25-1.812-.875-2.312-1.75M3.937 8.563a3.8 3.8 0 0 1 1.938-1.626v4.751c0 .124 0 .25.062.312a.5.5 0 0 0 .25.25l4.875 2.813l-1.687 1l-4-2.313a3.7 3.7 0 0 1-1.75-2.25c-.25-.937-.188-2.062.312-2.937M17.75 11.75l-4.875-2.812l1.687-1l4 2.312c.625.375 1.125.875 1.438 1.5s.5 1.313.437 2.063a3.7 3.7 0 0 1-.75 1.937c-.437.563-1 1-1.687 1.25v-4.75c0-.125 0-.25-.063-.312c0 0-.062-.126-.187-.188m1.687-2.5s-.062-.062-.125-.062l-4-2.313c-.125-.062-.187-.062-.312-.062s-.25 0-.313.062L9.812 9.688V7.75l4.063-2.375c.625-.375 1.312-.5 2.062-.5c.688 0 1.375.25 2 .688c.563.437 1.063 1 1.313 1.625s.312 1.375.187 2.062m-10.5 3.5l-1.687-1V7.063c0-.688.187-1.438.562-2C8.187 4.438 8.75 4 9.375 3.688a3.37 3.37 0 0 1 2.062-.313c.688.063 1.375.375 1.938.813c0 0-.063.062-.125.062l-4 2.313a.5.5 0 0 0-.25.25c-.063.125-.063.187-.063.312zm.875-2L12 9.5l2.187 1.25v2.5L12 14.5l-2.188-1.25z',
    zcode: 'M12.082 4.2L10.383 6.503H3.149L4.847 4.2zM20.778 17.497L19.081 19.8H11.872L13.568 17.497zM21.36 4.2L9.866 19.8H2.64L14.134 4.2z',
    deepseek: 'M22 5c0 0-1 1-1 1-1 0-2 1-2 1 0-1-1-1-1-1-1 0-1-1-2-2 0 0-1 1-1 2 0 1 1 2 2 3 0 0-1 0-2 0-1-1-1-2-2-2 0 0-1-2-1-2 1 0-2 0-3 0 0 0-2 0-3 0-1 0-3 1-4 2 0 2-1 4 0 6 0 2 1 3 3 5 1 1 3 2 5 2 2-1 3-1 5-2 0 0 1 0 1 0 1 0 1 0 2 0 0 0-1-1-2-1 1-2 3-3 3-7 0 0 1-1 2-1 1-1 2-2 2-3 0 0 0 0 0-1zM12 17c-2-1-3-2-3-2-1 0 0 2 0 2 0 0-2 0-2 0-1 0-2-1-3-3-1-1-1-2-1-4 0 0 1 0 2 0 1 0 3 1 4 2 1 1 2 2 2 3 1 1 2 2 2 2 1 1-1 1-1 1zM12.5 11.6a.3.3 0 1 1 .6 0 .3.3 0 1 1-.6 0z',
  };
  const MODEL_ROW_RE = /orchestrator|gemini|argon|claude|sonnet|opus|haiku|gpt|openai|\bo[134]\b|deepseek|zcode|glm\d*/i;
  const FPS_CHOICES = [60, 120, 144];
  const PALETTE_CHOICES = [
    ['auto', 'Auto (Sync BG)'],
    ['sapphire', 'Sapphire'],
    ['sakura', 'Sakura'],
    ['amber', 'Amber'],
    ['emerald', 'Emerald'],
    ['violet', 'Violet'],
  ];

  function createRpcBridge(win) {
    const pending = new Map();
    let seq = 1;

    function resolve(id, resp) {
      const entry = pending.get(id);
      if (!entry) return;
      pending.delete(id);
      clearTimeout(entry.timer);
      entry.resolve(resp || { ok: false });
    }

    function call(action, payload, timeoutMs = 8000) {
      const fn = win?.__agSapphireRpc;
      if (typeof fn !== 'function') return Promise.resolve({ ok: false, offline: true });
      const id = seq++;
      return new Promise((res) => {
        const timer = setTimeout(() => {
          if (pending.delete(id)) res({ ok: false, timeout: true });
        }, timeoutMs);
        pending.set(id, { resolve: res, timer });
        try {
          fn(JSON.stringify({ id, action, payload: payload || {} }));
        } catch {
          clearTimeout(timer);
          pending.delete(id);
          res({ ok: false });
        }
      });
    }

    if (win) win.__agSapphireResolve = resolve;
    return { call, resolve };
  }

  function createSapphireClient(boot = {}) {
    const win = boot.window || (typeof window !== 'undefined' ? window : G);
    const doc = boot.document || win?.document || (typeof document !== 'undefined' ? document : null);
    if (!win || !doc) return null;

    const themesMod = boot.themesMod || win.__agSapphireThemes || G?.__agSapphireThemes;
    const paletteMod = boot.paletteMod || win.__agSapphirePalette || G?.__agSapphirePalette;
    const cssMod = boot.cssMod || win.__agSapphireCss || G?.__agSapphireCss;
    const mascotMod = boot.mascotMod || win.__agSapphireMascots || G?.__agSapphireMascots;
    const defaultAvatarUri = String(boot.defaultAvatarUri || '');
    const themeThumbs = boot.themeThumbs && typeof boot.themeThumbs === 'object' ? boot.themeThumbs : {};
    const rpc = createRpcBridge(win);

    let cfg = boot.config || { enabled: true, targetFps: 120, theme: { preset: 'sapphire-winter', paletteMode: 'auto' }, wallpaper: { enabled: true }, pets: { enabled: true, mode: 'dock', claude: true, gemini: true }, ui: {}, avatars: {} };
    let wallpaperUri = String(boot.wallpaperDataUri || '');
    let extractedPalette = null;
    let extractedForUri = '';
    let destroyed = false;
    let observer = null;
    let holeObserver = null;
    let holeResizeObserver = null;
    let holeClipEl = null;
    let holeClipRaf = 0;
    let lastHoleClip = '';
    let lastClipActive = false;
    let ac = null;
    let mutTimer = 0;
    let activityTimer = 0;
    let lastTypeAt = 0;
    let wasStreaming = false;
    let celebrateUntil = 0;
    let demoWorkUntil = 0;
    let lastSentActivity = 'idle';
    let refreshCardUi = null;

    function getActiveTheme() {
      return themesMod?.getThemeById ? themesMod.getThemeById(cfg.theme?.preset) : null;
    }

    function getActivePalette() {
      if (paletteMod?.resolvePalette) {
        return paletteMod.resolvePalette(cfg, extractedPalette, themesMod);
      }
      return cssMod?.FALLBACK_PALETTE || null;
    }

    const mascots = mascotMod?.createMascotController
      ? mascotMod.createMascotController(doc, win, () => {
          const activeTheme = getActiveTheme();
          return {
            targetFps: cfg.targetFps || 120,
            mode: cfg.pets?.mode || 'dock',
            claude: cfg.pets?.claude !== false,
            gemini: cfg.pets?.gemini !== false,
            weather: activeTheme?.weather || 'snow',
            petHat: activeTheme?.petHat || 'santa',
            palette: getActivePalette(),
          };
        })
      : null;

    function syncTitleBar() {
      try {
        const isLight = doc.documentElement?.getAttribute?.('data-ag-cs-theme') === 'light';
        win.electronNative?.setTitleBarOverlay?.(
          !destroyed && cfg.enabled
            ? { color: '#00000000', symbolColor: isLight ? '#0f172a' : '#f8fafc' }
            : { color: '#111114', symbolColor: '#f8fafc' }
        );
      } catch {}
    }

    function readLocalizedHoleClip() {
      const body = doc.body;
      if (!body || body.getAttribute?.('data-has-drawer-browser-hole') === 'true' || body.getAttribute?.('data-has-browser-hole') !== 'true') {
        return null;
      }
      const proxy = doc.querySelector?.(HOLE_PROXY_SEL);
      const r = proxy?.getBoundingClientRect?.();
      if (!r) return proxy ? { proxy, clip: '' } : null;
      const x1 = Math.max(0, Math.floor(Number(r.left) || 0));
      const y1 = Math.max(0, Math.floor(Number(r.top) || 0));
      const x2 = Math.max(x1, Math.ceil(Number(r.right) || x1 + (Number(r.width) || 0)));
      const y2 = Math.max(y1, Math.ceil(Number(r.bottom) || y1 + (Number(r.height) || 0)));
      const w = x2 - x1;
      const h = y2 - y1;
      const vw = Number(win?.innerWidth) || Number(doc.documentElement?.clientWidth) || 0;
      const vh = Number(win?.innerHeight) || Number(doc.documentElement?.clientHeight) || 0;
      if (w < 40 || h < 40 || (vw > 0 && vh > 0 && w >= vw - 12 && h >= vh - 12)) {
        return { proxy, clip: '' };
      }
      return {
        proxy,
        clip: `polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${x1}px ${y1}px,${x2}px ${y1}px,${x2}px ${y2}px,${x1}px ${y2}px,${x1}px ${y1}px)`,
      };
    }

    function applyHoleClip(clipStr) {
      const wp = doc.getElementById?.(WP_ID) || null;
      const snow = doc.getElementById?.('ag-sapphire-noel-snow') || null;
      if (clipStr === lastHoleClip && (!wp || wp.style?.clipPath === clipStr) && (!snow || snow.style?.clipPath === clipStr)) {
        return;
      }
      lastHoleClip = clipStr;
      if (wp?.style) wp.style.clipPath = clipStr;
      if (snow?.style) snow.style.clipPath = clipStr;
    }

    function disconnectHoleResizeObserver() {
      if (holeClipRaf) {
        try { win?.cancelAnimationFrame?.(holeClipRaf); } catch {}
        holeClipRaf = 0;
      }
      try { holeResizeObserver?.disconnect?.(); } catch {}
      holeResizeObserver = null;
      holeClipEl = null;
      applyHoleClip('');
    }

    function scheduleHoleResync() {
      if (destroyed || holeClipRaf || typeof win?.requestAnimationFrame !== 'function') return;
      holeClipRaf = win.requestAnimationFrame(() => {
        holeClipRaf = 0;
        if (!destroyed) syncHoleState();
      });
    }

    function syncHoleState() {
      const body = doc.body;
      const drawerHole = body?.getAttribute?.('data-has-drawer-browser-hole') === 'true';
      const rawHole = drawerHole || body?.getAttribute?.('data-has-browser-hole') === 'true';
      const hit = rawHole && !drawerHole ? readLocalizedHoleClip() : null;
      const clip = hit?.clip || '';
      const fullHole = Boolean(rawHole && !clip);
      const de = doc.documentElement;
      if (clip) {
        de?.removeAttribute?.('data-ag-sapphire-hole');
        de?.setAttribute?.('data-ag-sapphire-clip', '1');
        applyHoleClip(clip);
        const RO = win?.ResizeObserver || (typeof ResizeObserver === 'function' ? ResizeObserver : null);
        if (RO && (!holeResizeObserver || holeClipEl !== hit.proxy)) {
          try { holeResizeObserver?.disconnect?.(); } catch {}
          holeClipEl = hit.proxy;
          holeResizeObserver = new RO(scheduleHoleResync);
          const sh = doc.querySelector?.('.agy-shell') || body;
          try {
            holeResizeObserver.observe(hit.proxy);
            if (sh && sh !== hit.proxy) holeResizeObserver.observe(sh);
          } catch {}
        }
        if (!lastClipActive) {
          lastClipActive = true;
          mascots?.syncVisibility?.();
        }
        return false;
      }
      disconnectHoleResizeObserver();
      de?.removeAttribute?.('data-ag-sapphire-clip');
      if (fullHole) de?.setAttribute?.('data-ag-sapphire-hole', '1');
      else de?.removeAttribute?.('data-ag-sapphire-hole');
      if (rawHole && !drawerHole && (hit?.proxy || doc.querySelector?.('[data-testid="builtin-browser-pane"]'))) {
        scheduleHoleResync();
      }
      if (lastClipActive) {
        lastClipActive = false;
        mascots?.syncVisibility?.();
      }
      return fullHole;
    }

    function extractFromImgIfNeeded(imgEl, uri) {
      if (destroyed || !imgEl || !uri || uri === extractedForUri || !paletteMod?.extractPaletteFromImage) return;
      extractedForUri = uri;
      extractedPalette = paletteMod.extractPaletteFromImage(imgEl, doc);
      syncStyleDom();
      if (typeof refreshCardUi === 'function') refreshCardUi();
    }

    function syncWallpaperDom() {
      const wantWp = Boolean(cfg.enabled && cfg.wallpaper?.enabled !== false && wallpaperUri);
      let layer = doc.getElementById?.(WP_ID) || null;
      if (!wantWp) {
        if (layer) layer.remove?.();
        doc.documentElement?.removeAttribute?.('data-ag-sapphire-wp');
        return;
      }
      doc.documentElement?.setAttribute?.('data-ag-sapphire-wp', 'on');
      if (!layer && doc.body) {
        layer = doc.createElement('div');
        layer.id = WP_ID;
        layer.setAttribute('data-ag-owned', '1');
        layer.setAttribute('aria-hidden', 'true');
        const img = doc.createElement('img');
        img.setAttribute('alt', '');
        img.setAttribute('decoding', 'async');
        img.setAttribute('draggable', 'false');
        const dim = doc.createElement('div');
        dim.className = 'ag-sapphire-wp-dim';
        layer.appendChild(img);
        layer.appendChild(dim);
        doc.body.insertBefore(layer, doc.body.firstChild || null);
      }
      const imgEl = layer?.querySelector?.('img');
      if (imgEl && imgEl.getAttribute('src') !== wallpaperUri) {
        const targetUri = wallpaperUri;
        imgEl.onload = () => extractFromImgIfNeeded(imgEl, targetUri);
        imgEl.setAttribute('src', targetUri);
        if (imgEl.complete && imgEl.naturalWidth > 0) {
          extractFromImgIfNeeded(imgEl, targetUri);
        }
      }
    }

    function syncStyleDom() {
      const head = doc.head || doc.documentElement;
      if (!head || !cssMod?.buildSapphireCss) return;
      const cssText = cssMod.buildSapphireCss(cfg, defaultAvatarUri, getActivePalette(), getActiveTheme());
      let styleEl = doc.getElementById?.(STYLE_ID) || null;
      if (!cssText) {
        styleEl?.remove?.();
        return;
      }
      if (!styleEl) {
        styleEl = doc.createElement('style');
        styleEl.id = STYLE_ID;
        styleEl.setAttribute('data-ag-owned', '1');
        styleEl.setAttribute('data-ag-no-i18n', '');
        head.appendChild(styleEl);
      }
      if (styleEl.textContent !== cssText) styleEl.textContent = cssText;
    }

    function detectModelBrand(label) {
      const s = String(label || '').toLowerCase();
      if (/orchestrator/.test(s)) return 'antigravity';
      if (/claude|sonnet|opus|haiku/.test(s)) return 'claude';
      if (/deepseek/.test(s)) return 'deepseek';
      if (/zcode|glm\d*/.test(s)) return 'zcode';
      if (/gpt|openai|\bo[134]\b/.test(s)) return 'openai';
      return 'gemini';
    }

    function readCleanLabel(el) {
      if (!el) return '';
      const txt = String(el.textContent || '').replace(/\s+/g, ' ').trim();
      if (txt) return txt;
      return String(el.getAttribute?.('data-model-label') || el.getAttribute?.('aria-label') || '').trim();
    }

    function createSvgEl(tag, attrs = {}) {
      const el = doc.createElementNS ? doc.createElementNS(SVG_NS, tag) : doc.createElement(tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute?.(k, String(v));
      return el;
    }

    function buildBrandSvg(brand, size = 16) {
      const svg = createSvgEl('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' });
      if (brand === 'gemini' || brand === 'antigravity') {
        const clipG = createSvgEl('g', { style: `clip-path:path('${BRAND_PATHS.gemini}');clip-path:${GEMINI_SHAPE_CLIP}` });
        clipG.appendChild(createSvgEl('rect', { width: '24', height: '24', fill: '#4285F4' }));
        const blurG = createSvgEl('g', { style: 'filter:blur(2.4px)' });
        const lobes = [
          ['11', '4', '7.5', '#EA4335'],
          ['4', '12', '7.2', '#FBBC04'],
          ['11', '20', '7.5', '#34A853'],
          ['19', '12', '8.5', '#4285F4'],
        ];
        for (const [cx, cy, r, fill] of lobes) {
          blurG.appendChild(createSvgEl('circle', { cx, cy, r, fill }));
        }
        clipG.appendChild(blurG);
        svg.appendChild(clipG);
        return svg;
      }
      if (brand === 'claude') {
        svg.appendChild(createSvgEl('path', { d: BRAND_PATHS.claude, fill: '#FF7F54', 'fill-rule': 'evenodd' }));
        return svg;
      }
      if (brand === 'openai') {
        svg.appendChild(createSvgEl('path', { d: BRAND_PATHS.openai, fill: '#10B981', 'fill-rule': 'evenodd' }));
        return svg;
      }
      if (brand === 'deepseek') {
        svg.appendChild(createSvgEl('path', { d: BRAND_PATHS.deepseek, fill: '#38BDF8', 'fill-rule': 'evenodd' }));
        return svg;
      }
      if (brand === 'zcode') {
        svg.appendChild(createSvgEl('path', { d: BRAND_PATHS.zcode, fill: '#818CF8', 'fill-rule': 'evenodd' }));
        svg.appendChild(createSvgEl('path', { d: 'M12.082 4.2L10.383 6.503H3.149L4.847 4.2z', fill: '#38BDF8' }));
        return svg;
      }
      svg.appendChild(createSvgEl('path', { d: BRAND_PATHS.gemini, fill: '#38BDF8' }));
      return svg;
    }

    function applyModelGlyph(host, brand, isPanelRow) {
      if (!host) return;
      if (host.getAttribute?.('data-ag-has-glyph') !== '1') host.setAttribute?.('data-ag-has-glyph', '1');
      let g = null;
      for (const ch of host.children || []) {
        if (String(ch.className || '').includes(GLYPH_CLS)) { g = ch; break; }
      }
      if (!g) {
        g = doc.createElement('span');
        g.className = GLYPH_CLS;
        g.setAttribute?.('data-icon', '1');
        g.setAttribute?.('aria-hidden', 'true');
        g.setAttribute?.('data-ag-owned', '1');
        g.setAttribute?.('data-ag-no-i18n', '');
        if (isPanelRow) g.setAttribute?.('data-panel-row', '1');
      }
      if (host.firstChild !== g && host.insertBefore) host.insertBefore(g, host.firstChild || null);
      if (g.getAttribute?.('data-brand') !== brand) {
        g.setAttribute?.('data-brand', brand);
        while (g.firstChild) g.removeChild ? g.removeChild(g.firstChild) : (g.children.length = 0);
        g.appendChild?.(buildBrandSvg(brand, isPanelRow ? 15 : 16));
      }
    }

    function clearBrandMark() {
      for (const s of doc.querySelectorAll?.('svg[data-ag-sapphire-brand="1"]') || []) s.remove?.();
      for (const s of doc.querySelectorAll?.('svg[data-ag-sapphire-brand-orig="1"]') || []) {
        s.removeAttribute?.('data-ag-sapphire-brand-orig');
        s.style?.removeProperty?.('display');
      }
    }

    function syncBrandMark() {
      if (destroyed || !cfg.enabled) {
        clearBrandMark();
        return;
      }
      const btn = doc.querySelector?.(APP_BTN_SEL);
      if (!btn) return;
      if (btn.querySelector?.('svg[data-ag-brand-custom="1"]')) {
        for (const dup of btn.querySelectorAll?.('svg[data-ag-sapphire-brand="1"]') || []) dup.remove?.();
        return;
      }
      if (btn.querySelector?.('svg[data-ag-sapphire-brand="1"]')) return;
      const origSvg = btn.querySelector?.('svg');
      if (origSvg) {
        if (origSvg.getAttribute?.('data-ag-sapphire-brand') === '1') return;
        origSvg.setAttribute?.('data-ag-sapphire-brand-orig', '1');
        origSvg.style?.setProperty?.('display', 'none', 'important');
      }
      const svg = createSvgEl('svg', {
        viewBox: '0 0 180 180',
        fill: 'none',
        width: 22,
        height: 22,
        'aria-hidden': 'true',
        'data-ag-owned': '1',
        'data-ag-sapphire-brand': '1',
      });
      if (svg.style) svg.style.cssText = 'filter:drop-shadow(0 0 6px rgba(66,133,244,0.42));display:block;flex-shrink:0';
      const defs = createSvgEl('defs');
      const clip = createSvgEl('clipPath', { id: 'ag-sapphire-a-clip' });
      clip.appendChild(createSvgEl('path', { d: ANTIGRAVITY_A_PATH }));
      defs.appendChild(clip);
      const specs = [
        ['linearGradient', { id: 'ag-sapphire-a-lg', x1: '14%', y1: '88%', x2: '86%', y2: '12%' }, [['0%', '#FBBC04'], ['36%', '#EA4335'], ['68%', '#4285F4'], ['100%', '#38BDF8']]],
        ['radialGradient', { id: 'ag-sapphire-a-rg', cx: '84%', cy: '86%', r: '56%' }, [['0%', '#34A853', '.98'], ['60%', '#34A853', '.42'], ['100%', '#34A853', '0']]],
        ['linearGradient', { id: 'ag-sapphire-a-sh', x1: '50%', y1: '0%', x2: '50%', y2: '100%' }, [['0%', '#FFFFFF', '.26'], ['48%', '#FFFFFF', '0']]],
      ];
      for (const [tag, attrs, stops] of specs) {
        const gEl = createSvgEl(tag, attrs);
        for (const [offset, color, op] of stops) {
          gEl.appendChild(createSvgEl('stop', op ? { offset, 'stop-color': color, 'stop-opacity': op } : { offset, 'stop-color': color }));
        }
        defs.appendChild(gEl);
      }
      svg.appendChild(defs);
      const grp = createSvgEl('g', { 'clip-path': 'url(#ag-sapphire-a-clip)' });
      for (const fill of ['url(#ag-sapphire-a-lg)', 'url(#ag-sapphire-a-rg)', 'url(#ag-sapphire-a-sh)']) {
        grp.appendChild(createSvgEl('rect', { width: 180, height: 180, fill }));
      }
      svg.appendChild(grp);
      if (origSvg && btn.insertBefore) btn.insertBefore(svg, origSvg);
      else btn.appendChild?.(svg);
    }

    function hasNativeIconImg(host) {
      if (host?.querySelector?.('.ag-cs-model-glyph')) return true;
      const im = host?.querySelector?.('img[data-testid="model-selector-icon"][src], img[data-icon][src]');
      return Boolean(im && /^(?:https?:|data:|file:|blob:|\/)/i.test(String(im.getAttribute?.('src') || '')));
    }

    function clearGlyphsFrom(rootEl) {
      if (!rootEl) return;
      rootEl.removeAttribute?.('data-ag-has-glyph');
      for (const n of rootEl.querySelectorAll?.(`.${GLYPH_CLS}`) || []) n.remove?.();
      for (const n of rootEl.querySelectorAll?.('[data-ag-has-glyph]') || []) n.removeAttribute?.('data-ag-has-glyph');
    }

    function clearModelIcons() {
      for (const node of doc.querySelectorAll?.(`.${GLYPH_CLS}`) || []) node.remove?.();
      for (const host of doc.querySelectorAll?.('[data-ag-has-glyph]') || []) host.removeAttribute?.('data-ag-has-glyph');
    }

    function syncModelIcons() {
      if (destroyed || !cfg.enabled) {
        clearModelIcons();
        return;
      }
      const trig = doc.querySelector?.('[data-testid="model-selector-trigger"]');
      if (trig) {
        if (hasNativeIconImg(trig)) clearGlyphsFrom(trig);
        else applyModelGlyph(trig, detectModelBrand(readCleanLabel(trig)), false);
      }
      const panel = doc.querySelector?.('[data-testid="model-selector-panel"]');
      if (!panel) return;
      for (const row of panel.querySelectorAll?.('[role="menuitem"], [role="option"], button') || []) {
        const lbl = readCleanLabel(row);
        if (!MODEL_ROW_RE.test(lbl)) continue;
        if (hasNativeIconImg(row)) {
          clearGlyphsFrom(row);
          continue;
        }
        let lead = null;
        for (const ch of row.children || []) {
          if (!String(ch.className || '').includes(GLYPH_CLS) && /\bflex\b|\bitems-center\b/.test(String(ch.className || ''))) {
            lead = ch;
            break;
          }
        }
        applyModelGlyph(lead || row, detectModelBrand(lbl), true);
        if (lead && row.getAttribute?.('data-ag-has-glyph') !== '1') row.setAttribute?.('data-ag-has-glyph', '1');
      }
    }

    function syncMascots() {
      if (!mascots) return;
      const activeTheme = getActiveTheme();
      const petsEnabled = cfg.pets?.enabled !== false && cfg.ui?.mascots !== false;
      if (cfg.enabled && petsEnabled) {
        mascots.setConfig?.({
          targetFps: cfg.targetFps || 120,
          mode: cfg.pets?.mode || 'dock',
          claude: cfg.pets?.claude !== false,
          gemini: cfg.pets?.gemini !== false,
          weather: activeTheme?.weather || 'snow',
          petHat: activeTheme?.petHat || 'santa',
          palette: getActivePalette(),
        });
        mascots.mount();
      } else {
        mascots.unmount();
      }
    }

    function pollLiveActivity() {
      if (destroyed || !cfg.enabled || doc.hidden) return;
      const now = Date.now();
      let streaming = false;
      try {
        streaming = Boolean(
          doc.querySelector?.('[data-streaming="true"],[data-testid*="stop" i],[aria-label*="Stop generating" i]')
        );
      } catch {}
      if (wasStreaming && !streaming) celebrateUntil = now + 3000;
      wasStreaming = streaming;

      const typingRecent = now - lastTypeAt < 2400;
      const nextAct =
        now < demoWorkUntil || streaming || typingRecent
          ? 'working'
          : now < celebrateUntil
            ? 'celebrate'
            : 'idle';

      mascots?.setActivity?.(nextAct);
      if (cfg.pets?.mode === 'desktop' && nextAct !== lastSentActivity) {
        lastSentActivity = nextAct;
        void rpc.call('pet-activity', { activity: nextAct }, 3000);
      }
    }

    function disablePrismLegacyGlass() {
      try {
        if (!cfg.enabled) return;
        const legacy = win.__agPrismGlassTheme || G?.__agPrismGlassTheme;
        if (legacy?.getState?.()?.enabled && typeof legacy.setConfig === 'function') {
          legacy.setConfig({ enabled: false });
        }
      } catch {}
    }

    function compressAvatarFile(file, onDone) {
      if (!file || typeof FileReader === 'undefined') return;
      const reader = new FileReader();
      reader.onload = () => {
        const Img = win.Image || (typeof Image !== 'undefined' ? Image : null);
        if (!Img) return onDone('');
        const img = new Img();
        img.onload = () => {
          try {
            const sz = 128;
            const cv = doc.createElement('canvas');
            cv.width = sz;
            cv.height = sz;
            const c2 = cv.getContext?.('2d');
            if (!c2) return onDone('');
            const nw = img.naturalWidth || sz;
            const nh = img.naturalHeight || sz;
            const side = Math.min(nw, nh);
            c2.drawImage(img, (nw - side) >> 1, (nh - side) >> 1, side, side, 0, 0, sz, sz);
            const webp = cv.toDataURL('image/webp', 0.85);
            onDone(webp.startsWith('data:image/webp') ? webp : cv.toDataURL('image/png'));
          } catch {
            onDone('');
          }
        };
        img.onerror = () => onDone('');
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    }

    function readWallpaperFile(file, onDone) {
      if (!file || typeof FileReader === 'undefined') return;
      if (file.size > 8 * 1024 * 1024) return onDone('', 'File exceeds 8 MB limit');
      const reader = new FileReader();
      reader.onload = () => onDone(String(reader.result || ''), '');
      reader.onerror = () => onDone('', 'Failed to read file');
      reader.readAsDataURL(file);
    }

    function pushPatch(patch) {
      const nextUi = { ...(cfg.ui || {}), ...(patch.ui || {}) };
      const nextPets = { ...(cfg.pets || { enabled: true, mode: 'dock', claude: true, gemini: true }), ...(patch.pets || {}) };
      if (patch?.pets?.enabled !== undefined && patch?.ui?.mascots === undefined) nextUi.mascots = patch.pets.enabled !== false;
      else if (patch?.ui?.mascots !== undefined && patch?.pets?.enabled === undefined) nextPets.enabled = patch.ui.mascots !== false;
      cfg = {
        ...cfg,
        ...patch,
        theme: { ...(cfg.theme || {}), ...(patch.theme || {}) },
        wallpaper: { ...(cfg.wallpaper || {}), ...(patch.wallpaper || {}) },
        ui: nextUi,
        pets: nextPets,
        avatars: { ...(cfg.avatars || {}), ...(patch.avatars || {}) },
      };
      syncAll();
      void rpc.call('save-config', patch);
    }

    function mountSettingsCard() {
      if (destroyed || !doc.querySelector) return;
      const dlg = doc.querySelector('[role="dialog"]');
      if (!dlg || doc.getElementById?.(CARD_ID)) return;
      const appearanceH2 = Array.from(dlg.querySelectorAll?.('h2, h3') || []).find((h) =>
        /^appearance$/i.test((h.textContent || '').trim())
      );
      const hostTarget =
        dlg.querySelector('[data-ag-cs-group="appearance"] .ag-cs-settings-card') ||
        appearanceH2?.closest?.('div.p-6') ||
        appearanceH2?.parentElement?.parentElement ||
        Array.from(dlg.querySelectorAll('section, div')).find(
          (el) => el.querySelector?.('h2, h3') && /appearance/i.test(el.querySelector('h2, h3')?.textContent || '')
        );
      if (!hostTarget) return;

      const mk = (tag, cls, text) => {
        const el = doc.createElement(tag);
        if (cls) el.className = cls;
        if (text !== undefined) el.textContent = String(text);
        return el;
      };

      const card = mk('div');
      card.id = CARD_ID;
      card.setAttribute('data-ag-owned', '1');
      card.setAttribute('translate', 'no');

      // 1. Header & Master Toggle
      const header = mk('div', 'ag-sp-row');
      const titleBox = mk('div', 'ag-sp-group');
      titleBox.appendChild(mk('span', 'ag-sp-title', 'Sapphire Theme Studio'));
      const swatch = mk('span', 'ag-sp-swatch');
      titleBox.appendChild(swatch);
      header.appendChild(titleBox);
      const masterBtn = mk('button', 'ag-sp-btn', '');
      masterBtn.type = 'button';
      masterBtn.addEventListener('click', () => pushPatch({ enabled: !cfg.enabled }));
      header.appendChild(masterBtn);
      card.appendChild(header);

      // 1b. 12 Handcrafted Glastic Theme Gallery
      const themeHdr = mk('div', 'ag-sp-row');
      themeHdr.appendChild(mk('span', 'ag-sp-section-lbl', '12 Glastic Themes (Click to Switch)'));
      const activeThemeBadge = mk('span', 'ag-sp-badge', getActiveTheme()?.name || 'Sapphire Winter');
      themeHdr.appendChild(activeThemeBadge);
      card.appendChild(themeHdr);

      const themeGrid = mk('div', 'ag-sp-theme-grid');
      const catalog = Array.isArray(themesMod?.THEME_CATALOG) ? themesMod.THEME_CATALOG : [];
      const themeCards = catalog.map((t) => {
        const tc = mk('button', 'ag-sp-theme-card');
        tc.type = 'button';
        tc.title = `${t.name} - ${t.tagline}`;
        const thumbUri = themeThumbs[t.id];
        if (thumbUri) tc.style.backgroundImage = `url("${thumbUri}")`;
        else tc.style.background = `linear-gradient(135deg,${t.palette.bgElevated},${t.palette.primary})`;
        const meta = mk('div', 'ag-sp-theme-meta');
        meta.appendChild(mk('span', 'ag-sp-theme-name', t.name));
        const dots = mk('div', 'ag-sp-theme-dots');
        for (const hex of [t.palette.primary, t.palette.glow, t.palette.secondary]) {
          const d = mk('span', 'ag-sp-theme-dot');
          d.style.background = hex;
          dots.appendChild(d);
        }
        meta.appendChild(dots);
        tc.appendChild(meta);
        tc.addEventListener('click', async () => {
          statusText.textContent = `Applying ${t.name}...`;
          const res = await rpc.call('select-theme', { themeId: t.id }, 10000);
          if (res?.ok && res.config) {
            extractedForUri = '';
            applyState(res.config, res.wallpaperDataUri || wallpaperUri);
            statusText.textContent = `Theme: ${t.name}`;
          } else {
            pushPatch({
              enabled: true,
              theme: { preset: t.id, paletteMode: 'theme' },
              wallpaper: { asset: t.asset, customPath: '', opacity: t.defaultOpacity, dimOverlay: t.defaultDim },
            });
            statusText.textContent = `Theme: ${t.name}`;
          }
        });
        themeGrid.appendChild(tc);
        return [t.id, tc];
      });
      if (themeCards.length) card.appendChild(themeGrid);

      // 2. Companions & 3 Movement Modes (Dock / In-App / Free Desktop)
      const petHdr = mk('div', 'ag-sp-row');
      petHdr.appendChild(mk('span', 'ag-sp-section-lbl', 'Claude & Gemini 4-Color Companions'));
      const petModeHint = mk('span', 'ag-sp-sub', 'Stays roaming outside app until Antigravity exits');
      petHdr.appendChild(petModeHint);
      card.appendChild(petHdr);

      const petRow = mk('div', 'ag-sp-row');
      const petGrp = mk('div', 'ag-sp-group');
      const petModeButtons = [
        ['dock', 'Chat Bar'],
        ['app', 'In-App Roam'],
        ['desktop', 'Desktop Roam'],
      ].map(([m, lbl]) => {
        const b = mk('button', 'ag-sp-btn', lbl);
        b.type = 'button';
        b.addEventListener('click', () => pushPatch({ pets: { enabled: true, mode: m } }));
        petGrp.appendChild(b);
        return [m, b];
      });
      const claudeBtn = mk('button', 'ag-sp-btn', 'Claude');
      claudeBtn.type = 'button';
      claudeBtn.addEventListener('click', () => pushPatch({ pets: { claude: !(cfg.pets?.claude !== false) } }));
      const geminiBtn = mk('button', 'ag-sp-btn', 'Gemini 4C');
      geminiBtn.type = 'button';
      geminiBtn.addEventListener('click', () => pushPatch({ pets: { gemini: !(cfg.pets?.gemini !== false) } }));
      const workDemoBtn = mk('button', 'ag-sp-btn', 'Test Typing');
      workDemoBtn.type = 'button';
      workDemoBtn.addEventListener('click', () => {
        demoWorkUntil = Date.now() + 6500;
        pollLiveActivity();
      });
      petGrp.append(claudeBtn, geminiBtn, workDemoBtn);
      petRow.appendChild(petGrp);
      card.appendChild(petRow);

      // 2b. Background Upload & Live Sliders
      const wpRow = mk('div', 'ag-sp-row');
      const wpGrp = mk('div', 'ag-sp-group');
      const wpLbl = mk('label', 'ag-sp-btn', 'Change Background');
      const wpInp = mk('input');
      wpInp.type = 'file';
      wpInp.accept = 'image/jpeg,image/png,image/webp,image/gif,image/avif';
      wpInp.style.display = 'none';
      const statusText = mk('span', 'ag-sp-sub', '');
      wpInp.addEventListener('change', (ev) => {
        const f = ev?.target?.files?.[0];
        if (!f) return;
        readWallpaperFile(f, async (uri, err) => {
          if (err || !uri) { statusText.textContent = err || 'Invalid image'; return; }
          wallpaperUri = uri;
          extractedForUri = '';
          cfg = { ...cfg, wallpaper: { ...(cfg.wallpaper || {}), enabled: true }, theme: { ...(cfg.theme || {}), paletteMode: 'auto' } };
          syncAll();
          statusText.textContent = 'Synced UI palette';
          const res = await rpc.call('upload-wallpaper', { dataUri: uri }, 12000);
          if (res?.ok && res.config) applyState(res.config, res.wallpaperDataUri || uri);
        });
      });
      wpLbl.appendChild(wpInp);
      const wpResetBtn = mk('button', 'ag-sp-btn', 'Default BG');
      wpResetBtn.type = 'button';
      wpResetBtn.addEventListener('click', async () => {
        const res = await rpc.call('reset-wallpaper', {});
        if (res?.ok && res.config) {
          extractedForUri = '';
          applyState(res.config, res.wallpaperDataUri || '');
          statusText.textContent = 'Default background restored';
        }
      });
      const fitBtn = mk('button', 'ag-sp-btn', '');
      fitBtn.type = 'button';
      fitBtn.addEventListener('click', () => {
        pushPatch({ wallpaper: { fit: cfg.wallpaper?.fit === 'contain' ? 'cover' : 'contain' } });
      });
      wpGrp.append(wpLbl, wpResetBtn, fitBtn);
      wpRow.append(wpGrp, statusText);
      card.appendChild(wpRow);

      const sliderRow = mk('div', 'ag-sp-row');
      const mkSlider = (lblText, min, max, step, getVal, onVal) => {
        const wrap = mk('div', 'ag-sp-group');
        const valSpan = mk('span', 'ag-sp-sub', '');
        const inp = mk('input', 'ag-sp-range');
        inp.type = 'range';
        inp.min = String(min);
        inp.max = String(max);
        inp.step = String(step);
        inp.addEventListener('input', () => onVal(Number(inp.value)));
        wrap.append(mk('span', 'ag-sp-sub', lblText), inp, valSpan);
        sliderRow.appendChild(wrap);
        return () => {
          const v = getVal();
          inp.value = String(v);
          valSpan.textContent = step < 1 ? `${Math.round(v * 100)}%` : `${v}px`;
        };
      };
      const syncOp = mkSlider('Opacity', 0.1, 0.95, 0.05, () => cfg.wallpaper?.opacity ?? 0.85, (v) => pushPatch({ wallpaper: { opacity: v } }));
      const syncDim = mkSlider('Dim', 0, 0.75, 0.02, () => cfg.wallpaper?.dimOverlay ?? 0.08, (v) => pushPatch({ wallpaper: { dimOverlay: v } }));
      const syncBlur = mkSlider('Blur', 0, 18, 1, () => cfg.wallpaper?.blurPx ?? 0, (v) => pushPatch({ wallpaper: { blurPx: v } }));
      card.appendChild(sliderRow);

      // 3. Adaptive Palette Mode & Custom Accent Picker
      const palRow = mk('div', 'ag-sp-row');
      const palGrp = mk('div', 'ag-sp-group');
      const palButtons = PALETTE_CHOICES.map(([mode, label]) => {
        const b = mk('button', 'ag-sp-btn', label);
        b.type = 'button';
        b.addEventListener('click', () => pushPatch({ theme: { paletteMode: mode } }));
        palGrp.appendChild(b);
        return [mode, b];
      });
      const colorInp = mk('input', 'ag-sp-color');
      colorInp.type = 'color';
      colorInp.title = 'Custom Accent Color';
      colorInp.addEventListener('input', () => pushPatch({ theme: { paletteMode: 'custom', customAccent: colorInp.value } }));
      palGrp.appendChild(colorInp);
      palRow.appendChild(palGrp);
      card.appendChild(palRow);

      // 4. Avatars (Sync Both + Individual + Size/Shape + Reset)
      const avRow = mk('div', 'ag-sp-row');
      const avGrp = mk('div', 'ag-sp-group');
      const uPrev = mk('span', 'ag-sp-av-prev');
      const aPrev = mk('span', 'ag-sp-av-prev');
      const mkAvPick = (label, mode) => {
        const lbl = mk('label', 'ag-sp-btn', label);
        const inp = mk('input');
        inp.type = 'file';
        inp.accept = 'image/*';
        inp.style.display = 'none';
        inp.addEventListener('change', (ev) => {
          const f = ev?.target?.files?.[0];
          if (!f) return;
          compressAvatarFile(f, (uri) => {
            if (!uri) return;
            if (mode === 'both') pushPatch({ avatars: { userDataUri: uri, agentDataUri: uri, enabled: true } });
            else pushPatch({ avatars: { [mode]: uri, enabled: true } });
          });
        });
        lbl.appendChild(inp);
        return lbl;
      };
      const avSizeInp = mk('input', 'ag-sp-range');
      avSizeInp.type = 'range';
      avSizeInp.min = '24';
      avSizeInp.max = '44';
      avSizeInp.style.width = '68px';
      avSizeInp.addEventListener('input', () => pushPatch({ avatars: { sizePx: Number(avSizeInp.value) } }));
      const shapeBtn = mk('button', 'ag-sp-btn', '');
      shapeBtn.type = 'button';
      shapeBtn.addEventListener('click', () => pushPatch({ avatars: { radiusPct: (cfg.avatars?.radiusPct ?? 50) >= 45 ? 14 : 50 } }));
      const rstAvBtn = mk('button', 'ag-sp-btn', 'Reset Avatars');
      rstAvBtn.type = 'button';
      rstAvBtn.addEventListener('click', () => pushPatch({ avatars: { userDataUri: '', agentDataUri: '', sizePx: 32, radiusPct: 50, enabled: true } }));
      avGrp.append(uPrev, aPrev, mkAvPick('Sync Both Avatars', 'both'), mkAvPick('User', 'userDataUri'), mkAvPick('AI', 'agentDataUri'), avSizeInp, shapeBtn, rstAvBtn);
      avRow.appendChild(avGrp);
      card.appendChild(avRow);

      // 5. Target FPS & UI Modules
      const perfRow = mk('div', 'ag-sp-row');
      const fpsGrp = mk('div', 'ag-sp-group');
      const fpsButtons = FPS_CHOICES.map((fps) => {
        const b = mk('button', 'ag-sp-btn', `${fps} FPS`);
        b.type = 'button';
        b.addEventListener('click', () => pushPatch({ targetFps: fps }));
        fpsGrp.appendChild(b);
        return [fps, b];
      });
      const modGrp = mk('div', 'ag-sp-group');
      const modButtons = [
        ['glassShell', 'Glass UI'],
        ['glassCards', 'AI Cards'],
        ['doubleBubble', 'Bubble Frame'],
        ['mascots', 'Mascots'],
      ].map(([k, lbl]) => {
        const b = mk('button', 'ag-sp-btn', lbl);
        b.type = 'button';
        b.addEventListener('click', () => pushPatch({ ui: { [k]: !(cfg.ui?.[k] !== false) } }));
        modGrp.appendChild(b);
        return [k, b];
      });
      perfRow.append(fpsGrp, modGrp);
      card.appendChild(perfRow);

      refreshCardUi = () => {
        const activeTheme = getActiveTheme();
        const activePal = getActivePalette();
        if (activePal) swatch.style.background = `linear-gradient(135deg,${activePal.glow},${activePal.primary})`;
        activeThemeBadge.textContent = activeTheme?.name || 'Sapphire Winter';
        for (const [tid, tc] of themeCards) tc.setAttribute('data-active', tid === activeTheme?.id ? '1' : '0');
        const pMode = cfg.pets?.mode || 'dock';
        for (const [m, b] of petModeButtons) b.setAttribute('data-active', m === pMode && cfg.pets?.enabled !== false ? '1' : '0');
        claudeBtn.setAttribute('data-active', cfg.pets?.claude !== false ? '1' : '0');
        geminiBtn.setAttribute('data-active', cfg.pets?.gemini !== false ? '1' : '0');
        masterBtn.textContent = cfg.enabled ? 'Enabled' : 'Off';
        masterBtn.setAttribute('data-active', cfg.enabled ? '1' : '0');
        fitBtn.textContent = cfg.wallpaper?.fit === 'contain' ? 'Fit: Contain' : 'Fit: Cover';
        syncOp();
        syncDim();
        syncBlur();
        const curMode = cfg.theme?.paletteMode || 'auto';
        for (const [m, b] of palButtons) b.setAttribute('data-active', m === curMode ? '1' : '0');
        colorInp.value = cfg.theme?.customAccent || activePal?.primary || '#2b7fff';
        const rad = cfg.avatars?.radiusPct ?? 50;
        uPrev.style.borderRadius = aPrev.style.borderRadius = `${rad}%`;
        uPrev.style.backgroundImage = `url("${cfg.avatars?.userDataUri || defaultAvatarUri}")`;
        aPrev.style.backgroundImage = `url("${cfg.avatars?.agentDataUri || defaultAvatarUri}")`;
        avSizeInp.value = String(cfg.avatars?.sizePx ?? 32);
        shapeBtn.textContent = rad >= 45 ? 'Circle' : 'Soft';
        for (const [val, b] of fpsButtons) b.setAttribute('data-active', Number(cfg.targetFps) === val ? '1' : '0');
        for (const [k, b] of modButtons) b.setAttribute('data-active', cfg.ui?.[k] !== false ? '1' : '0');
      };

      refreshCardUi();
      hostTarget.appendChild(card);
    }

    function syncAll() {
      if (destroyed) return;
      if (cfg.enabled) {
        doc.documentElement?.setAttribute?.('data-ag-sapphire', 'on');
        disablePrismLegacyGlass();
      } else {
        doc.documentElement?.removeAttribute?.('data-ag-sapphire');
      }
      syncHoleState();
      syncTitleBar();
      syncWallpaperDom();
      syncStyleDom();
      syncMascots();
      syncBrandMark();
      syncModelIcons();
      syncSidebarCollapseState();
      if (typeof refreshCardUi === 'function') refreshCardUi();
    }

    let sbObserver = null;
    let sbToggleTarget = null;

    function animateTap(el, fromTf, toTf, duration = 180) {
      if (!el || typeof el.animate !== 'function') return;
      if (win?.matchMedia?.('(prefers-reduced-motion:reduce)')?.matches) return;
      try {
        el.animate(
          [{ transform: fromTf }, { transform: toTf, offset: 0.56 }, { transform: 'scale(1)' }],
          { duration, easing: TAP_EASING }
        );
      } catch {}
    }

    function clearSidebarCollapseState() {
      try { doc.documentElement?.removeAttribute?.(SB_COLLAPSED_ATTR); } catch {}
      try {
        const ab = doc.querySelector?.(APP_BTN_SEL);
        if (ab && ab._agSapphireOrigLabel) {
          ab.setAttribute?.('aria-label', ab._agSapphireOrigLabel);
          delete ab._agSapphireOrigLabel;
        }
      } catch {}
      try { sbObserver?.disconnect?.(); } catch {}
      sbObserver = null;
      sbToggleTarget = null;
    }

    function syncSidebarCollapseState() {
      if (destroyed || !cfg.enabled) {
        clearSidebarCollapseState();
        return;
      }
      const rt = doc.documentElement;
      const tg = doc.querySelector?.(SB_TOGGLE_SEL);
      const ab = doc.querySelector?.(APP_BTN_SEL);
      const collapsed = Boolean(tg && tg.getAttribute?.('aria-expanded') === 'false');
      if (rt) {
        if (collapsed) rt.setAttribute?.(SB_COLLAPSED_ATTR, '1');
        else rt.removeAttribute?.(SB_COLLAPSED_ATTR);
      }
      if (ab) {
        if (collapsed) {
          if (!ab._agSapphireOrigLabel) ab._agSapphireOrigLabel = ab.getAttribute?.('aria-label') || 'Application Menu';
          ab.setAttribute?.('aria-label', 'Open Sidebar');
        } else if (ab._agSapphireOrigLabel) {
          ab.setAttribute?.('aria-label', ab._agSapphireOrigLabel);
          delete ab._agSapphireOrigLabel;
        }
      }
      const MO = win.MutationObserver || (typeof MutationObserver === 'function' ? MutationObserver : null);
      if (MO && tg && tg !== sbToggleTarget) {
        try { sbObserver?.disconnect?.(); } catch {}
        sbToggleTarget = tg;
        sbObserver = new MO(() => syncSidebarCollapseState());
        try { sbObserver.observe(tg, { attributes: true, attributeFilter: ['aria-expanded'] }); } catch {}
      }
    }

    function handleWindowClick(ev) {
      if (destroyed || !cfg.enabled) return;
      const t = ev?.target;
      const ab = t?.closest?.(APP_BTN_SEL);
      if (ab) {
        const isCollapsed = doc.documentElement?.getAttribute?.(SB_COLLAPSED_ATTR) === '1';
        if (isCollapsed) {
          ev.preventDefault?.();
          ev.stopPropagation?.();
          ev.stopImmediatePropagation?.();
          animateTap(ab.querySelector?.('svg[data-ag-sapphire-brand="1"]') || ab, 'scale(.78) rotate(-16deg)', 'scale(1.16) rotate(7deg)', 260);
          doc.querySelector?.(SB_TOGGLE_SEL)?.click?.();
          win.requestAnimationFrame?.(() => syncSidebarCollapseState());
          return;
        }
        animateTap(ab.querySelector?.('svg[data-ag-sapphire-brand="1"]') || ab, 'scale(.8) rotate(-14deg)', 'scale(1.14) rotate(6deg)', 250);
        return;
      }
      const tb = t?.closest?.(SB_TOGGLE_SEL);
      if (tb) {
        animateTap(tb, 'scale(.86) rotate(-8deg)', 'scale(1.1) rotate(3deg)', 250);
        win.requestAnimationFrame?.(() => syncSidebarCollapseState());
        return;
      }
      const bt = t?.closest?.('[data-testid="conversation-row-sidebar"], button:not([data-sash-handle])');
      if (bt) {
        const isBtn = bt.tagName === 'BUTTON';
        animateTap(bt, isBtn ? 'scale(.93)' : 'scale(.985)', isBtn ? 'scale(1.03)' : 'scale(1.012)', 180);
      }
    }

    function bindObservers() {
      if (destroyed || ac) return;
      if (typeof AbortController === 'function') {
        ac = new AbortController();
        const sig = { signal: ac.signal };
        win.addEventListener?.('focus', () => { syncTitleBar(); mascots?.syncVisibility?.(); }, sig);
        win.addEventListener?.('blur', () => { mascots?.syncVisibility?.(); }, sig);
        win.addEventListener?.('click', handleWindowClick, { capture: true, signal: ac.signal });
        doc.addEventListener?.('keydown', () => { lastTypeAt = Date.now(); pollLiveActivity(); }, { passive: true, signal: ac.signal });
        doc.addEventListener?.('visibilitychange', () => {
          if (!doc.hidden) syncTitleBar();
          mascots?.syncVisibility?.();
        }, sig);
      } else {
        win.addEventListener?.('click', handleWindowClick, true);
      }
      if (!activityTimer && typeof setInterval === 'function') {
        activityTimer = setInterval(pollLiveActivity, 700);
        activityTimer.unref?.();
      }

      const MO = win.MutationObserver || (typeof MutationObserver === 'function' ? MutationObserver : null);
      if (MO && doc.body) {
        holeObserver = new MO(() => { if (!destroyed) syncHoleState(); });
        try {
          holeObserver.observe(doc.body, {
            attributes: true,
            attributeFilter: ['data-has-browser-hole', 'data-has-drawer-browser-hole'],
          });
        } catch {}

        // Coalesced, owner-filtered observer: zero synchronous DOM queries during AI token streaming
        observer = new MO((records) => {
          if (destroyed || mutTimer) return;
          let shouldCheckUi = false;
          for (let i = 0; i < records.length; i++) {
            const rec = records[i];
            if (rec?.type === 'attributes') {
              const role = rec.target?.getAttribute?.('role');
              if ((rec.attributeName === 'data-open' || rec.attributeName === 'data-state') && (role === 'dialog' || role === 'presentation')) {
                shouldCheckUi = true;
                break;
              }
              continue;
            }
            const nodes = rec?.addedNodes;
            if (!nodes || !nodes.length) continue;
            for (let j = 0; j < nodes.length; j++) {
              const n = nodes[j];
              if (n && n.nodeType === 1 && n.getAttribute?.('data-ag-owned') !== '1') {
                shouldCheckUi = true;
                break;
              }
            }
            if (shouldCheckUi) break;
          }
          if (!shouldCheckUi) return;
          mutTimer = setTimeout(() => {
            mutTimer = 0;
            if (destroyed) return;
            syncMascots();
            syncBrandMark();
            syncModelIcons();
            if (doc.querySelector?.('[role="dialog"]') && !doc.getElementById?.(CARD_ID)) {
              mountSettingsCard();
            }
          }, 90);
        });
        try {
          observer.observe(doc.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['data-open', 'data-state'],
          });
        } catch {}
      }
    }

    function applyState(nextCfg, nextWpUri) {
      if (destroyed) return;
      if (nextCfg && typeof nextCfg === 'object') cfg = nextCfg;
      if (typeof nextWpUri === 'string' && nextWpUri !== wallpaperUri) {
        wallpaperUri = nextWpUri;
        extractedForUri = '';
      }
      syncAll();
    }

    function destroy() {
      if (destroyed) return;
      destroyed = true;
      refreshCardUi = null;
      if (mutTimer) { clearTimeout(mutTimer); mutTimer = 0; }
      if (activityTimer) { clearInterval(activityTimer); activityTimer = 0; }
      try { ac?.abort?.(); } catch {}
      try { win.removeEventListener?.('click', handleWindowClick, true); } catch {}
      ac = null;
      try { observer?.disconnect?.(); } catch {}
      observer = null;
      try { holeObserver?.disconnect?.(); } catch {}
      holeObserver = null;
      disconnectHoleResizeObserver();
      lastClipActive = false;
      mascots?.destroy?.();
      clearBrandMark();
      clearModelIcons();
      clearSidebarCollapseState();
      try { doc.getElementById?.(STYLE_ID)?.remove?.(); } catch {}
      try { doc.getElementById?.(WP_ID)?.remove?.(); } catch {}
      try { doc.getElementById?.(CARD_ID)?.remove?.(); } catch {}
      for (const attr of ATTRS) doc.documentElement?.removeAttribute?.(attr);
      syncTitleBar();
    }

    syncAll();
    bindObservers();
    mountSettingsCard();

    return { applyState, syncAll, destroy, getConfig: () => ({ ...cfg }), getActivePalette };
  }

  return { createSapphireClient, STYLE_ID, WP_ID, CARD_ID };
});
