(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.__agSapphirePalette = api;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const wrapHue = (h) => ((h % 360) + 360) % 360;

  function rgbToHsl(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const d = max - min;
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (d > 1e-6) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (max === rn) h = ((gn - bn) / d) % 6;
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h = wrapHue(h * 60);
    }
    return { h, s: s * 100, l: l * 100 };
  }

  function hslToHex(h, s, l) {
    const hn = wrapHue(h);
    const sn = clamp(s, 0, 100) / 100;
    const ln = clamp(l, 0, 100) / 100;
    const c = (1 - Math.abs(2 * ln - 1)) * sn;
    const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
    const m = ln - c / 2;
    let r = 0, g = 0, b = 0;
    if (hn < 60) [r, g, b] = [c, x, 0];
    else if (hn < 120) [r, g, b] = [x, c, 0];
    else if (hn < 180) [r, g, b] = [0, c, x];
    else if (hn < 240) [r, g, b] = [0, x, c];
    else if (hn < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    const toHex = (v) => Math.round(clamp((v + m) * 255, 0, 255)).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  function hexToHsl(hex) {
    const clean = typeof hex === 'string' ? hex.trim().replace(/^#/, '') : '';
    if (!/^[0-9a-f]{6}$/i.test(clean)) return { h: 214, s: 88, l: 58 };
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return rgbToHsl(r, g, b);
  }

  function derivePalette(primaryHue, secondaryHue, satBias = 76) {
    const h1 = wrapHue(primaryHue);
    const h2 = wrapHue(secondaryHue ?? h1 + 32);
    const baseSat = clamp(satBias * 0.65, 28, 60);
    const accSat = clamp(satBias, 58, 92);

    return {
      name: 'adaptive',
      bgDeep: hslToHex(h1, baseSat, 5.5),
      bgSidebar: hslToHex(h1, baseSat, 4.5),
      bgSticky: hslToHex(h1, clamp(baseSat + 4, 30, 62), 6.8),
      bgCard: hslToHex(h1, clamp(baseSat + 2, 30, 60), 9.5),
      bgModal: hslToHex(h1, clamp(baseSat + 2, 30, 60), 8.2),
      bgElevated: hslToHex(h1, clamp(baseSat + 6, 34, 66), 15.5),
      bgActive: hslToHex(h1, clamp(baseSat + 12, 42, 74), 24),
      primary: hslToHex(h1, clamp(accSat, 65, 95), 55),
      glow: hslToHex(wrapHue(h1 - 16), clamp(accSat + 4, 70, 96), 69),
      secondary: hslToHex(h2, clamp(accSat * 0.9, 58, 90), 70),
      sparkle: hslToHex(wrapHue(h1 - 14), 88, 92),
      link: hslToHex(wrapHue(h1 - 14), clamp(accSat, 68, 95), 74),
      fgMain: hslToHex(h1, 58, 96),
      fgSub: hslToHex(h1, 52, 88),
      fgMuted: hslToHex(h1, 44, 79),
      fgPlaceholder: hslToHex(h1, 34, 62),
    };
  }

  const PRESETS = Object.freeze({
    sapphire: Object.freeze({
      name: 'sapphire',
      bgDeep: '#040a18',
      bgSidebar: '#030816',
      bgSticky: '#040b1d',
      bgCard: '#06132e',
      bgModal: '#050e23',
      bgElevated: '#0c2352',
      bgActive: '#123170',
      primary: '#2b7fff',
      glow: '#67e8f9',
      secondary: '#818cf8',
      sparkle: '#e0f2fe',
      link: '#7dd3fc',
      fgMain: '#eef6ff',
      fgSub: '#d8ebff',
      fgMuted: '#adcaf0',
      fgPlaceholder: '#789ec9',
    }),
    sakura: Object.freeze(derivePalette(336, 286, 82)),
    amber: Object.freeze(derivePalette(38, 198, 84)),
    emerald: Object.freeze(derivePalette(158, 196, 76)),
    violet: Object.freeze(derivePalette(265, 206, 82)),
  });

  function extractPaletteFromRgba(rgbaBytes) {
    if (!rgbaBytes || rgbaBytes.length < 16) return PRESETS.sapphire;
    const BINS = 24;
    const binWeight = new Float64Array(BINS);
    const binHueSum = new Float64Array(BINS);
    const binSatSum = new Float64Array(BINS);
    let totalWeight = 0;

    for (let i = 0; i + 3 < rgbaBytes.length; i += 4) {
      if (rgbaBytes[i + 3] < 128) continue;
      const { h, s, l } = rgbToHsl(rgbaBytes[i], rgbaBytes[i + 1], rgbaBytes[i + 2]);
      if (l < 8 || l > 94 || s < 14) continue;
      const lWeight = Math.max(0.15, 1 - Math.abs(l - 52) / 52);
      const w = (s / 100) * lWeight;
      const idx = Math.floor(h / (360 / BINS)) % BINS;
      binWeight[idx] += w;
      binHueSum[idx] += h * w;
      binSatSum[idx] += s * w;
      totalWeight += w;
    }

    if (totalWeight < 2) return PRESETS.sapphire;

    let bestIdx = 0;
    for (let i = 1; i < BINS; i++) {
      if (binWeight[i] > binWeight[bestIdx]) bestIdx = i;
    }
    const primaryHue = binHueSum[bestIdx] / Math.max(1e-6, binWeight[bestIdx]);
    const avgSat = binSatSum[bestIdx] / Math.max(1e-6, binWeight[bestIdx]);

    let secondIdx = -1;
    let secondWeight = 0;
    for (let i = 0; i < BINS; i++) {
      const binCenter = (i + 0.5) * (360 / BINS);
      const dist = Math.min(Math.abs(binCenter - primaryHue), 360 - Math.abs(binCenter - primaryHue));
      if (dist >= 30 && binWeight[i] > secondWeight) {
        secondWeight = binWeight[i];
        secondIdx = i;
      }
    }

    const secondaryHue =
      secondIdx >= 0 && secondWeight >= binWeight[bestIdx] * 0.22
        ? binHueSum[secondIdx] / Math.max(1e-6, binWeight[secondIdx])
        : wrapHue(primaryHue + 34);

    return derivePalette(primaryHue, secondaryHue, clamp(avgSat * 1.15, 58, 90));
  }

  function extractPaletteFromImage(imgEl, doc) {
    try {
      if (!imgEl || !doc?.createElement) return PRESETS.sapphire;
      const w = 48;
      const h = 27;
      const cv = doc.createElement('canvas');
      cv.width = w;
      cv.height = h;
      const ctx = cv.getContext?.('2d', { willReadFrequently: true });
      if (!ctx) return PRESETS.sapphire;
      ctx.drawImage(imgEl, 0, 0, w, h);
      const imgData = ctx.getImageData(0, 0, w, h);
      return extractPaletteFromRgba(imgData?.data);
    } catch {
      return PRESETS.sapphire;
    }
  }

  function resolvePalette(cfg, extractedPalette = null, themeCatalog = null) {
    const mode = String(cfg?.theme?.paletteMode || 'auto').toLowerCase();
    const map = themeCatalog?.THEME_MAP || (typeof globalThis !== 'undefined' && globalThis.__agSapphireThemes?.THEME_MAP) || null;
    const presetKey = String(cfg?.theme?.preset || 'sapphire-winter').toLowerCase();
    const activeTheme = (map && (map[mode] || map[presetKey])) || null;

    if (mode === 'theme' || (map && map[mode])) {
      return activeTheme?.palette || PRESETS.sapphire;
    }
    if (mode === 'auto') {
      return extractedPalette || activeTheme?.palette || PRESETS.sapphire;
    }
    if (mode === 'custom') {
      const { h, s } = hexToHsl(cfg?.theme?.customAccent || '#2b7fff');
      return derivePalette(h, wrapHue(h + 32), clamp(s, 58, 92));
    }
    return PRESETS[mode] || PRESETS.sapphire;
  }

  return {
    PRESETS,
    rgbToHsl,
    hslToHex,
    hexToHsl,
    derivePalette,
    extractPaletteFromRgba,
    extractPaletteFromImage,
    resolvePalette,
  };
});
