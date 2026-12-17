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

  // Compact 1x pixel sprites: Rosy-cheek Coral Crab + Santa Hat, Purple Cat, Sapphire Butterfly & interactive Heart
  const CRAB_COLORS = { '1': '#d97757', '2': '#f0a37e', '3': '#18181b', '4': '#a3482c', '6': '#fda4af' };
  const CAT_COLORS = { '1': '#9b72cb', '2': '#c4b5fd', '3': '#18181b', '4': '#6d48a3', '5': '#f5d0fe', '6': '#f9a8d4' };
  const SANTA_COLORS = { '1': '#ef4444', '2': '#ffffff', '3': '#fca5a5' };
  const BUTTERFLY_COLORS = { '1': '#38bdf8', '2': '#a5f3fc', '3': '#818cf8', '4': '#eef6ff' };
  const HEART_COLORS = { '1': '#fb7185', '2': '#fda4af', '3': '#ffe4e6' };

  const HEART_GRID = [
    '.1.1.',
    '13221',
    '12221',
    '.121.',
    '..1..',
  ];

  const SANTA_HAT_GRID = [
    '....22..',
    '...111..',
    '..11131.',
    '.222222.',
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
          if (r === 2) ctx.fillStyle = palette['1'] || '#fff';
          else ctx.fillStyle = palette['6'] || palette['5'] || '#fda4af';
        } else if (blink && ch === '3' && r === 3) {
          ctx.fillStyle = palette['2'] || palette['1'];
        } else {
          ctx.fillStyle = palette[ch] || '#fff';
        }
        ctx.fillRect(Math.round(ox + c * px), Math.round(oy + r * px), px, px);
      }
    }
  }

  function createMascotController(doc, win, getFps) {
    let host = null;
    let canvas = null;
    let ctx = null;
    let snowCv = null;
    let snowCtx = null;
    let snowW = 0;
    let snowH = 0;
    let snowDpr = 1;
    let snowPausedByUser = false;
    const snowFlakes = [];
    let rafId = 0;
    let destroyed = false;
    let paused = false;
    let lastDraw = 0;
    let lastSnowDraw = 0;
    let phase = 0;
    let happyUntil = -1;

    function onHostClick() {
      happyUntil = phase + 2.4;
      startLoop();
    }

    function seedSnowFlake(f, w, h, randomY) {
      f.x = Math.random() * Math.max(w, 320);
      f.y = randomY ? Math.random() * Math.max(h, 240) : -12 - Math.random() * 40;
      f.r = 1.2 + Math.random() * 2.4;
      f.vy = 18 + Math.random() * 26;
      f.vx = -6 + Math.random() * 14;
      f.swayP = Math.random() * 6.283;
      f.swayS = 0.7 + Math.random() * 1.1;
      f.alpha = 0.36 + Math.random() * 0.48;
      f.kind = Math.random() < 0.24 ? 2 : Math.random() < 0.46 ? 1 : 0;
      return f;
    }

    function resizeSnow() {
      if (!snowCv || !win) return;
      const w = Math.max(1, win.innerWidth || doc?.documentElement?.clientWidth || 1280);
      const h = Math.max(1, win.innerHeight || doc?.documentElement?.clientHeight || 800);
      const d = 1;
      if (w !== snowW || h !== snowH || d !== snowDpr) {
        snowW = w;
        snowH = h;
        snowDpr = d;
        snowCv.width = w | 0;
        snowCv.height = h | 0;
      }
      while (snowFlakes.length < 24) snowFlakes.push(seedSnowFlake({}, w, h, true));
    }

    function onWinClickCapture(ev) {
      const txt = ev?.target?.closest?.('button')?.textContent;
      if (!txt) return;
      if (/hide snow/i.test(txt)) {
        snowPausedByUser = true;
        if (snowCtx && snowW && snowH) {
          snowCtx.setTransform(snowDpr, 0, 0, snowDpr, 0, 0);
          snowCtx.clearRect(0, 0, snowW, snowH);
        }
      } else if (/show snow/i.test(txt)) {
        snowPausedByUser = false;
      }
    }

    function stopLoop() {
      if (rafId && typeof win?.cancelAnimationFrame === 'function') {
        win.cancelAnimationFrame(rafId);
      }
      rafId = 0;
    }

    function renderFrame(now) {
      rafId = 0;
      const drawerHole = doc?.body?.getAttribute?.('data-has-drawer-browser-hole') === 'true';
      const browserHole = doc?.body?.getAttribute?.('data-has-browser-hole') === 'true';
      const clipMode = doc?.documentElement?.getAttribute?.('data-ag-sapphire-clip') === '1';
      const hole = drawerHole || (browserHole && !clipMode) || doc?.documentElement?.getAttribute?.('data-ag-sapphire-hole') === '1';
      const mascotActive = Boolean(ctx && host && host.isConnected);
      const snowActive = Boolean(snowCtx && snowCv && snowCv.isConnected && !snowPausedByUser && !hole);
      if (destroyed || paused || (!mascotActive && !snowActive)) return;
      const fps = Math.max(30, Math.min(144, Number(getFps?.()) || 120));
      const minGap = 1000 / fps;
      if (lastDraw && now - lastDraw < minGap * 0.9) {
        rafId = win.requestAnimationFrame(renderFrame);
        return;
      }
      const dt = lastDraw ? Math.min(0.05, (now - lastDraw) / 1000) : 0.008;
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

        // Draw rosy-cheek Winter Noel pixel companions, gentle hearts, and drifting snow at integer coords
        drawGrid(ctx, CRAB_GRID, CRAB_COLORS, 14, 44 + bobCrab, 3, blinkCrab, isHappy);
        drawGrid(ctx, CAT_GRID, CAT_COLORS, 14, 22 + bobCat, 3, blinkCat, isHappy);
        drawGrid(ctx, SANTA_HAT_GRID, SANTA_COLORS, 23, 10 + bobCat, 3, false, false);
        drawGrid(ctx, wingsOpen ? BUTTERFLY_OPEN : BUTTERFLY_FOLD, BUTTERFLY_COLORS, flyX, flyY, 2, false, false);
        const autoHeart = (phase % 7.2) < 1.8;
        if (isHappy || autoHeart) {
          const hp = isHappy ? (2.4 - (happyUntil - phase)) / 2.4 : (phase % 7.2) / 1.8;
          const hx = 4 + Math.sin(phase * 6) * 2;
          const hy = 22 - hp * 16;
          drawGrid(ctx, HEART_GRID, HEART_COLORS, hx, hy, 2, false, false);
          if (isHappy) drawGrid(ctx, HEART_GRID, HEART_COLORS, 60 + Math.cos(phase * 7) * 3, 28 - ((hp * 1.3) % 1) * 18, 2, false, false);
        }
        for (let i = 0; i < 6; i++) {
          const sx = (10 + i * 16 + Math.sin(phase * 1.4 + i) * 3) % W;
          const sy = ((phase * (14 + (i % 3) * 4) + i * 11) % H);
          ctx.fillStyle = i % 2 === 0 ? '#e0f2fe' : '#a5f3fc';
          ctx.fillRect(Math.round(sx), Math.round(sy), 2, 2);
        }
      }

      if (snowActive && (!lastSnowDraw || now - lastSnowDraw >= 24)) {
        const snowDt = lastSnowDraw ? Math.min(0.08, (now - lastSnowDraw) / 1000) : 0.025;
        lastSnowDraw = now;
        if (snowW < 2 || snowH < 2) resizeSnow();
        snowCtx.setTransform(snowDpr, 0, 0, snowDpr, 0, 0);
        snowCtx.clearRect(0, 0, snowW, snowH);
        for (let i = 0; i < snowFlakes.length; i++) {
          const f = snowFlakes[i];
          f.swayP += f.swayS * snowDt;
          f.x += (f.vx + Math.sin(f.swayP) * 9) * snowDt;
          f.y += f.vy * snowDt;
          if (f.y > snowH + 14) seedSnowFlake(f, snowW, snowH, false);
          if (f.x < -16) f.x = snowW + 12;
          else if (f.x > snowW + 16) f.x = -12;
          if (f.kind) {
            const q = f.r * (f.kind === 2 ? 1.4 : 1.25);
            const a = f.kind === 2 ? f.alpha * (0.65 + 0.35 * Math.sin(f.swayP * 2)) : f.alpha;
            snowCtx.fillStyle = (f.kind === 2 ? 'rgba(253,230,138,' : 'rgba(224,244,255,') + a.toFixed(2) + ')';
            snowCtx.fillRect(f.x - q, f.y - 0.5, q * 2, 1.1);
            snowCtx.fillRect(f.x - 0.5, f.y - q, 1.1, q * 2);
            if (f.kind === 2) {
              snowCtx.fillStyle = '#fffbeb';
              snowCtx.fillRect(f.x - 0.7, f.y - 0.7, 1.4, 1.4);
            }
          } else {
            snowCtx.fillStyle = 'rgba(219,240,255,' + (f.alpha * 0.85).toFixed(2) + ')';
            snowCtx.beginPath();
            snowCtx.arc(f.x, f.y, f.r, 0, 6.283);
            snowCtx.fill();
          }
        }
      }

      rafId = win.requestAnimationFrame(renderFrame);
    }

    function startLoop() {
      const hasAnyCtx = Boolean(ctx || snowCtx);
      if (destroyed || paused || rafId || !hasAnyCtx || typeof win?.requestAnimationFrame !== 'function') return;
      lastDraw = 0;
      lastSnowDraw = 0;
      rafId = win.requestAnimationFrame(renderFrame);
    }

    function syncVisibility() {
      const hidden = Boolean(doc?.hidden) || (typeof doc?.hasFocus === 'function' && !doc.hasFocus());
      paused = hidden;
      if (paused) stopLoop();
      else startLoop();
    }

    function mountSnow() {
      if (destroyed || !doc?.body) return;
      const existing = doc.getElementById?.(SNOW_ID);
      if (existing && snowCv === existing && existing.isConnected !== false) {
        resizeSnow();
        return;
      }
      if (existing) {
        snowCv = existing;
        snowCtx = snowCv.getContext ? snowCv.getContext('2d') : null;
      } else {
        snowCv = doc.createElement('canvas');
        snowCv.id = SNOW_ID;
        snowCv.setAttribute('data-ag-owned', '1');
        snowCv.setAttribute('aria-hidden', 'true');
        doc.body.appendChild(snowCv);
        snowCtx = snowCv.getContext ? snowCv.getContext('2d') : null;
        try {
          win?.addEventListener?.('resize', resizeSnow);
          win?.addEventListener?.('click', onWinClickCapture, true);
        } catch {}
      }
      resizeSnow();
    }

    function mount() {
      if (destroyed || !doc?.querySelector) return;
      mountSnow();
      // Avoid duplicating if another mascot rig is already mounted on the composer
      if (doc.querySelector('[data-ag-cs-crab-anchor="composer"]')) {
        if (host) { try { host.remove(); } catch {} host = null; canvas = null; ctx = null; }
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
      if (host) { try { host.remove(); } catch {} }

      host = doc.createElement('div');
      host.className = HOST_CLS;
      host.setAttribute('data-ag-owned', '1');
      host.setAttribute('title', 'Pet companions');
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
      try {
        win?.removeEventListener?.('resize', resizeSnow);
        win?.removeEventListener?.('click', onWinClickCapture, true);
        host?.removeEventListener?.('click', onHostClick);
      } catch {}
      if (host) {
        try { host.remove(); } catch {}
      }
      if (snowCv) {
        try { snowCv.remove(); } catch {}
      }
      try { doc?.getElementById?.(SNOW_ID)?.remove?.(); } catch {}
      host = null;
      canvas = null;
      ctx = null;
      snowCv = null;
      snowCtx = null;
      snowW = 0;
      snowH = 0;
      snowFlakes.length = 0;
    }

    function destroy() {
      destroyed = true;
      unmount();
    }

    return { mount, unmount, syncVisibility, destroy };
  }

  return { createMascotController };
});
