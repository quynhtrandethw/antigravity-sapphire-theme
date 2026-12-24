(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.__agSapphireMascots = api;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  const HOST_CLS = 'ag-sapphire-mascot-host';
  const SNOW_ID = 'ag-sapphire-noel-snow';
  const W = 96;
  const H = 68;
  const PARTICLE_COUNT = 20;

  // Compact 1x pixel sprites for standalone fallback (yields cleanly when obsidian-prism's original dual-mascot-rig is mounted)
  const CRAB_COLORS = { '1': '#d97757', '2': '#f0a37e', '3': '#18181b', '4': '#a3482c', '6': '#fda4af' };
  const CAT_COLORS = { '1': '#9b72cb', '2': '#c4b5fd', '3': '#18181b', '4': '#6d48a3', '5': '#f5d0fe', '6': '#f9a8d4' };
  const BLOSSOM_COLORS = { '1': '#f472b6', '2': '#fbcfe8', '3': '#fde047' };
  const BUTTERFLY_COLORS = { '1': '#38bdf8', '2': '#a5f3fc', '3': '#f9a8d4', '4': '#fef3c7' };
  const HEART_COLORS = { '1': '#fb7185', '2': '#fda4af', '3': '#ffe4e6' };

  const HEART_GRID = [
    '.1.1.',
    '13221',
    '12221',
    '.121.',
    '..1..',
  ];

  // Delicate 5-petal Spring Peach/Apricot Blossom crown (replaces Winter Santa Hat)
  const BLOSSOM_GRID = [
    '..11..',
    '123321',
    '.1221.',
  ];

  const BUTTERFLY_OPEN = [
    '.12..21.',
    '12344321',
    '13444431',
    '.124421.',
    '..1..1..',
  ];

  const BUTTERFLY_FOLD = [
    '..1221..',
    '..3443..',
    '..1441..',
    '..1221..',
    '..3..3..',
  ];

  const CRAB_GRID = [
    '..1111111111..',
    '.122222222221.',
    '11131111113111',
    '11131111113111',
    '16111111111161',
    '.411111111114.',
    '..1.1....1.1..',
  ];

  const CAT_GRID = [
    '.11........11.',
    '.151111111151.',
    '11222222222211',
    '11131111113111',
    '16111551111161',
    '.411111111114.',
    '..1.1....1.1..',
  ];

  function drawGrid(ctx, grid, palette, ox, oy, px, blink, happy) {
    for (let r = 0; r < grid.length; r++) {
      const row = grid[r];
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (ch === '.') continue;
        if (happy && ch === '3') {
          ctx.fillStyle = r === 2 ? (palette['1'] || '#fff') : (palette['6'] || palette['5'] || '#fda4af');
        } else if (blink && ch === '3' && r === 3) {
          ctx.fillStyle = palette['2'] || palette['1'];
        } else {
          ctx.fillStyle = palette[ch] || '#fff';
        }
        ctx.fillRect(Math.round(ox + c * px), Math.round(oy + r * px), px, px);
      }
    }
  }

  function createMascotController(doc, win, getOptions) {
    let host = null;
    let canvas = null;
    let ctx = null;
    let fxCv = null;
    let fxCtx = null;
    let fxW = 0;
    let fxH = 0;
    let fxPausedByUser = false;
    const petals = [];
    let rafId = 0;
    let destroyed = false;
    let paused = false;
    let lastDraw = 0;
    let lastFxDraw = 0;
    let phase = 0;
    let happyUntil = -1;
    let listenersBound = false;

    let fxStyle = { style: 'blossom', petalA: '#f9a8d4', petalB: '#fde68a', spark: '#67e8f9' };

    function readFps() {
      if (typeof getOptions === 'function') {
        const res = getOptions();
        if (typeof res === 'number') return res;
        if (res && typeof res === 'object') {
          if (res.springFx) fxStyle = res.springFx;
          return Number(res.targetFps) || 60;
        }
      }
      return 60;
    }

    function onHostClick() {
      happyUntil = phase + 2.4;
      startLoop();
    }

    function seedPetal(f, w, h, randomY) {
      f.x = Math.random() * Math.max(w, 320);
      f.y = randomY ? Math.random() * Math.max(h, 240) : -14 - Math.random() * 36;
      f.r = 2.0 + Math.random() * 2.4;
      f.vy = 14 + Math.random() * 20;
      f.vx = -6 + Math.random() * 14;
      f.swayP = Math.random() * 6.283;
      f.swayS = 0.7 + Math.random() * 1.1;
      f.rot = Math.random() * 6.283;
      f.rotV = -1.4 + Math.random() * 2.8;
      f.alpha = 0.42 + Math.random() * 0.42;
      f.kind = Math.random() < 0.22 ? 3 : Math.random() < 0.44 ? 2 : Math.random() < 0.72 ? 1 : 0;
      return f;
    }

    function resizeFx() {
      if (!fxCv || !win) return;
      const w = Math.max(1, win.innerWidth || doc?.documentElement?.clientWidth || 1280);
      const h = Math.max(1, win.innerHeight || doc?.documentElement?.clientHeight || 800);
      if (w !== fxW || h !== fxH) {
        fxW = w;
        fxH = h;
        fxCv.width = w | 0;
        fxCv.height = h | 0;
      }
      while (petals.length < PARTICLE_COUNT) petals.push(seedPetal({}, w, h, true));
    }

    function onWinClickCapture(ev) {
      const txt = ev?.target?.closest?.('button')?.textContent;
      if (!txt) return;
      if (/hide snow|hide petals/i.test(txt)) {
        fxPausedByUser = true;
        if (fxCtx && fxW && fxH) fxCtx.clearRect(0, 0, fxW, fxH);
      } else if (/show snow|show petals/i.test(txt)) {
        fxPausedByUser = false;
      }
    }

    function stopLoop() {
      if (rafId && typeof win?.cancelAnimationFrame === 'function') {
        win.cancelAnimationFrame(rafId);
      }
      rafId = 0;
    }

    function drawSpringFx(now) {
      const dt = lastFxDraw ? Math.min(0.08, (now - lastFxDraw) / 1000) : 0.033;
      lastFxDraw = now;
      if (fxW < 2 || fxH < 2) resizeFx();
      fxCtx.clearRect(0, 0, fxW, fxH);

      const st = fxStyle || { style: 'blossom', petalA: '#f9a8d4', petalB: '#fde68a', spark: '#67e8f9' };
      const rise = st.style === 'firefly';

      for (let i = 0; i < petals.length; i++) {
        const f = petals[i];
        f.swayP += f.swayS * dt;
        f.rot += f.rotV * dt;
        f.x += (f.vx + Math.sin(f.swayP) * 14) * dt;
        f.y += (rise ? -f.vy * 0.72 : f.vy) * dt;

        if (!rise && f.y > fxH + 16) seedPetal(f, fxW, fxH, false);
        else if (rise && f.y < -16) {
          seedPetal(f, fxW, fxH, false);
          f.y = fxH + 10;
        }
        if (f.x < -16) f.x = fxW + 12;
        else if (f.x > fxW + 16) f.x = -12;

        if (f.kind === 3) {
          // Delicate drifting 5-petal miniature Hoa Mai / Hoa Dao blossom
          fxCtx.save();
          fxCtx.translate(f.x, f.y);
          fxCtx.rotate(f.rot * 0.6);
          fxCtx.globalAlpha = f.alpha * 0.86;
          const pr = f.r * 0.78;
          const dist = pr * 1.18;
          fxCtx.fillStyle = (i & 1) === 0 ? (st.petalB || '#fde047') : (st.petalA || '#f9a8d4');
          for (let k = 0; k < 5; k++) {
            const ang = k * 1.2566;
            fxCtx.beginPath();
            fxCtx.arc(Math.cos(ang) * dist, Math.sin(ang) * dist, pr, 0, 6.283);
            fxCtx.fill();
          }
          fxCtx.fillStyle = (i & 1) === 0 ? '#ef4444' : '#fde047';
          fxCtx.beginPath();
          fxCtx.arc(0, 0, pr * 0.62, 0, 6.283);
          fxCtx.fill();
          fxCtx.restore();
        } else if (f.kind === 2) {
          // Twinkling golden Tet spring sparkle
          const q = f.r * 1.22;
          fxCtx.globalAlpha = f.alpha * (0.62 + 0.38 * Math.sin(f.swayP * 2.2));
          fxCtx.fillStyle = st.spark || '#fde68a';
          fxCtx.fillRect(f.x - q, f.y - 0.6, q * 2, 1.2);
          fxCtx.fillRect(f.x - 0.6, f.y - q, 1.2, q * 2);
          fxCtx.fillStyle = '#fffbeb';
          fxCtx.fillRect(f.x - 0.8, f.y - 0.8, 1.6, 1.6);
        } else if (rise) {
          // Rising spring firefly dew
          fxCtx.globalAlpha = f.alpha * (0.45 + 0.55 * Math.abs(Math.sin(f.swayP * 2)));
          fxCtx.fillStyle = f.kind === 1 ? st.petalA : st.petalB;
          fxCtx.beginPath();
          fxCtx.arc(f.x, f.y, f.r * 0.9, 0, 6.283);
          fxCtx.fill();
        } else {
          // Delicate drifting Hoa Dao (Peach) / Hoa Mai (Apricot) blossom petal
          fxCtx.save();
          fxCtx.translate(f.x, f.y);
          fxCtx.rotate(f.rot);
          fxCtx.globalAlpha = f.alpha * 0.88;
          fxCtx.fillStyle = f.kind === 1 ? (st.petalA || '#f9a8d4') : (st.petalB || '#fde68a');
          fxCtx.beginPath();
          fxCtx.ellipse(0, 0, f.r * 1.35, f.r * 0.72, 0, 0, 6.283);
          fxCtx.fill();
          fxCtx.fillStyle = '#fffbeb';
          fxCtx.fillRect(-0.7, -0.7, 1.4, 1.4);
          fxCtx.restore();
        }
      }
      fxCtx.globalAlpha = 1;
    }

    function renderFrame(now) {
      rafId = 0;
      const drawerHole = doc?.body?.getAttribute?.('data-has-drawer-browser-hole') === 'true';
      const browserHole = doc?.body?.getAttribute?.('data-has-browser-hole') === 'true';
      const clipMode = doc?.documentElement?.getAttribute?.('data-ag-sapphire-clip') === '1';
      const hole = drawerHole || (browserHole && !clipMode) || doc?.documentElement?.getAttribute?.('data-ag-sapphire-hole') === '1';
      const mascotActive = Boolean(ctx && host && host.isConnected !== false);
      const fxActive = Boolean(fxCtx && fxCv && fxCv.isConnected !== false && !fxPausedByUser && !hole);
      if (destroyed || paused || (!mascotActive && !fxActive)) return;

      const fps = Math.max(30, Math.min(144, readFps()));
      const minGap = mascotActive ? 1000 / Math.min(fps, 60) : 33;
      if (lastDraw && now - lastDraw < minGap * 0.9) {
        rafId = win.requestAnimationFrame(renderFrame);
        return;
      }
      const dt = lastDraw ? Math.min(0.05, (now - lastDraw) / 1000) : 0.016;
      lastDraw = now;
      phase += dt;

      if (mascotActive) {
        ctx.clearRect(0, 0, W, H);
        ctx.imageSmoothingEnabled = false;

        const isHappy = phase < happyUntil;
        const bobCrab = isHappy ? -Math.abs(Math.sin(phase * 11.0)) * 3.8 : Math.sin(phase * 3.1) * 1.4;
        const bobCat = isHappy ? -Math.abs(Math.sin(phase * 11.0 - 0.6)) * 4.2 : Math.sin(phase * 3.1 - 0.65) * 1.8;
        const flyY = 10 + Math.sin(phase * 4.4) * 3.2;
        const flyX = 64 + Math.cos(phase * 2.1) * 3.0;
        const wingsOpen = Math.sin(phase * 14.0) > -0.15;
        const blinkCrab = (phase % 4.6) > 4.46;
        const blinkCat = ((phase + 1.9) % 5.2) > 5.05;

        drawGrid(ctx, CRAB_GRID, CRAB_COLORS, 14, 44 + bobCrab, 3, blinkCrab, isHappy);
        drawGrid(ctx, CAT_GRID, CAT_COLORS, 14, 22 + bobCat, 3, blinkCat, isHappy);
        drawGrid(ctx, BLOSSOM_GRID, BLOSSOM_COLORS, 26, 13 + bobCat, 3, false, false);
        drawGrid(ctx, wingsOpen ? BUTTERFLY_OPEN : BUTTERFLY_FOLD, BUTTERFLY_COLORS, flyX, flyY, 2, false, false);

        const autoHeart = (phase % 7.2) < 1.8;
        if (isHappy || autoHeart) {
          const hp = isHappy ? (2.4 - (happyUntil - phase)) / 2.4 : (phase % 7.2) / 1.8;
          drawGrid(ctx, HEART_GRID, HEART_COLORS, 4 + Math.sin(phase * 6) * 2, 22 - hp * 16, 2, false, false);
          if (isHappy) drawGrid(ctx, HEART_GRID, HEART_COLORS, 60 + Math.cos(phase * 7) * 3, 28 - ((hp * 1.3) % 1) * 18, 2, false, false);
        }
        for (let i = 0; i < 4; i++) {
          const sx = (12 + i * 22 + Math.sin(phase * 1.4 + i) * 3) % W;
          const sy = (phase * (12 + (i % 2) * 4) + i * 15) % H;
          ctx.fillStyle = i % 2 === 0 ? '#f9a8d4' : '#fde68a';
          ctx.fillRect(Math.round(sx), Math.round(sy), 2, 2);
        }
      }

      if (fxActive && (!lastFxDraw || now - lastFxDraw >= 33)) {
        drawSpringFx(now);
      }

      rafId = win.requestAnimationFrame(renderFrame);
    }

    function startLoop() {
      const hasAnyCtx = Boolean(ctx || fxCtx);
      if (destroyed || paused || rafId || !hasAnyCtx || typeof win?.requestAnimationFrame !== 'function') return;
      lastDraw = 0;
      lastFxDraw = 0;
      rafId = win.requestAnimationFrame(renderFrame);
    }

    function syncVisibility() {
      const hidden = Boolean(doc?.hidden) || (typeof doc?.hasFocus === 'function' && !doc.hasFocus());
      paused = hidden;
      if (paused) stopLoop();
      else startLoop();
    }

    function mountFx() {
      if (destroyed || !doc?.body) return;
      const existing = doc.getElementById?.(SNOW_ID);
      if (existing && fxCv === existing && existing.isConnected !== false) {
        resizeFx();
        return;
      }
      if (existing) {
        fxCv = existing;
        fxCtx = fxCv.getContext ? fxCv.getContext('2d') : null;
      } else {
        fxCv = doc.createElement('canvas');
        fxCv.id = SNOW_ID;
        fxCv.setAttribute('data-ag-owned', '1');
        fxCv.setAttribute('aria-hidden', 'true');
        doc.body.appendChild(fxCv);
        fxCtx = fxCv.getContext ? fxCv.getContext('2d') : null;
      }
      if (!listenersBound) {
        listenersBound = true;
        try {
          win?.addEventListener?.('resize', resizeFx);
          win?.addEventListener?.('click', onWinClickCapture, true);
        } catch {}
      }
      resizeFx();
    }

    function setSpringFx(nextFx) {
      if (nextFx && typeof nextFx === 'object') fxStyle = nextFx;
    }

    function mount() {
      if (destroyed || !doc?.querySelector) return;
      readFps();
      mountFx();
      // Always yield composer slot when obsidian-prism's original dual-mascot-rig is mounted (zero duplicate pets!)
      if (doc.querySelector('[data-ag-cs-crab-anchor="composer"]')) {
        if (host) {
          try { host.removeEventListener?.('click', onHostClick); } catch {}
          try { host.remove(); } catch {}
          host = null;
          canvas = null;
          ctx = null;
        }
        syncVisibility();
        return;
      }
      const composer = doc.querySelector('.agy-shell .surface-composer');
      if (!composer) {
        syncVisibility();
        return;
      }
      if (host && host.parentElement === composer) {
        syncVisibility();
        return;
      }
      if (host) {
        try { host.removeEventListener?.('click', onHostClick); } catch {}
        try { host.remove(); } catch {}
      }

      host = doc.createElement('div');
      host.className = HOST_CLS;
      host.setAttribute('data-ag-owned', '1');
      host.setAttribute('title', 'Spring companions');
      host.addEventListener?.('click', onHostClick);
      canvas = doc.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      host.appendChild(canvas);
      composer.appendChild(host);
      ctx = canvas.getContext ? canvas.getContext('2d') : null;
      syncVisibility();
    }

    function unmount() {
      stopLoop();
      if (listenersBound) {
        listenersBound = false;
        try {
          win?.removeEventListener?.('resize', resizeFx);
          win?.removeEventListener?.('click', onWinClickCapture, true);
        } catch {}
      }
      try { host?.removeEventListener?.('click', onHostClick); } catch {}
      try { host?.remove?.(); } catch {}
      try { fxCv?.remove?.(); } catch {}
      try { doc?.getElementById?.(SNOW_ID)?.remove?.(); } catch {}
      host = null;
      canvas = null;
      ctx = null;
      fxCv = null;
      fxCtx = null;
      fxW = 0;
      fxH = 0;
      petals.length = 0;
    }

    function destroy() {
      destroyed = true;
      unmount();
    }

    return { mount, unmount, syncVisibility, setSpringFx, destroy };
  }

  return { createMascotController };
});
