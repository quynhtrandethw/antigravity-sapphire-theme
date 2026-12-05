(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.__agSapphireMascots = api;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  const HOST_CLS = 'ag-sapphire-mascot-host';
  const W = 96;
  const H = 68;

  // Compact 1x pixel sprites: Coral Crab + Winter Santa Hats, Purple Cat, Sapphire Butterfly & drifting snow
  const CRAB_COLORS = { '1': '#d97757', '2': '#f0a37e', '3': '#18181b', '4': '#a3482c' };
  const CAT_COLORS = { '1': '#9b72cb', '2': '#c4b5fd', '3': '#18181b', '4': '#6d48a3', '5': '#f5d0fe' };
  const SANTA_COLORS = { '1': '#ef4444', '2': '#ffffff', '3': '#fca5a5' };
  const BUTTERFLY_COLORS = { '1': '#38bdf8', '2': '#a5f3fc', '3': '#818cf8', '4': '#eef6ff' };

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
    '11111111111111',
    '.411111111114.',
    '..1.1....1.1..',
  ];

  const CAT_GRID = [
    '.11........11.',
    '.151111111151.',
    '11222222222211',
    '11131111113111',
    '11111551111111',
    '.411111111114.',
    '..1.1....1.1..',
  ];

  function drawGrid(ctx, grid, palette, ox, oy, px, blink) {
    for (let r = 0; r < grid.length; r++) {
      const row = grid[r];
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (ch === '.') continue;
        if (blink && ch === '3' && r === 3) {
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
    let rafId = 0;
    let destroyed = false;
    let paused = false;
    let lastDraw = 0;
    let phase = 0;

    function stopLoop() {
      if (rafId && typeof win?.cancelAnimationFrame === 'function') {
        win.cancelAnimationFrame(rafId);
      }
      rafId = 0;
    }

    function renderFrame(now) {
      rafId = 0;
      if (destroyed || paused || !ctx || !host || !host.isConnected) return;
      const fps = Math.max(30, Math.min(144, Number(getFps?.()) || 120));
      const minGap = 1000 / fps;
      if (lastDraw && now - lastDraw < minGap * 0.9) {
        rafId = win.requestAnimationFrame(renderFrame);
        return;
      }
      const dt = lastDraw ? Math.min(0.05, (now - lastDraw) / 1000) : 0.008;
      lastDraw = now;
      phase += dt;

      ctx.clearRect(0, 0, W, H);
      ctx.imageSmoothingEnabled = false;

      const bobCrab = Math.sin(phase * 3.1) * 1.4;
      const bobCat = Math.sin(phase * 3.1 - 0.65) * 1.8;
      const flyY = 10 + Math.sin(phase * 4.4) * 3.2;
      const flyX = 64 + Math.cos(phase * 2.1) * 3.0;
      const wingsOpen = Math.sin(phase * 14.0) > -0.15;
      const blinkCrab = (phase % 4.6) > 4.46;
      const blinkCat = ((phase + 1.9) % 5.2) > 5.05;

      // Draw Winter Noel pixel companions & gentle drifting snow flakes at integer coordinates
      drawGrid(ctx, CRAB_GRID, CRAB_COLORS, 14, 44 + bobCrab, 3, blinkCrab);
      drawGrid(ctx, CAT_GRID, CAT_COLORS, 14, 22 + bobCat, 3, blinkCat);
      drawGrid(ctx, SANTA_HAT_GRID, SANTA_COLORS, 23, 10 + bobCat, 3, false);
      drawGrid(ctx, wingsOpen ? BUTTERFLY_OPEN : BUTTERFLY_FOLD, BUTTERFLY_COLORS, flyX, flyY, 2, false);
      for (let i = 0; i < 6; i++) {
        const sx = (10 + i * 16 + Math.sin(phase * 1.4 + i) * 3) % W;
        const sy = ((phase * (14 + (i % 3) * 4) + i * 11) % H);
        ctx.fillStyle = i % 2 === 0 ? '#e0f2fe' : '#a5f3fc';
        ctx.fillRect(Math.round(sx), Math.round(sy), 2, 2);
      }

      rafId = win.requestAnimationFrame(renderFrame);
    }

    function startLoop() {
      if (destroyed || paused || rafId || !ctx || typeof win?.requestAnimationFrame !== 'function') return;
      lastDraw = 0;
      rafId = win.requestAnimationFrame(renderFrame);
    }

    function syncVisibility() {
      const hidden = Boolean(doc?.hidden) || (typeof doc?.hasFocus === 'function' && !doc.hasFocus());
      paused = hidden;
      if (paused) stopLoop();
      else startLoop();
    }

    function mount() {
      if (destroyed || !doc?.querySelector) return;
      // Avoid duplicating if another mascot rig is already mounted on the composer
      if (doc.querySelector('[data-ag-cs-crab-anchor="composer"]')) {
        unmount();
        return;
      }
      const composer = doc.querySelector('.agy-shell .surface-composer');
      if (!composer) return;
      if (host && host.parentElement === composer) {
        syncVisibility();
        return;
      }
      unmount();

      host = doc.createElement('div');
      host.className = HOST_CLS;
      host.setAttribute('data-ag-owned', '1');
      host.setAttribute('aria-hidden', 'true');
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
      if (host) {
        try { host.remove(); } catch {}
      }
      host = null;
      canvas = null;
      ctx = null;
    }

    function destroy() {
      destroyed = true;
      unmount();
    }

    return { mount, unmount, syncVisibility, destroy };
  }

  return { createMascotController };
});
