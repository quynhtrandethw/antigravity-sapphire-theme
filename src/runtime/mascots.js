(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.__agSapphireMascots = api;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  const HOST_CLS = 'ag-sapphire-mascot-host';
  const ROAM_CLS = 'ag-sapphire-mascot-roam';
  const SNOW_ID = 'ag-sapphire-noel-snow';
  const DOCK_H = 68;
  const ROAM_W = 112;
  const ROAM_H = 96;

  // Pet palettes: Claude terracotta crab & official 4-color Google Gemini star spirit
  const CRAB_COLORS = { '1': '#d97757', '2': '#f0a37e', '3': '#141413', '4': '#a3482c', '5': '#fde68a', '6': '#fda4af' };
  const GEMINI_COLORS = {
    '1': '#4285f4',
    'R': '#ea4335',
    'r': '#ff7a6b',
    'Y': '#fbbc04',
    'y': '#fde047',
    'G': '#34a853',
    'g': '#4ade80',
    'B': '#4285f4',
    'b': '#60a5fa',
    '3': '#141413',
    '5': '#ffffff',
    '6': '#f9a8d4',
    '7': '#e0f2fe',
  };
  const SANTA_COLORS = { '1': '#ef4444', '2': '#ffffff', '3': '#fca5a5' };
  const BUTTERFLY_COLORS = { '1': '#38bdf8', '2': '#a5f3fc', '3': '#818cf8', '4': '#eef6ff' };
  const HEART_COLORS = { '1': '#fb7185', '2': '#fda4af', '3': '#ffe4e6' };
  const KB_COLORS = { '1': '#1e293b', '2': '#475569', '3': '#0f172a', 'a': '#f97316', 'c': '#38bdf8', 'r': '#ea4335', 'y': '#fbbc04', 'g': '#34a853', 'b': '#4285f4', 'w': '#f8fafc' };

  const HEART_GRID = [
    '.1.1.',
    '13221',
    '12221',
    '.121.',
    '..1..',
  ];

  const SPARK4_GRID = [
    '..R..',
    '.R7B.',
    'Y757B',
    '.Y7G.',
    '..G..',
  ];

  const SANTA_HAT_GRID = [
    '....22..',
    '...111..',
    '..11131.',
    '.222222.',
  ];

  const HALO_GRID = [
    '.55555.',
    '5.....5',
    '.55555.',
  ];

  const CROWN_GRID = [
    '1.1.1',
    '12121',
    '11111',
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

  // Official 4-color Gemini Star-Cat sprite: Red top, Yellow left, Green bottom, Blue right + white star glint
  const GEMINI_GRID = [
    '.RR........BB.',
    '.R5R..75..B7B.',
    'YYrRRRRBBBBbbB',
    'YY3YRRRRBB3BBB',
    'Y6YYGGGGGGGB6B',
    '.GGGGGGGGGGGG.',
    '..G.G....G.G..',
  ];

  const KEYBOARD_GRID = [
    '.2222222222.',
    '1abcdefabcdf',
    '13w3w3w3w3w1',
    '.1111111111.',
  ];

  const ZZZ_GRID = [
    '555',
    '..5',
    '.5.',
    '555',
  ];

  function drawGrid(ctx, grid, palette, ox, oy, px, opts = {}) {
    const blink = Boolean(opts.blink);
    const happy = Boolean(opts.happy);
    const focused = Boolean(opts.focused);
    const step = Number(opts.step || 0);
    const mirror = Boolean(opts.mirror);
    const alt = Boolean(opts.alt);

    for (let r = 0; r < grid.length; r++) {
      const row = grid[r];
      const len = row.length;
      for (let i = 0; i < len; i++) {
        const c = mirror ? (len - 1 - i) : i;
        const ch = row[c];
        if (ch === '.') continue;
        let fill = palette[ch] || '#ffffff';

        if (happy && ch === '3') {
          fill = r <= 2 ? (palette['R'] || palette['1'] || '#ffffff') : (palette['6'] || '#fda4af');
        } else if (blink && ch === '3' && r === 3) {
          fill = palette['2'] || palette['r'] || palette['1'];
        } else if (focused && ch === '3' && r === 2) {
          fill = palette['6'] || '#e0f2fe';
        } else if (grid === GEMINI_GRID && ch === '5' && r === 1 && step % 2 === 1) {
          fill = '#e0f2fe';
        } else if (grid === CRAB_GRID && r === 6) {
          if (alt && (c === 2 || c === 11)) continue;
          if (!alt && (c === 4 || c === 9)) continue;
        } else if (grid === GEMINI_GRID && r === 6) {
          if (alt && (c === 2 || c === 11)) continue;
          if (!alt && (c === 4 || c === 9)) continue;
        }

        ctx.fillStyle = fill;
        ctx.fillRect(Math.round(ox + i * px), Math.round(oy + r * px), px, px);
      }
    }
  }

  function drawMiniKeyboard(ctx, ox, oy, px, phase, isGemini) {
    const kColors = ['#ea4335', '#fbbc04', '#34a853', '#4285f4'];
    const cColors = ['#f97316', '#fde047', '#38bdf8', '#fb7185'];
    const activeSet = isGemini ? kColors : cColors;
    const wave = Math.floor(phase * 14);
    for (let r = 0; r < KEYBOARD_GRID.length; r++) {
      const row = KEYBOARD_GRID[r];
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (ch === '.') continue;
        let fill = KB_COLORS[ch] || '#1e293b';
        if (r === 1 && c >= 1 && c <= 10) {
          fill = activeSet[(c + wave) % activeSet.length];
        } else if (r === 2 && (c + wave) % 4 === 0) {
          fill = isGemini ? '#4285f4' : '#f0a37e';
        }
        ctx.fillStyle = fill;
        ctx.fillRect(Math.round(ox + c * px), Math.round(oy + r * px), px, px);
      }
    }
    // Animated typing paws dipping alternately onto keys
    const leftDip = Math.sin(phase * 26) > 0 ? 1 : 0;
    const rightDip = leftDip ? 0 : 1;
    ctx.fillStyle = isGemini ? '#fbbc04' : '#d97757';
    ctx.fillRect(Math.round(ox + 2 * px), Math.round(oy + leftDip * px), px * 2, px);
    ctx.fillStyle = isGemini ? '#4285f4' : '#d97757';
    ctx.fillRect(Math.round(ox + 8 * px), Math.round(oy + rightDip * px), px * 2, px);

    // Floating pixel code/star spark above keyboard
    const sp = (phase * 1.9) % 1;
    const sx = ox + 16 + Math.sin(phase * 5) * 4;
    const sy = oy - 20 - sp * 14;
    if (isGemini) {
      drawGrid(ctx, SPARK4_GRID, GEMINI_COLORS, sx, sy, 2, {});
    } else {
      ctx.fillStyle = '#fde047';
      ctx.fillRect(Math.round(sx), Math.round(sy), 2, 2);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(Math.round(sx + 5), Math.round(sy - 3), 2, 2);
    }
  }

  function drawPetHat(ctx, hat, ox, oy, px, pal) {
    if (!hat || hat === 'none') return;
    if (hat === 'santa') {
      drawGrid(ctx, SANTA_HAT_GRID, SANTA_COLORS, ox + 9, oy - 12, px, {});
    } else if (hat === 'halo') {
      drawGrid(ctx, HALO_GRID, { '5': pal?.sparkle || '#fde68a' }, ox + 10, oy - 9, 2, {});
    } else if (hat === 'bolt') {
      ctx.fillStyle = '#facc15';
      ctx.fillRect(Math.round(ox + 21), Math.round(oy - 10), 4, 4);
      ctx.fillRect(Math.round(ox + 18), Math.round(oy - 6), 5, 4);
      ctx.fillStyle = '#38e8ff';
      ctx.fillRect(Math.round(ox + 20), Math.round(oy - 2), 3, 3);
    } else if (hat === 'clover' || hat === 'jade') {
      ctx.fillStyle = hat === 'clover' ? '#b8ff6b' : '#5eead4';
      ctx.fillRect(Math.round(ox + 18), Math.round(oy - 8), 6, 4);
      ctx.fillRect(Math.round(ox + 20), Math.round(oy - 10), 2, 6);
    } else if (hat === 'crown') {
      drawGrid(ctx, CROWN_GRID, { '1': '#fbbf24', '2': '#38bdf8' }, ox + 12, oy - 8, 2, {});
    } else if (hat === 'star') {
      drawGrid(ctx, SPARK4_GRID, GEMINI_COLORS, ox + 16, oy - 12, 2, {});
    }
  }

  function drawSinglePet(ctx, kind, x, y, phase, state, opts = {}) {
    const px = opts.px || 3;
    const isGemini = kind === 'gemini';
    const working = state.activity === 'working';
    const thinking = state.activity === 'thinking';
    const celebrating = state.activity === 'celebrate' || phase < state.happyUntil;
    const napping = state.napping && !working && !celebrating && !state.dragging;
    const walking = Boolean(state.walking) && !working && !state.dragging;
    const bob = state.dragging
      ? Math.sin(phase * 18) * 1.5
      : celebrating
        ? -Math.abs(Math.sin(phase * 11.5)) * 5.2
        : working
          ? Math.sin(phase * 18 + (isGemini ? 1.4 : 0)) * 0.9
          : Math.sin(phase * 3.1 + (isGemini ? 0.7 : 0)) * (walking ? 2.1 : 1.4);

    const blink = napping || ((phase + (isGemini ? 1.9 : 0.2)) % 4.8) > 4.65;
    const walkAlt = (walking || state.dragging) && Math.sin(phase * (state.dragging ? 24 : 13)) > 0;
    const grid = isGemini ? GEMINI_GRID : CRAB_GRID;
    const palette = isGemini ? GEMINI_COLORS : CRAB_COLORS;

    drawGrid(ctx, grid, palette, x, y + bob, px, {
      blink,
      happy: celebrating,
      focused: working,
      step: Math.floor(phase * 2),
      mirror: state.dir < 0,
      alt: walkAlt,
    });

    if (opts.hat && !state.dragging) {
      drawPetHat(ctx, opts.hat, x, y + bob, px, opts.themePal);
    }

    if (working && !state.dragging) {
      drawMiniKeyboard(ctx, x + 7, y + 17 + bob * 0.4, 2, phase + (isGemini ? 0.8 : 0), isGemini);
    } else if (thinking && !state.dragging) {
      const dot = Math.floor(phase * 3) % 3;
      ctx.fillStyle = isGemini ? '#4285f4' : '#f0a37e';
      for (let i = 0; i <= dot; i++) {
        ctx.fillRect(Math.round(x + 14 + i * 5), Math.round(y - 10 - i * 2 + bob), 3, 3);
      }
    } else if (napping) {
      const zShift = (phase * 0.9) % 1;
      drawGrid(ctx, ZZZ_GRID, { '5': '#bae6fd' }, x + 36, y - 6 - zShift * 10, 2, {});
    }

    if (celebrating) {
      const hp = state.happyUntil > phase ? 1 - (state.happyUntil - phase) / 2.6 : (phase * 0.7) % 1;
      const hx = x + (isGemini ? 32 : 2) + Math.sin(phase * 7) * 3;
      const hy = y - 10 - hp * 16;
      drawGrid(ctx, isGemini ? SPARK4_GRID : HEART_GRID, isGemini ? GEMINI_COLORS : HEART_COLORS, hx, hy, 2, {});
    }
  }

  function createMascotController(doc, win, getOptions) {
    let host = null;
    let canvas = null;
    let ctx = null;
    let dockW = 180;

    let roamNodes = [];
    let roamStates = [];
    let mousePos = { x: -999, y: -999 };
    let listenersBound = false;

    let snowCv = null;
    let snowCtx = null;
    let snowW = 0;
    let snowH = 0;
    let snowDpr = 1;
    let snowPausedByUser = false;
    const snowParticles = [];

    let rafId = 0;
    let destroyed = false;
    let paused = false;
    let lastDraw = 0;
    let lastSnowDraw = 0;
    let phase = 0;
    let happyUntil = -1;
    let activity = 'idle';
    let lastInputAt = 0;
    let dockX1 = 16;
    let dockX2 = 66;
    let dockV1 = 18;
    let dockV2 = -15;

    let cfgState = {
      targetFps: 120,
      mode: 'dock',
      claude: true,
      gemini: true,
      weather: 'snow',
      petHat: 'santa',
      palette: {
        primary: '#2b7fff',
        glow: '#67e8f9',
        secondary: '#818cf8',
        sparkle: '#e0f2fe',
      },
    };

    function readDynamicOptions() {
      if (typeof getOptions === 'function') {
        const res = getOptions();
        if (typeof res === 'number') {
          cfgState.targetFps = res;
        } else if (res && typeof res === 'object') {
          if (res.targetFps !== undefined) cfgState.targetFps = Number(res.targetFps) || 120;
          if (res.mode !== undefined) cfgState.mode = String(res.mode).toLowerCase();
          if (res.claude !== undefined) cfgState.claude = res.claude !== false;
          if (res.gemini !== undefined) cfgState.gemini = res.gemini !== false;
          if (res.weather) cfgState.weather = String(res.weather);
          if (res.petHat !== undefined) cfgState.petHat = String(res.petHat);
          if (res.palette) cfgState.palette = res.palette;
        }
      } else if (getOptions && typeof getOptions === 'object') {
        Object.assign(cfgState, getOptions);
      }
      if (cfgState.mode !== 'app' && cfgState.mode !== 'desktop') cfgState.mode = 'dock';
    }

    function onHostClick() {
      happyUntil = phase + 2.6;
      lastInputAt = phase;
      startLoop();
    }

    function seedSnowParticle(f, w, h, randomY) {
      f.x = Math.random() * Math.max(w, 320);
      f.y = randomY ? Math.random() * Math.max(h, 240) : -14 - Math.random() * 44;
      f.r = 1.3 + Math.random() * 2.4;
      f.vy = 18 + Math.random() * 28;
      f.vx = -8 + Math.random() * 16;
      f.swayP = Math.random() * 6.283;
      f.swayS = 0.7 + Math.random() * 1.2;
      f.alpha = 0.36 + Math.random() * 0.48;
      f.kind = Math.random() < 0.24 ? 2 : Math.random() < 0.48 ? 1 : 0;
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
      while (snowParticles.length < 24) snowParticles.push(seedSnowParticle({}, w, h, true));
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

    function onWinMouseMove(ev) {
      if (ev && Number.isFinite(ev.clientX) && Number.isFinite(ev.clientY)) {
        mousePos.x = ev.clientX;
        mousePos.y = ev.clientY;
      }
    }

    function stopLoop() {
      if (rafId && typeof win?.cancelAnimationFrame === 'function') {
        win.cancelAnimationFrame(rafId);
      }
      rafId = 0;
    }

    function drawWeatherFrame(now) {
      const snowDt = lastSnowDraw ? Math.min(0.08, (now - lastSnowDraw) / 1000) : 0.025;
      lastSnowDraw = now;
      if (snowW < 2 || snowH < 2) resizeSnow();
      snowCtx.setTransform(snowDpr, 0, 0, snowDpr, 0, 0);
      snowCtx.clearRect(0, 0, snowW, snowH);

      const wx = cfgState.weather || 'snow';
      const pal = cfgState.palette || {};
      const cPrimary = pal.primary || '#2b7fff';
      const cGlow = pal.glow || '#67e8f9';
      const cSecondary = pal.secondary || '#fde68a';
      const riseUp = wx === 'fireflies' || wx === 'embers';

      for (let i = 0; i < snowParticles.length; i++) {
        const f = snowParticles[i];
        f.swayP += f.swayS * snowDt;
        f.x += (f.vx + Math.sin(f.swayP) * (wx === 'feathers' || wx === 'petals' ? 16 : 9)) * snowDt;
        f.y += (riseUp ? -f.vy * 0.72 : wx === 'feathers' ? f.vy * 0.65 : f.vy) * snowDt;
        if (!riseUp && f.y > snowH + 16) seedSnowParticle(f, snowW, snowH, false);
        else if (riseUp && f.y < -16) {
          seedSnowParticle(f, snowW, snowH, false);
          f.y = snowH + 10;
        }
        if (f.x < -16) f.x = snowW + 12;
        else if (f.x > snowW + 16) f.x = -12;

        if (wx === 'lightning' && f.kind === 2) {
          snowCtx.fillStyle = Math.sin(phase * 10 + i) > 0.35 ? cGlow : cSecondary;
          snowCtx.fillRect(f.x - 1, f.y - 6, 2, 6);
          snowCtx.fillRect(f.x - 4, f.y, 7, 2);
          snowCtx.fillRect(f.x - 1, f.y + 2, 2, 6);
        } else if (wx === 'shards' || wx === 'prism-stars' || wx === 'frost-sparks') {
          const s = f.r * 1.4;
          snowCtx.fillStyle = f.kind === 2 ? cSecondary : f.kind === 1 ? cGlow : cPrimary;
          snowCtx.globalAlpha = f.alpha * 0.85;
          snowCtx.fillRect(f.x - s, f.y - 0.6, s * 2, 1.3);
          snowCtx.fillRect(f.x - 0.6, f.y - s, 1.3, s * 2);
          snowCtx.globalAlpha = 1;
        } else if (wx === 'petals' || wx === 'feathers') {
          snowCtx.fillStyle = f.kind === 2 ? cSecondary : cGlow;
          snowCtx.globalAlpha = f.alpha * 0.78;
          snowCtx.fillRect(f.x - f.r * 1.4, f.y - f.r * 0.6, f.r * 2.8, f.r * 1.3);
          snowCtx.globalAlpha = 1;
        } else if (wx === 'fireflies' || wx === 'embers') {
          const pulse = 0.4 + 0.6 * Math.abs(Math.sin(f.swayP * 2));
          snowCtx.fillStyle = f.kind === 2 ? cSecondary : cGlow;
          snowCtx.globalAlpha = f.alpha * pulse;
          snowCtx.beginPath();
          snowCtx.arc(f.x, f.y, f.r * 1.25, 0, 6.283);
          snowCtx.fill();
          snowCtx.globalAlpha = 1;
        } else if (f.kind) {
          const q = f.r * (f.kind === 2 ? 1.4 : 1.25);
          const a = f.kind === 2 ? f.alpha * (0.65 + 0.35 * Math.sin(f.swayP * 2)) : f.alpha;
          snowCtx.fillStyle = f.kind === 2 ? cSecondary : (cGlow || '#e0f4ff');
          snowCtx.globalAlpha = a;
          snowCtx.fillRect(f.x - q, f.y - 0.5, q * 2, 1.1);
          snowCtx.fillRect(f.x - 0.5, f.y - q, 1.1, q * 2);
          if (f.kind === 2) {
            snowCtx.fillStyle = '#fffbeb';
            snowCtx.fillRect(f.x - 0.7, f.y - 0.7, 1.4, 1.4);
          }
          snowCtx.globalAlpha = 1;
        } else {
          snowCtx.fillStyle = wx === 'stardust' || wx === 'constellation' ? cGlow : 'rgba(219,240,255,0.85)';
          snowCtx.globalAlpha = f.alpha * 0.85;
          snowCtx.beginPath();
          snowCtx.arc(f.x, f.y, f.r, 0, 6.283);
          snowCtx.fill();
          snowCtx.globalAlpha = 1;
        }
      }
    }

    function stepDockPets(dt) {
      if (!ctx || !canvas || !host) return;
      let targetW = dockW;
      try {
        const w = Math.round(host.getBoundingClientRect?.().width || 0);
        if (w >= 96) targetW = w;
      } catch {}
      if (targetW !== dockW && canvas.width !== targetW) {
        dockW = targetW;
        canvas.width = targetW;
      }
      const w = Math.max(96, dockW);
      ctx.clearRect(0, 0, w, DOCK_H);
      ctx.imageSmoothingEnabled = false;

      const working = activity === 'working';
      const napping = !working && activity === 'idle' && (phase - lastInputAt > 35);
      const wide = w >= 200;

      if (wide && !working && !napping) {
        dockX1 += dockV1 * dt;
        dockX2 += dockV2 * dt;
        const maxC = Math.max(60, w - 128);
        const minC = Math.min(20, maxC * 0.3);
        if (dockX1 < minC) { dockX1 = minC; dockV1 = Math.abs(dockV1); }
        if (dockX1 > maxC) { dockX1 = maxC; dockV1 = -Math.abs(dockV1); }
        if (dockX2 < minC + 48) { dockX2 = minC + 48; dockV2 = Math.abs(dockV2); }
        if (dockX2 > w - 60) { dockX2 = w - 60; dockV2 = -Math.abs(dockV2); }
        if (cfgState.claude && cfgState.gemini && Math.abs(dockX1 - dockX2) < 46) {
          dockV1 = -Math.abs(dockV1);
          dockV2 = Math.abs(dockV2);
        }
      } else if (!wide) {
        dockX1 = 10;
        dockX2 = 46;
      } else if (working) {
        dockX1 = Math.max(18, w - 148);
        dockX2 = Math.max(76, w - 90);
      }

      const sharedState = { activity, happyUntil, napping, walking: wide && !working && !napping };
      const hat = cfgState.petHat || 'santa';
      if (cfgState.claude) {
        drawSinglePet(ctx, 'claude', dockX1, 44, phase, { ...sharedState, dir: dockV1 >= 0 ? 1 : -1 }, { px: 3, hat, themePal: cfgState.palette });
      }
      if (cfgState.gemini) {
        drawSinglePet(ctx, 'gemini', dockX2, 22, phase, { ...sharedState, dir: dockV2 >= 0 ? 1 : -1 }, { px: 3, hat, themePal: cfgState.palette });
      }

      // Companion butterfly + gentle pixel snow glints
      const bFlyX = wide ? Math.min(w - 22, (cfgState.gemini ? dockX2 : dockX1) + 46) + Math.cos(phase * 2.1) * 3 : 66 + Math.cos(phase * 2.1) * 3;
      const bFlyY = 10 + Math.sin(phase * 4.4) * 3.2;
      const wingsOpen = Math.sin(phase * 14.0) > -0.15;
      drawGrid(ctx, wingsOpen ? BUTTERFLY_OPEN : BUTTERFLY_FOLD, BUTTERFLY_COLORS, bFlyX, bFlyY, 2, {});

      if (phase < happyUntil || activity === 'celebrate' || (phase % 7.2) < 1.8) {
        const hp = phase < happyUntil ? (2.6 - (happyUntil - phase)) / 2.6 : (phase % 7.2) / 1.8;
        drawGrid(ctx, HEART_GRID, HEART_COLORS, (cfgState.claude ? dockX1 : dockX2) - 4 + Math.sin(phase * 6) * 2, 22 - hp * 16, 2, {});
      }
      for (let i = 0; i < 6; i++) {
        const sx = (10 + i * 16 + Math.sin(phase * 1.4 + i) * 3) % w;
        const sy = (phase * (14 + (i % 3) * 4) + i * 11) % DOCK_H;
        ctx.fillStyle = i % 2 === 0 ? '#e0f2fe' : '#a5f3fc';
        ctx.fillRect(Math.round(sx), Math.round(sy), 2, 2);
      }
    }

    function stepAppRoamPets(dt) {
      if (!roamStates.length || !win) return;
      const vw = Math.max(320, win.innerWidth || doc?.documentElement?.clientWidth || 1280);
      const vh = Math.max(240, win.innerHeight || doc?.documentElement?.clientHeight || 800);
      const compRect = doc?.querySelector?.('.agy-shell .surface-composer')?.getBoundingClientRect?.() || null;
      const floorY = vh - ROAM_H - 4;
      const perchY = compRect ? Math.max(24, Math.round(compRect.top - ROAM_H + 14)) : floorY;
      const working = activity === 'working';
      const napping = !working && activity === 'idle' && (phase - lastInputAt > 35);

      for (let i = 0; i < roamStates.length; i++) {
        const p = roamStates[i];
        if (!p.cv || !p.ctx) continue;

        if (!p.dragging) {
          if (working) {
            p.vx *= 0.8;
            p.y += (perchY - p.y) * Math.min(1, dt * 8);
            if (compRect) {
              const targetX = i === 0 ? Math.max(20, compRect.right - 170) : Math.max(80, compRect.right - 96);
              p.x += (targetX - p.x) * Math.min(1, dt * 6);
            }
          } else {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vy += 420 * dt; // smooth gravity
            const targetGround = p.onPerch && compRect && p.x >= compRect.left - 24 && p.x <= compRect.right - 64 ? perchY : floorY;
            if (p.y >= targetGround) {
              p.y = targetGround;
              p.vy = 0;
              if (Math.random() < dt * 0.45) {
                p.vy = -210 - Math.random() * 90;
                if (compRect && p.x >= compRect.left && p.x <= compRect.right - 40) p.onPerch = !p.onPerch;
              }
            }
            if (p.x < 8) { p.x = 8; p.vx = Math.abs(p.vx); }
            if (p.x > vw - ROAM_W - 8) { p.x = vw - ROAM_W - 8; p.vx = -Math.abs(p.vx); }
            // Playful gentle attraction toward cursor when idle/roaming
            const dxMouse = mousePos.x - (p.x + ROAM_W * 0.5);
            if (Math.abs(dxMouse) > 70 && Math.abs(dxMouse) < 260 && Math.random() < dt * 0.8) {
              p.vx = (dxMouse > 0 ? 1 : -1) * (36 + i * 10);
            }
          }
        }

        if (p.cv.style) {
          p.cv.style.transform = `translate3d(${Math.round(p.x)}px,${Math.round(p.y)}px,0)`;
        }
        p.ctx.clearRect(0, 0, ROAM_W, ROAM_H);
        p.ctx.imageSmoothingEnabled = false;
        drawSinglePet(
          p.ctx,
          p.kind,
          34,
          44,
          phase,
          {
            activity,
            happyUntil: Math.max(happyUntil, p.localHappyUntil || -1),
            napping,
            walking: !working && Math.abs(p.vx) > 4,
            dragging: p.dragging,
            dir: p.vx >= 0 ? 1 : -1,
          },
          { px: 3, hat: cfgState.petHat || 'santa', themePal: cfgState.palette }
        );
      }
    }

    function renderFrame(now) {
      rafId = 0;
      const drawerHole = doc?.body?.getAttribute?.('data-has-drawer-browser-hole') === 'true';
      const browserHole = doc?.body?.getAttribute?.('data-has-browser-hole') === 'true';
      const clipMode = doc?.documentElement?.getAttribute?.('data-ag-sapphire-clip') === '1';
      const hole = drawerHole || (browserHole && !clipMode) || doc?.documentElement?.getAttribute?.('data-ag-sapphire-hole') === '1';

      const dockActive = cfgState.mode === 'dock' && Boolean(ctx && host && host.isConnected !== false);
      const appActive = cfgState.mode === 'app' && roamStates.length > 0 && !hole;
      const snowActive = Boolean(snowCtx && snowCv && snowCv.isConnected !== false && !snowPausedByUser && !hole);

      if (destroyed || paused || (!dockActive && !appActive && !snowActive)) return;

      const fps = Math.max(30, Math.min(144, Number(cfgState.targetFps) || 120));
      const minGap = 1000 / fps;
      if (lastDraw && now - lastDraw < minGap * 0.9) {
        rafId = win.requestAnimationFrame(renderFrame);
        return;
      }
      const dt = lastDraw ? Math.min(0.05, (now - lastDraw) / 1000) : 0.016;
      lastDraw = now;
      phase += dt;

      if (dockActive) stepDockPets(dt);
      else if (appActive) stepAppRoamPets(dt);

      if (snowActive && (!lastSnowDraw || now - lastSnowDraw >= 24)) {
        drawWeatherFrame(now);
      }

      rafId = win.requestAnimationFrame(renderFrame);
    }

    function startLoop() {
      const hasAnyCtx = Boolean(ctx || roamStates.length || snowCtx);
      if (destroyed || paused || rafId || !hasAnyCtx || typeof win?.requestAnimationFrame !== 'function') return;
      lastDraw = 0;
      lastSnowDraw = 0;
      rafId = win.requestAnimationFrame(renderFrame);
    }

    function syncVisibility() {
      readDynamicOptions();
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
      }
      if (!listenersBound) {
        listenersBound = true;
        try {
          win?.addEventListener?.('resize', resizeSnow);
          win?.addEventListener?.('click', onWinClickCapture, true);
          win?.addEventListener?.('mousemove', onWinMouseMove, { passive: true });
        } catch {}
      }
      resizeSnow();
    }

    function unmountDock() {
      try { host?.removeEventListener?.('click', onHostClick); } catch {}
      try { host?.remove?.(); } catch {}
      host = null;
      canvas = null;
      ctx = null;
    }

    function unmountRoam() {
      for (const st of roamStates) {
        try { st.cleanup?.(); } catch {}
        try { st.cv?.remove?.(); } catch {}
      }
      for (const el of doc?.querySelectorAll?.(`.${ROAM_CLS}`) || []) {
        try { el.remove?.(); } catch {}
      }
      roamStates = [];
      roamNodes = [];
    }

    function mountRoam() {
      if (!doc?.body) return;
      const wantKinds = [];
      if (cfgState.claude) wantKinds.push('claude');
      if (cfgState.gemini) wantKinds.push('gemini');
      const curSig = roamStates.map((s) => s.kind).join(',');
      if (curSig === wantKinds.join(',') && roamStates.every((s) => s.cv?.isConnected !== false)) return;

      unmountRoam();
      const vw = Math.max(400, win?.innerWidth || 1280);
      const vh = Math.max(300, win?.innerHeight || 800);

      wantKinds.forEach((kind, idx) => {
        const cv = doc.createElement('canvas');
        cv.className = ROAM_CLS;
        cv.width = ROAM_W;
        cv.height = ROAM_H;
        cv.setAttribute('data-ag-owned', '1');
        cv.setAttribute('data-pet-kind', kind);
        cv.setAttribute('title', kind === 'gemini' ? 'Gemini 4-Color Companion (Drag or Click!)' : 'Claude Companion (Drag or Click!)');
        doc.body.appendChild(cv);
        const st = {
          kind,
          cv,
          ctx: cv.getContext ? cv.getContext('2d') : null,
          x: idx === 0 ? Math.max(40, vw * 0.35) : Math.max(120, vw * 0.56),
          y: vh - ROAM_H - 6,
          vx: idx === 0 ? 44 : -38,
          vy: 0,
          onPerch: false,
          dragging: false,
          localHappyUntil: -1,
          cleanup: null,
        };
        let dragOffX = 0;
        let dragOffY = 0;
        let startX = 0;
        let startY = 0;
        const onDown = (ev) => {
          st.dragging = true;
          startX = ev.clientX || 0;
          startY = ev.clientY || 0;
          dragOffX = startX - st.x;
          dragOffY = startY - st.y;
          cv.setAttribute?.('data-dragging', '1');
          cv.setPointerCapture?.(ev.pointerId);
          lastInputAt = phase;
        };
        const onMove = (ev) => {
          if (!st.dragging) return;
          st.x = (ev.clientX || 0) - dragOffX;
          st.y = (ev.clientY || 0) - dragOffY;
        };
        const onUp = (ev) => {
          if (!st.dragging) return;
          st.dragging = false;
          cv.removeAttribute?.('data-dragging');
          const moved = Math.hypot((ev.clientX || 0) - startX, (ev.clientY || 0) - startY);
          if (moved < 6) {
            st.localHappyUntil = phase + 2.6;
            st.vy = -190;
          }
          lastInputAt = phase;
        };
        cv.addEventListener?.('pointerdown', onDown);
        win?.addEventListener?.('pointermove', onMove);
        win?.addEventListener?.('pointerup', onUp);
        st.cleanup = () => {
          cv.removeEventListener?.('pointerdown', onDown);
          win?.removeEventListener?.('pointermove', onMove);
          win?.removeEventListener?.('pointerup', onUp);
        };
        roamNodes.push(cv);
        roamStates.push(st);
      });
    }

    function mountDock() {
      const composer = doc.querySelector('.agy-shell .surface-composer');
      if (!composer) return;
      if (host && host.parentElement === composer) return;
      unmountDock();
      host = doc.createElement('div');
      host.className = HOST_CLS;
      host.setAttribute('data-ag-owned', '1');
      host.setAttribute('title', 'Claude & Gemini 4-Color Companions (Click to cheer!)');
      host.addEventListener?.('click', onHostClick);
      canvas = doc.createElement('canvas');
      let cw = 96;
      try {
        const rw = Math.round(composer.getBoundingClientRect?.().width || 0);
        if (rw >= 96) cw = rw;
      } catch {}
      dockW = cw;
      canvas.width = cw;
      canvas.height = DOCK_H;
      host.appendChild(canvas);
      composer.appendChild(host);
      ctx = canvas.getContext ? canvas.getContext('2d') : null;
    }

    function mount() {
      if (destroyed || !doc?.querySelector) return;
      readDynamicOptions();
      mountSnow();
      if (cfgState.mode === 'dock') {
        unmountRoam();
        mountDock();
      } else if (cfgState.mode === 'app') {
        unmountDock();
        mountRoam();
      } else {
        // desktop mode: native DesktopPets.exe renders outside Antigravity with 0 duplicate in-app sprites
        unmountDock();
        unmountRoam();
      }
      syncVisibility();
    }

    function setConfig(nextOpts = {}) {
      if (nextOpts && typeof nextOpts === 'object') {
        Object.assign(cfgState, nextOpts);
      }
      if (!destroyed) mount();
    }

    function setActivity(nextAct) {
      const clean = nextAct === 'working' || nextAct === 'thinking' || nextAct === 'celebrate' ? nextAct : 'idle';
      if (clean !== activity) {
        if (clean === 'celebrate') happyUntil = phase + 2.8;
        if (clean === 'working' || clean === 'thinking') lastInputAt = phase;
        activity = clean;
      }
    }

    function unmount() {
      stopLoop();
      if (listenersBound) {
        listenersBound = false;
        try {
          win?.removeEventListener?.('resize', resizeSnow);
          win?.removeEventListener?.('click', onWinClickCapture, true);
          win?.removeEventListener?.('mousemove', onWinMouseMove);
        } catch {}
      }
      unmountDock();
      unmountRoam();
      try { snowCv?.remove?.(); } catch {}
      try { doc?.getElementById?.(SNOW_ID)?.remove?.(); } catch {}
      snowCv = null;
      snowCtx = null;
      snowW = 0;
      snowH = 0;
      snowParticles.length = 0;
    }

    function destroy() {
      destroyed = true;
      unmount();
    }

    function getState() {
      return {
        mode: cfgState.mode,
        activity,
        claude: cfgState.claude,
        gemini: cfgState.gemini,
        weather: cfgState.weather,
        mountedMode: host ? 'dock' : roamStates.length ? 'app' : 'none',
      };
    }

    return { mount, unmount, syncVisibility, destroy, setConfig, setActivity, getState };
  }

  return {
    createMascotController,
    CRAB_COLORS,
    GEMINI_COLORS,
    CRAB_GRID,
    GEMINI_GRID,
    KEYBOARD_GRID,
  };
});
