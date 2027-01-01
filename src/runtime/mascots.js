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
  const MAX_PARTICLES = 54;
  const MAX_LANTERNS = 5;
  const MAX_BURST = 24;

  // Compact 1x pixel sprites for standalone fallback (yields cleanly when obsidian-prism's original dual-mascot-rig is mounted)
  const CRAB_COLORS = { '1': '#d97757', '2': '#f0a37e', '3': '#18181b', '4': '#a3482c', '6': '#fda4af' };
  const CAT_COLORS = { '1': '#9b72cb', '2': '#c4b5fd', '3': '#18181b', '4': '#6d48a3', '5': '#f5d0fe', '6': '#f9a8d4' };
  const BLOSSOM_COLORS = { '1': '#f472b6', '2': '#fbcfe8', '3': '#fde047' };
  const BUTTERFLY_COLORS = { '1': '#38bdf8', '2': '#a5f3fc', '3': '#f9a8d4', '4': '#fef3c7' };
  const HEART_COLORS = { '1': '#fb7185', '2': '#fda4af', '3': '#ffe4e6' };

  const HEART_GRID = ['.1.1.', '13221', '12221', '.121.', '..1..'];
  const BLOSSOM_GRID = ['..11..', '123321', '.1221.'];
  const BUTTERFLY_OPEN = ['.12..21.', '12344321', '13444431', '.124421.', '..1..1..'];
  const BUTTERFLY_FOLD = ['..1221..', '..3443..', '..1441..', '..1221..', '..3..3..'];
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

  // Particle kinds:
  // 0: petalMai, 1: petalDao, 2: sparkle, 3: maiBlossom, 4: daoBlossom, 5: lixi, 6: coin, 7: bokeh
  const KIND_COUNT_LUSH = Object.freeze({ particles: 52, lanterns: 5 });
  const KIND_COUNT_GENTLE = Object.freeze({ particles: 26, lanterns: 3 });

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
    let tetFxLevel = 'lush';
    let reducedMotion = false;
    const petals = [];
    const skyLanterns = [];
    const burst = [];
    let burstCursor = 0;
    let spriteCache = null;
    let spriteKey = '';
    let rafId = 0;
    let destroyed = false;
    let paused = false;
    let unfocused = false;
    let lastDraw = 0;
    let lastFxDraw = 0;
    let phase = 0;
    let happyUntil = -1;
    let listenersBound = false;

    let fxStyle = { style: 'blossom', petalA: '#f9a8d4', petalB: '#fde68a', spark: '#67e8f9' };

    function readOptions() {
      try {
        reducedMotion = Boolean(win?.matchMedia?.('(prefers-reduced-motion:reduce)')?.matches);
      } catch {
        reducedMotion = false;
      }
      if (typeof getOptions === 'function') {
        const res = getOptions();
        if (typeof res === 'number') return res;
        if (res && typeof res === 'object') {
          if (res.springFx) fxStyle = res.springFx;
          if (res.tetFxLevel === 'lush' || res.tetFxLevel === 'gentle' || res.tetFxLevel === 'off') {
            tetFxLevel = res.tetFxLevel;
          }
          return Number(res.targetFps) || 60;
        }
      }
      return 60;
    }

    function onHostClick() {
      happyUntil = phase + 2.4;
      startLoop();
    }

    function makeOffscreen(w, h, paintFn) {
      try {
        const c = doc.createElement('canvas');
        c.width = w;
        c.height = h;
        const g = c.getContext?.('2d');
        if (!g || typeof g.createRadialGradient !== 'function') return null;
        paintFn(g, w, h);
        return c;
      } catch {
        return null;
      }
    }

    function drawBlossomSprite(g, cx, cy, petalColor, outerColor, tipColor, coreColor, ringColor, glowColor) {
      const aura = g.createRadialGradient(cx, cy, 2, cx, cy, cx);
      aura.addColorStop(0, glowColor);
      aura.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = aura;
      g.fillRect(0, 0, cx * 2, cy * 2);

      for (let k = 0; k < 5; k++) {
        const ang = k * 1.256637 - 1.570796;
        const px = cx + Math.cos(ang) * 7.1;
        const py = cy + Math.sin(ang) * 7.1;
        g.save();
        g.translate(px, py);
        g.rotate(ang + 1.570796);
        const pg = g.createRadialGradient(0, 2, 0.8, 0, -1, 6.4);
        pg.addColorStop(0, petalColor);
        pg.addColorStop(0.68, outerColor);
        pg.addColorStop(1, tipColor);
        g.fillStyle = pg;
        g.beginPath();
        g.ellipse(0, 0, 4.9, 6.2, 0, 0, 6.2832);
        g.fill();
        g.restore();
      }
      g.fillStyle = ringColor;
      g.beginPath();
      g.arc(cx, cy, 3.2, 0, 6.2832);
      g.fill();
      g.fillStyle = coreColor;
      g.beginPath();
      g.arc(cx, cy, 1.8, 0, 6.2832);
      g.fill();
      for (let k = 0; k < 7; k++) {
        const a = k * 0.8976;
        g.fillStyle = '#fffbeb';
        g.beginPath();
        g.arc(cx + Math.cos(a) * 4.4, cy + Math.sin(a) * 4.4, 0.85, 0, 6.2832);
        g.fill();
      }
    }

    function ensureSprites(st) {
      if (typeof fxCtx?.drawImage !== 'function') return null;
      const key = `${st.petalA || ''}|${st.petalB || ''}|${st.spark || ''}`;
      if (spriteCache && spriteKey === key) return spriteCache;

      // Vivid authentic Vietnamese Tet Hoa Mai (golden apricot) & Hoa Dao (rose peach) sprites
      const maiBlossom = makeOffscreen(36, 36, (g) =>
        drawBlossomSprite(g, 18, 18, '#f59e0b', '#fde047', '#fef9c3', '#fef3c7', '#dc2626', 'rgba(253,224,71,0.45)')
      );
      const daoBlossom = makeOffscreen(36, 36, (g) =>
        drawBlossomSprite(g, 18, 18, '#e11d48', '#fb7185', '#ffe4e6', '#fde047', '#f59e0b', 'rgba(251,113,133,0.42)')
      );
      const petalMai = makeOffscreen(22, 16, (g) => {
        const pg = g.createLinearGradient(2, 8, 20, 8);
        pg.addColorStop(0, '#f59e0b');
        pg.addColorStop(0.55, '#fde047');
        pg.addColorStop(1, '#fef9c3');
        g.fillStyle = pg;
        g.beginPath();
        g.moveTo(2, 8);
        g.quadraticCurveTo(10, 1, 20, 8);
        g.quadraticCurveTo(10, 15, 2, 8);
        g.closePath();
        g.fill();
      });
      const petalDao = makeOffscreen(22, 16, (g) => {
        const pg = g.createLinearGradient(2, 8, 20, 8);
        pg.addColorStop(0, '#f43f5e');
        pg.addColorStop(0.6, '#fda4af');
        pg.addColorStop(1, '#fff1f2');
        g.fillStyle = pg;
        g.beginPath();
        g.moveTo(2, 8);
        g.quadraticCurveTo(10, 1, 20, 7);
        g.lineTo(17, 8);
        g.lineTo(20, 9.5);
        g.quadraticCurveTo(10, 15, 2, 8);
        g.closePath();
        g.fill();
      });
      const lixi = makeOffscreen(34, 48, (g) => {
        // Soft warm gold halo
        const aura = g.createRadialGradient(17, 20, 3, 17, 20, 19);
        aura.addColorStop(0, 'rgba(253,224,71,0.52)');
        aura.addColorStop(1, 'rgba(220,38,38,0)');
        g.fillStyle = aura;
        g.fillRect(0, 0, 34, 48);
        // Body
        g.fillStyle = '#b91c1c';
        g.strokeStyle = '#fde047';
        g.lineWidth = 1.6;
        g.beginPath();
        g.roundRect ? g.roundRect(7, 5, 20, 29, 3.2) : g.rect(7, 5, 20, 29);
        g.fill();
        g.stroke();
        // Inner trim
        g.strokeStyle = 'rgba(254,240,138,0.65)';
        g.lineWidth = 0.8;
        g.strokeRect(9.2, 7.2, 15.6, 24.6);
        // Curved flap
        g.fillStyle = '#dc2626';
        g.beginPath();
        g.moveTo(7, 9);
        g.quadraticCurveTo(17, 17, 27, 9);
        g.lineTo(27, 5);
        g.lineTo(7, 5);
        g.closePath();
        g.fill();
        g.strokeStyle = '#fde047';
        g.lineWidth = 1.1;
        g.beginPath();
        g.moveTo(7, 9);
        g.quadraticCurveTo(17, 17, 27, 9);
        g.stroke();
        // Gold lucky coin seal
        g.fillStyle = '#f59e0b';
        g.strokeStyle = '#fef3c7';
        g.lineWidth = 1;
        g.beginPath();
        g.arc(17, 18.5, 4.6, 0, 6.2832);
        g.fill();
        g.stroke();
        g.fillStyle = '#b91c1c';
        g.fillRect(15.2, 16.7, 3.6, 3.6);
        // Tassel
        g.strokeStyle = '#fbbf24';
        g.lineWidth = 1.4;
        g.beginPath();
        g.moveTo(17, 34);
        g.lineTo(17, 44);
        g.moveTo(14.5, 41);
        g.lineTo(13.2, 46);
        g.moveTo(19.5, 41);
        g.lineTo(20.8, 46);
        g.stroke();
        g.fillStyle = '#ef4444';
        g.beginPath();
        g.arc(17, 35.5, 1.8, 0, 6.2832);
        g.fill();
      });
      const coin = makeOffscreen(28, 28, (g) => {
        const aura = g.createRadialGradient(14, 14, 2, 14, 14, 13.5);
        aura.addColorStop(0, 'rgba(254,240,138,0.68)');
        aura.addColorStop(1, 'rgba(245,158,11,0)');
        g.fillStyle = aura;
        g.fillRect(0, 0, 28, 28);
        const cg = g.createLinearGradient(6, 6, 22, 22);
        cg.addColorStop(0, '#fef08a');
        cg.addColorStop(0.5, '#f59e0b');
        cg.addColorStop(1, '#d97706');
        g.fillStyle = cg;
        g.strokeStyle = '#fffbeb';
        g.lineWidth = 1.1;
        g.beginPath();
        g.arc(14, 14, 7.6, 0, 6.2832);
        g.fill();
        g.stroke();
        g.strokeStyle = '#92400e';
        g.lineWidth = 0.85;
        g.beginPath();
        g.arc(14, 14, 5.4, 0, 6.2832);
        g.stroke();
        g.clearRect(11.6, 11.6, 4.8, 4.8);
        g.strokeStyle = '#fef3c7';
        g.lineWidth = 0.9;
        g.strokeRect(11.6, 11.6, 4.8, 4.8);
      });
      const bokehGold = makeOffscreen(48, 48, (g) => {
        const rg = g.createRadialGradient(24, 24, 1, 24, 24, 23);
        rg.addColorStop(0, 'rgba(255,251,235,0.92)');
        rg.addColorStop(0.35, 'rgba(253,224,71,0.45)');
        rg.addColorStop(1, 'rgba(253,224,71,0)');
        g.fillStyle = rg;
        g.fillRect(0, 0, 48, 48);
      });
      const bokehPink = makeOffscreen(44, 44, (g) => {
        const rg = g.createRadialGradient(22, 22, 1, 22, 22, 21);
        rg.addColorStop(0, 'rgba(255,241,242,0.88)');
        rg.addColorStop(0.38, 'rgba(249,168,212,0.42)');
        rg.addColorStop(1, 'rgba(249,168,212,0)');
        g.fillStyle = rg;
        g.fillRect(0, 0, 44, 44);
      });
      const lantern = makeOffscreen(56, 66, (g) => {
        const rg = g.createRadialGradient(28, 30, 3, 28, 30, 27);
        rg.addColorStop(0, 'rgba(254,240,138,0.94)');
        rg.addColorStop(0.42, 'rgba(245,158,11,0.42)');
        rg.addColorStop(1, 'rgba(220,38,38,0)');
        g.fillStyle = rg;
        g.fillRect(0, 0, 56, 66);
        const lg = g.createRadialGradient(28, 30, 2, 28, 30, 12);
        lg.addColorStop(0, '#fef08a');
        lg.addColorStop(0.55, '#ef4444');
        lg.addColorStop(1, '#991b1b');
        g.fillStyle = lg;
        g.beginPath();
        g.ellipse(28, 30, 9.6, 11.2, 0, 0, 6.2832);
        g.fill();
        g.strokeStyle = '#fde047';
        g.lineWidth = 1.25;
        g.stroke();
        g.strokeStyle = 'rgba(254,240,138,0.6)';
        g.lineWidth = 0.85;
        g.beginPath();
        g.ellipse(28, 30, 5.2, 10.6, 0, 0, 6.2832);
        g.stroke();
        g.fillStyle = '#fbbf24';
        g.fillRect(23.6, 17.5, 8.8, 2.3);
        g.fillRect(24, 40.2, 8, 2.1);
        g.strokeStyle = '#fbbf24';
        g.lineWidth = 1.25;
        g.beginPath();
        g.moveTo(28, 42.3);
        g.lineTo(28, 54);
        g.moveTo(25.5, 49);
        g.lineTo(24.2, 55.5);
        g.moveTo(30.5, 49);
        g.lineTo(31.8, 55.5);
        g.stroke();
      });

      spriteKey = key;
      spriteCache = maiBlossom && daoBlossom && lixi && coin && lantern
        ? { maiBlossom, daoBlossom, petalMai, petalDao, lixi, coin, bokehGold, bokehPink, lantern }
        : null;
      return spriteCache;
    }

    function seedSkyLantern(l, w, h, randomY, slot = 0) {
      const sideRight = (slot & 1) === 0;
      l.x = sideRight
        ? w * (0.78 + Math.random() * 0.18)
        : w * (0.04 + Math.random() * 0.16);
      l.y = randomY ? h * (0.14 + Math.random() * 0.78) : h + 38 + Math.random() * 52;
      l.s = 0.72 + Math.random() * 0.42;
      l.vy = 11 + Math.random() * 9;
      l.swayP = Math.random() * 6.283;
      l.swayS = 0.45 + Math.random() * 0.4;
      l.alpha = 0.64 + Math.random() * 0.28;
      return l;
    }

    function pickKind(i) {
      const r = (i % 26) / 26;
      if (r < 0.19) return 3; // Hoa Mai 5-petal
      if (r < 0.38) return 4; // Hoa Dao 5-petal
      if (r < 0.54) return 0; // Mai petal
      if (r < 0.70) return 1; // Dao petal
      if (r < 0.80) return 5; // Bao Li Xi
      if (r < 0.88) return 6; // Lucky gold coin
      if (r < 0.94) return 2; // Golden sparkle
      return 7;               // Soft bokeh orb
    }

    function seedPetal(f, w, h, randomY, idx = 0) {
      // Favor outer margins slightly so falling Tet magic frames text without obscuring reading
      const edgeBias = Math.random();
      if (edgeBias < 0.34) f.x = Math.random() * w * 0.28;
      else if (edgeBias < 0.68) f.x = w * (0.72 + Math.random() * 0.28);
      else f.x = Math.random() * w;
      f.y = randomY ? Math.random() * Math.max(h, 240) : -24 - Math.random() * 60;
      f.kind = f.kindFixed !== undefined ? f.kindFixed : pickKind(idx);
      const isHero = f.kind === 5 || f.kind === 6 || f.kind === 3 || f.kind === 4;
      f.s = isHero ? 0.68 + Math.random() * 0.48 : 0.72 + Math.random() * 0.62;
      f.vy = f.kind === 7 ? 10 + Math.random() * 8 : f.kind === 5 ? 18 + Math.random() * 14 : 22 + Math.random() * 24;
      f.vx = -10 + Math.random() * 24;
      f.swayP = Math.random() * 6.283;
      f.swayS = 0.8 + Math.random() * 1.15;
      f.flipP = Math.random() * 6.283;
      f.flipS = 1.2 + Math.random() * 1.8;
      f.rot = Math.random() * 6.283;
      f.rotV = (Math.random() < 0.5 ? -1 : 1) * (0.6 + Math.random() * 1.5);
      f.alpha = f.kind === 7 ? 0.26 + Math.random() * 0.2 : 0.66 + Math.random() * 0.3;
      f.r = 2.4 + Math.random() * 2.2;
      return f;
    }

    function spawnClickBurst(clientX, clientY) {
      if (destroyed || !fxCtx || fxPausedByUser || tetFxLevel === 'off' || reducedMotion) return;
      if (typeof clientX !== 'number' || typeof clientY !== 'number') return;
      const kinds = [3, 4, 0, 1, 6, 2];
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6 + (Math.random() - 0.5) * 0.55;
        const spd = 28 + Math.random() * 44;
        const slot = burst[burstCursor] || (burst[burstCursor] = {});
        burstCursor = (burstCursor + 1) % MAX_BURST;
        slot.x = clientX;
        slot.y = clientY;
        slot.vx = Math.cos(ang) * spd;
        slot.vy = Math.sin(ang) * spd - 16;
        slot.rot = Math.random() * 6.283;
        slot.rotV = -2.4 + Math.random() * 4.8;
        slot.life = 0;
        slot.maxLife = 0.72 + Math.random() * 0.36;
        slot.s = 0.52 + Math.random() * 0.32;
        slot.kind = kinds[i % kinds.length];
        slot.active = true;
      }
      startLoop();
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
      while (petals.length < MAX_PARTICLES) {
        const idx = petals.length;
        petals.push(seedPetal({ kindFixed: pickKind(idx) }, w, h, true, idx));
      }
      while (skyLanterns.length < MAX_LANTERNS) {
        const slot = skyLanterns.length;
        skyLanterns.push(seedSkyLantern({}, w, h, true, slot));
      }
    }

    function onWinClickCapture(ev) {
      const txt = ev?.target?.closest?.('button')?.textContent;
      if (txt) {
        if (/hide snow|hide petals/i.test(txt)) {
          fxPausedByUser = true;
          if (fxCtx && fxW && fxH) fxCtx.clearRect(0, 0, fxW, fxH);
          return;
        }
        if (/show snow|show petals/i.test(txt)) {
          fxPausedByUser = false;
        }
      }
      if (typeof ev?.clientX === 'number' && typeof ev?.clientY === 'number') {
        spawnClickBurst(ev.clientX, ev.clientY);
      }
    }

    function stopLoop() {
      if (rafId && typeof win?.cancelAnimationFrame === 'function') {
        win.cancelAnimationFrame(rafId);
      }
      rafId = 0;
    }

    function drawSpriteRotated(spr, x, y, w, h, rot, flipX, alpha) {
      const c = Math.cos(rot);
      const s = Math.sin(rot);
      fxCtx.globalAlpha = alpha;
      fxCtx.setTransform(c * flipX, s * flipX, -s, c, x, y);
      fxCtx.drawImage(spr, -w * 0.5, -h * 0.5, w, h);
    }

    function nowMs() {
      try {
        if (typeof win?.performance?.now === 'function') return win.performance.now();
      } catch {}
      return Date.now();
    }

    function drawSpringFx(now) {
      if (!fxCtx) return;
      if (tetFxLevel === 'off') {
        if (fxW && fxH) fxCtx.clearRect(0, 0, fxW, fxH);
        return;
      }
      const dt = lastFxDraw && now >= lastFxDraw ? Math.min(0.08, (now - lastFxDraw) / 1000) : 0.033;
      lastFxDraw = now;
      if (fxW < 2 || fxH < 2) resizeFx();
      fxCtx.setTransform(1, 0, 0, 1, 0, 0);
      fxCtx.clearRect(0, 0, fxW, fxH);

      const limits = tetFxLevel === 'gentle' ? KIND_COUNT_GENTLE : KIND_COUNT_LUSH;
      const pCount = Math.min(limits.particles, petals.length);
      const lCount = Math.min(limits.lanterns, skyLanterns.length);
      const st = fxStyle || { style: 'blossom', petalA: '#f9a8d4', petalB: '#fde68a', spark: '#67e8f9' };
      const spr = ensureSprites(st);
      const animate = !reducedMotion;

      // 1. Gently rising luminous Hoa Dang sky lanterns in outer margins
      if (spr?.lantern) {
        for (let i = 0; i < lCount; i++) {
          const l = skyLanterns[i];
          if (animate) {
            l.swayP += l.swayS * dt;
            l.y -= l.vy * dt;
            l.x += Math.sin(l.swayP) * 9 * dt;
            if (l.y < -70) seedSkyLantern(l, fxW, fxH, false, i);
          }
          const dw = 56 * l.s;
          const dh = 66 * l.s;
          const glowPulse = 0.84 + 0.16 * Math.sin(l.swayP * 2.2);
          drawSpriteRotated(spr.lantern, l.x, l.y, dw, dh, Math.sin(l.swayP * 0.9) * 0.07, 1, l.alpha * glowPulse);
        }
        fxCtx.setTransform(1, 0, 0, 1, 0, 0);
      }

      // 2. Lush falling Hoa Mai, Hoa Dao, tumbling petals, Bao Li Xi, lucky coins & bokeh
      for (let i = 0; i < pCount; i++) {
        const f = petals[i];
        if (animate) {
          f.swayP += f.swayS * dt;
          f.flipP += f.flipS * dt;
          f.rot += f.rotV * dt;
          f.x += (f.vx + Math.sin(f.swayP) * 20) * dt;
          f.y += (f.kind === 7 ? -f.vy : f.vy) * dt;

          if (f.kind !== 7 && f.y > fxH + 34) seedPetal(f, fxW, fxH, false, i);
          else if (f.kind === 7 && f.y < -36) {
            seedPetal(f, fxW, fxH, false, i);
            f.y = fxH + 30;
          }
          if (f.x < -30) f.x = fxW + 22;
          else if (f.x > fxW + 30) f.x = -22;
        }

        // Subtle center readability dimming (still clearly visible!)
        const cxDist = Math.abs(f.x / Math.max(1, fxW) - 0.5);
        const centerFade = cxDist < 0.24 ? 0.62 : 1.0;
        const a = f.alpha * centerFade;
        const flipX = Math.max(0.28, Math.abs(Math.cos(f.flipP)));

        if (spr) {
          if (f.kind === 3) {
            const sz = 28 * f.s;
            drawSpriteRotated(spr.maiBlossom, f.x, f.y, sz, sz, f.rot, 0.72 + 0.28 * flipX, a);
          } else if (f.kind === 4) {
            const sz = 27 * f.s;
            drawSpriteRotated(spr.daoBlossom, f.x, f.y, sz, sz, f.rot, 0.72 + 0.28 * flipX, a);
          } else if (f.kind === 5) {
            const w = 26 * f.s;
            const h = 36 * f.s;
            drawSpriteRotated(spr.lixi, f.x, f.y, w, h, Math.sin(f.swayP) * 0.24, 0.8 + 0.2 * flipX, a * 0.96);
          } else if (f.kind === 6) {
            const sz = 22 * f.s;
            drawSpriteRotated(spr.coin, f.x, f.y, sz, sz, f.rot * 0.7, flipX, a);
          } else if (f.kind === 0) {
            drawSpriteRotated(spr.petalMai, f.x, f.y, 18 * f.s, 13 * f.s, f.rot, 0.45 + 0.55 * flipX, a);
          } else if (f.kind === 1) {
            drawSpriteRotated(spr.petalDao, f.x, f.y, 18 * f.s, 13 * f.s, f.rot, 0.45 + 0.55 * flipX, a);
          } else if (f.kind === 7) {
            const sz = 44 * f.s;
            fxCtx.setTransform(1, 0, 0, 1, 0, 0);
            fxCtx.globalAlpha = a * (0.65 + 0.35 * Math.sin(f.swayP * 1.4));
            fxCtx.drawImage((i & 1) === 0 ? spr.bokehGold : spr.bokehPink, f.x - sz * 0.5, f.y - sz * 0.5, sz, sz);
          } else {
            // Golden twinkling 4-point Tet sparkle
            fxCtx.setTransform(1, 0, 0, 1, 0, 0);
            const q = 5.4 * f.s;
            fxCtx.globalAlpha = a * (0.55 + 0.45 * Math.sin(f.swayP * 2.4));
            fxCtx.fillStyle = '#fde047';
            fxCtx.fillRect(f.x - q, f.y - 0.8, q * 2, 1.6);
            fxCtx.fillRect(f.x - 0.8, f.y - q, 1.6, q * 2);
            fxCtx.fillStyle = '#fffbeb';
            fxCtx.fillRect(f.x - 1.2, f.y - 1.2, 2.4, 2.4);
          }
        } else {
          // Minimal mock fallback for headless unit tests without drawImage/gradients
          fxCtx.globalAlpha = a;
          fxCtx.fillStyle = (f.kind === 1 || f.kind === 4) ? '#f9a8d4' : '#fda4af';
          fxCtx.fillRect(f.x - 2, f.y - 2, 4, 4);
        }
      }

      // 3. Interactive click blossom burst particles
      if (spr) {
        for (let i = 0; i < burst.length; i++) {
          const b = burst[i];
          if (!b?.active) continue;
          b.life += dt;
          if (b.life >= b.maxLife) { b.active = false; continue; }
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.vy += 42 * dt;
          b.rot += b.rotV * dt;
          const fade = 1 - b.life / b.maxLife;
          if (b.kind === 3) drawSpriteRotated(spr.maiBlossom, b.x, b.y, 24 * b.s, 24 * b.s, b.rot, 1, fade);
          else if (b.kind === 4) drawSpriteRotated(spr.daoBlossom, b.x, b.y, 24 * b.s, 24 * b.s, b.rot, 1, fade);
          else if (b.kind === 6) drawSpriteRotated(spr.coin, b.x, b.y, 18 * b.s, 18 * b.s, b.rot, 1, fade);
          else if (b.kind === 0) drawSpriteRotated(spr.petalMai, b.x, b.y, 16 * b.s, 12 * b.s, b.rot, 1, fade);
          else if (b.kind === 1) drawSpriteRotated(spr.petalDao, b.x, b.y, 16 * b.s, 12 * b.s, b.rot, 1, fade);
          else {
            fxCtx.setTransform(1, 0, 0, 1, 0, 0);
            fxCtx.globalAlpha = fade;
            fxCtx.fillStyle = '#fde047';
            fxCtx.fillRect(b.x - 4, b.y - 0.8, 8, 1.6);
            fxCtx.fillRect(b.x - 0.8, b.y - 4, 1.6, 8);
          }
        }
      }

      fxCtx.setTransform(1, 0, 0, 1, 0, 0);
      fxCtx.globalAlpha = 1;
    }

    function renderFrame(now) {
      rafId = 0;
      const drawerHole = doc?.body?.getAttribute?.('data-has-drawer-browser-hole') === 'true';
      const browserHole = doc?.body?.getAttribute?.('data-has-browser-hole') === 'true';
      const clipMode = doc?.documentElement?.getAttribute?.('data-ag-sapphire-clip') === '1';
      const hole = drawerHole || (browserHole && !clipMode) || doc?.documentElement?.getAttribute?.('data-ag-sapphire-hole') === '1';
      const mascotActive = Boolean(ctx && host && host.isConnected !== false);
      const fxActive = Boolean(fxCtx && fxCv && fxCv.isConnected !== false && !fxPausedByUser && !hole && tetFxLevel !== 'off');
      if (destroyed || paused || (!mascotActive && !fxActive)) return;

      const fps = Math.max(30, Math.min(144, readOptions()));
      const fxGap = unfocused ? 50 : 28; // ~36 FPS focused, gentle ~20 FPS side-by-side visible, 0 FPS hidden
      const minGap = mascotActive ? 1000 / Math.min(fps, 60) : fxGap;
      if (lastDraw && now - lastDraw < minGap * 0.85) {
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

      if (fxActive && (!lastFxDraw || now < lastFxDraw || now - lastFxDraw >= fxGap)) {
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
      // Only hard-pause canvas when hidden (minimized/covered); when visible-but-unfocused run ultra-light 20 FPS sprite blits!
      const isHidden = Boolean(doc?.hidden);
      unfocused = typeof doc?.hasFocus === 'function' && !doc.hasFocus();
      paused = isHidden;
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
      // Paint one crisp frame right away so screen is never blank on mount
      if (!fxPausedByUser && tetFxLevel !== 'off') {
        try { drawSpringFx(nowMs()); } catch {}
      }
    }

    function setSpringFx(nextFx) {
      if (nextFx && typeof nextFx === 'object') fxStyle = nextFx;
    }

    function setTetFxLevel(level) {
      tetFxLevel = level === 'gentle' || level === 'off' ? level : 'lush';
      if (tetFxLevel === 'off' && fxCtx && fxW && fxH) {
        fxCtx.setTransform(1, 0, 0, 1, 0, 0);
        fxCtx.clearRect(0, 0, fxW, fxH);
      } else if (fxCtx && !fxPausedByUser) {
        try { drawSpringFx(nowMs()); } catch {}
        startLoop();
      }
    }

    function mount() {
      if (destroyed || !doc?.querySelector) return;
      readOptions();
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
      skyLanterns.length = 0;
      burst.length = 0;
      spriteCache = null;
      spriteKey = '';
    }

    function destroy() {
      destroyed = true;
      unmount();
    }

    return { mount, unmount, syncVisibility, setSpringFx, setTetFxLevel, destroy };
  }

  return { createMascotController };
});
