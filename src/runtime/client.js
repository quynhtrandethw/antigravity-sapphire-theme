(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.__agSapphireClientFactory = api.createSapphireClient;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : null, function (G) {
  'use strict';

  const STYLE_ID = 'ag-sapphire-theme-css';
  const WP_ID = 'ag-sapphire-wallpaper';
  const CARD_ID = 'ag-sapphire-settings-card';
  const ATTRS = ['data-ag-sapphire', 'data-ag-sapphire-wp', 'data-ag-sapphire-hole'];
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

    const paletteMod = boot.paletteMod || win.__agSapphirePalette || G?.__agSapphirePalette;
    const cssMod = boot.cssMod || win.__agSapphireCss || G?.__agSapphireCss;
    const mascotMod = boot.mascotMod || win.__agSapphireMascots || G?.__agSapphireMascots;
    const defaultAvatarUri = String(boot.defaultAvatarUri || '');
    const rpc = createRpcBridge(win);

    let cfg = boot.config || { enabled: true, targetFps: 120, theme: { paletteMode: 'auto' }, wallpaper: { enabled: true }, ui: {}, avatars: {} };
    let wallpaperUri = String(boot.wallpaperDataUri || '');
    let extractedPalette = null;
    let extractedForUri = '';
    let destroyed = false;
    let observer = null;
    let holeObserver = null;
    let ac = null;
    let mutTimer = 0;
    let refreshCardUi = null;

    const mascots = mascotMod?.createMascotController
      ? mascotMod.createMascotController(doc, win, () => cfg.targetFps || 120)
      : null;

    function getActivePalette() {
      if (paletteMod?.resolvePalette) {
        return paletteMod.resolvePalette(cfg, extractedPalette);
      }
      return cssMod?.FALLBACK_PALETTE || null;
    }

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

    function syncHoleState() {
      const body = doc.body;
      const hole = Boolean(
        body?.getAttribute?.('data-has-browser-hole') === 'true' ||
        body?.getAttribute?.('data-has-drawer-browser-hole') === 'true'
      );
      if (hole) doc.documentElement?.setAttribute?.('data-ag-sapphire-hole', '1');
      else doc.documentElement?.removeAttribute?.('data-ag-sapphire-hole');
      return hole;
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
      const cssText = cssMod.buildSapphireCss(cfg, defaultAvatarUri, getActivePalette());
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

    function syncMascots() {
      if (!mascots) return;
      if (cfg.enabled && cfg.ui?.mascots !== false) mascots.mount();
      else mascots.unmount();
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
      cfg = {
        ...cfg,
        ...patch,
        theme: { ...(cfg.theme || {}), ...(patch.theme || {}) },
        wallpaper: { ...(cfg.wallpaper || {}), ...(patch.wallpaper || {}) },
        ui: { ...(cfg.ui || {}), ...(patch.ui || {}) },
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

      // 2. Background Upload & Live Sliders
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
        const activePal = getActivePalette();
        if (activePal) swatch.style.background = `linear-gradient(135deg,${activePal.glow},${activePal.primary})`;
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
      if (cfg.enabled) doc.documentElement?.setAttribute?.('data-ag-sapphire', 'on');
      else doc.documentElement?.removeAttribute?.('data-ag-sapphire');
      syncHoleState();
      syncTitleBar();
      syncWallpaperDom();
      syncStyleDom();
      syncMascots();
      if (typeof refreshCardUi === 'function') refreshCardUi();
    }

    function bindObservers() {
      if (destroyed || ac) return;
      if (typeof AbortController === 'function') {
        ac = new AbortController();
        const sig = { signal: ac.signal };
        win.addEventListener?.('focus', () => { syncTitleBar(); mascots?.syncVisibility?.(); }, sig);
        win.addEventListener?.('blur', () => { mascots?.syncVisibility?.(); }, sig);
        doc.addEventListener?.('visibilitychange', () => {
          if (!doc.hidden) syncTitleBar();
          mascots?.syncVisibility?.();
        }, sig);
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
              if ((rec.attributeName === 'data-open' || rec.attributeName === 'data-state') && rec.target?.getAttribute?.('role') === 'dialog') {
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
      try { ac?.abort?.(); } catch {}
      ac = null;
      try { observer?.disconnect?.(); } catch {}
      observer = null;
      try { holeObserver?.disconnect?.(); } catch {}
      holeObserver = null;
      mascots?.destroy?.();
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
