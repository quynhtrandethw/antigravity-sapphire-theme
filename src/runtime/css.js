(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.__agSapphireCss = api;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  const FALLBACK_PALETTE = Object.freeze({
    bgDeep: '#040a18',
    bgSidebar: '#030816',
    bgSticky: '#050f26',
    bgCard: '#071636',
    bgModal: '#060f26',
    bgElevated: '#0e285c',
    bgActive: '#15387d',
    primary: '#2b7fff',
    glow: '#67e8f9',
    secondary: '#f9a8d4',
    sparkle: '#fef3c7',
    link: '#7dd3fc',
    fgMain: '#f0f7ff',
    fgSub: '#dcecff',
    fgMuted: '#b5d0f2',
    fgPlaceholder: '#7e9fc9',
  });

  const DEFAULT_ICON_COLORS = Object.freeze({
    newChat: '#38bdf8',
    automations: '#fbbf24',
    plugins: '#f472b6',
    addProject: '#34d399',
    customize: '#fb7185',
    settings: '#7dd3fc',
  });

  function encHex(hex) {
    return encodeURIComponent(String(hex || '#67e8f9'));
  }

  function buildCornerSvg(p, kind = 'azure-blossom') {
    const g = encHex(p.glow);
    const sp = encHex(p.sparkle);
    const pr = encHex(p.primary);
    const sc = encHex(p.secondary);
    let inner =
      `%3Ccircle cx='8.5' cy='5.8' r='2' fill='${sc}' fill-opacity='.88'/%3E` +
      `%3Ccircle cx='11.2' cy='8.2' r='2' fill='${sc}' fill-opacity='.84'/%3E` +
      `%3Ccircle cx='9.8' cy='11.2' r='2' fill='${sc}' fill-opacity='.84'/%3E` +
      `%3Ccircle cx='6.8' cy='10.6' r='2' fill='${sc}' fill-opacity='.84'/%3E` +
      `%3Ccircle cx='6' cy='7.6' r='2' fill='${sc}' fill-opacity='.84'/%3E` +
      `%3Ccircle cx='8.5' cy='8.6' r='1.4' fill='%23fde68a'/%3E` +
      `%3Ccircle cx='18' cy='6.5' r='1.1' fill='%23f9a8d4' opacity='.9'/%3E`;
    if (kind === 'apricot-arc' || kind === 'spring-dawn') {
      inner =
        `%3Ccircle cx='8.5' cy='6' r='2' fill='%23fde047'/%3E%3Ccircle cx='11' cy='8.2' r='2' fill='%23fde047'/%3E` +
        `%3Ccircle cx='9.8' cy='11' r='2' fill='%23fbbf24'/%3E%3Ccircle cx='6.8' cy='10.5' r='2' fill='%23fbbf24'/%3E` +
        `%3Ccircle cx='6.2' cy='7.6' r='2' fill='%23fde047'/%3E%3Ccircle cx='8.5' cy='8.6' r='1.3' fill='${pr}'/%3E`;
    } else if (kind === 'tet-lantern' || kind === 'imperial-halo') {
      inner =
        `%3Crect x='6' y='5' width='5' height='7' rx='2.5' fill='${pr}' stroke='%23fde68a' stroke-width='1'/%3E` +
        `%3Cpath d='M8.5 3v2M8.5 12v3.5' stroke='%23fde68a' stroke-width='1.1' stroke-linecap='round'/%3E` +
        `%3Ccircle cx='17' cy='6.5' r='1.1' fill='${sp}'/%3E`;
    } else if (kind === 'jade-blossom' || kind === 'spring-leaf' || kind === 'spring-seal') {
      inner =
        `%3Cpath d='M6 12C6.5 7.5 10.5 5 14 5.5C13 9.5 10 12.2 6 12Z' fill='${g}' fill-opacity='.65' stroke='${sp}' stroke-width='.9'/%3E` +
        `%3Ccircle cx='7.5' cy='7.5' r='1.8' fill='${sc}'/%3E%3Ccircle cx='17.5' cy='6.5' r='1' fill='%23fde68a'/%3E`;
    }
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' fill='none'%3E` +
      `%3Cpath d='M3 24V8Q3 3 8 3H24' stroke='${g}' stroke-width='1.5' opacity='.9'/%3E` +
      inner +
      `%3C/svg%3E`
    );
  }

  function buildOrnamentSvg(p, kind = 'azure-blossom') {
    const pr = encHex(p.primary);
    const g = encHex(p.glow);
    const sc = encHex(p.secondary);
    const sp = encHex(p.sparkle);

    // Delicate 5-petal Spring blossom + Tet auspicious cloud wave + pink-gold glints
    const blossom5 = (cx, cy, r, fill, core) =>
      `%3Ccircle cx='${cx}' cy='${cy - r}' r='${r}' fill='${fill}' fill-opacity='.86'/%3E` +
      `%3Ccircle cx='${cx + r}' cy='${cy - 0.3 * r}' r='${r}' fill='${fill}' fill-opacity='.82'/%3E` +
      `%3Ccircle cx='${cx + 0.6 * r}' cy='${cy + 0.9 * r}' r='${r}' fill='${fill}' fill-opacity='.82'/%3E` +
      `%3Ccircle cx='${cx - 0.6 * r}' cy='${cy + 0.9 * r}' r='${r}' fill='${fill}' fill-opacity='.82'/%3E` +
      `%3Ccircle cx='${cx - r}' cy='${cy - 0.3 * r}' r='${r}' fill='${fill}' fill-opacity='.82'/%3E` +
      `%3Ccircle cx='${cx}' cy='${cy}' r='${(r * 0.6).toFixed(1)}' fill='${core}'/%3E`;

    let emblem = blossom5(92, 16, 3.4, sc, '%23fde68a') + blossom5(23, 14, 2.3, g, '%23fef3c7');
    if (kind === 'tet-lantern') {
      emblem =
        `%3Crect x='87' y='8' width='10' height='13' rx='5' fill='${pr}' stroke='%23ffd166' stroke-width='1.3'/%3E` +
        `%3Cpath d='M92 4v4M92 21v6M89 24l3 3 3-3' stroke='%23ffd166' stroke-width='1.2' stroke-linecap='round'/%3E` +
        blossom5(24, 14, 2.6, '%23ffd166', pr);
    } else if (kind === 'apricot-arc') {
      emblem =
        blossom5(92, 15, 3.6, '%23fde047', pr) +
        `%3Cpath d='M22 9L18 15H22L20 21L26 14H22Z' fill='${g}' stroke='${sp}' stroke-width='.8'/%3E`;
    } else if (kind === 'imperial-halo') {
      emblem =
        `%3Cellipse cx='92' cy='15' rx='11' ry='4.5' stroke='%23f5c97a' stroke-width='1.3' fill='${g}' fill-opacity='.2'/%3E` +
        blossom5(92, 15, 2.8, '%23fda4af', '%23fff8e7') +
        blossom5(23, 14, 2.2, '%23f5c97a', '%23fff8e7');
    } else if (kind === 'jade-blossom' || kind === 'spring-leaf') {
      emblem =
        `%3Cpath d='M78 18C82 11 90 10 95 14C89 19 82 20 78 18Z' fill='${g}' fill-opacity='.65' stroke='${sp}' stroke-width='1'/%3E` +
        blossom5(97, 15, 3.1, sc, '%23fde68a') +
        blossom5(23, 14, 2.2, pr, '%23fef3c7');
    } else if (kind === 'orchid-moon') {
      emblem =
        `%3Cpath d='M96 8A7 7 0 1 0 96 22A5.2 5.2 0 1 1 96 8Z' fill='%23f6c96e'/%3E` +
        blossom5(86, 17, 2.9, g, '%23fff1f2') +
        blossom5(24, 14, 2.2, sc, '%23fff1f2');
    } else if (kind === 'spring-seal') {
      emblem =
        `%3Crect x='87' y='9' width='11' height='11' rx='2.5' fill='${sc}' fill-opacity='.78' stroke='%23fef3c7' stroke-width='1.1'/%3E` +
        `%3Cpath d='M90 14.5h5M92.5 12v5' stroke='%23fef3c7' stroke-width='1.1' stroke-linecap='round'/%3E` +
        blossom5(24, 14, 2.5, g, '%23fde68a');
    } else if (kind === 'crystal-petal' || kind === 'star-blossom') {
      emblem =
        `%3Cpath d='M92 6L100 15L92 24L84 15Z' fill='${g}' fill-opacity='.35' stroke='${sp}' stroke-width='1.1'/%3E` +
        blossom5(92, 15, 2.5, sc, '%23fef3c7') +
        blossom5(24, 14, 2.2, pr, '%23fef3c7');
    } else if (kind === 'spring-dawn') {
      emblem =
        `%3Ccircle cx='92' cy='16' r='5.5' fill='${pr}' fill-opacity='.55' stroke='%23fff4e0' stroke-width='1.1'/%3E` +
        blossom5(83, 17, 2.5, sc, '%23fde68a') +
        blossom5(24, 14, 2.2, g, '%23fff4e0');
    } else if (kind === 'sakura-wing') {
      emblem =
        `%3Cpath d='M80 21C84 12 94 7 104 8C100 15 92 21 80 21Z' fill='${g}' fill-opacity='.42' stroke='${sp}' stroke-width='1.1'/%3E` +
        blossom5(94, 15, 3.0, pr, '%23fde68a') +
        blossom5(23, 14, 2.4, '%23f9a8d4', '%23fef3c7');
    } else if (kind === 'sunset-wave') {
      emblem =
        `%3Ccircle cx='92' cy='16' r='6' fill='${g}' fill-opacity='.65' stroke='${sp}' stroke-width='1'/%3E` +
        `%3Cpath d='M80 20Q86 16 92 20T104 20' stroke='${pr}' stroke-width='1.3' stroke-linecap='round'/%3E` +
        blossom5(24, 14, 2.4, sc, '%23fde047');
    } else if (kind === 'coral-orchid') {
      emblem =
        blossom5(92, 15, 3.4, sc, '%23fef3c7') +
        `%3Ccircle cx='81' cy='12' r='2.4' fill='${g}' fill-opacity='.72' stroke='%23ffffff' stroke-width='.7'/%3E` +
        blossom5(24, 14, 2.2, g, '%23fde68a');
    } else if (kind === 'meadow-butterflies') {
      emblem =
        `%3Cpath d='M92 15C85 7 78 10 83 16C79 19 82 24 89 20M92 15C99 7 106 10 101 16C105 19 102 24 95 20' fill='${g}' fill-opacity='.46' stroke='${sp}' stroke-width='1.1' stroke-linejoin='round'/%3E` +
        blossom5(24, 14, 2.3, sc, '%23fde047');
    } else if (kind === 'lotus-halo') {
      emblem =
        `%3Cellipse cx='92' cy='15' rx='10' ry='5' stroke='${g}' stroke-width='1.2' fill='${g}' fill-opacity='.18'/%3E` +
        `%3Cpath d='M92 8C96 13 96 18 92 21C88 18 88 13 92 8Z' fill='${pr}' stroke='${sp}' stroke-width='.9'/%3E` +
        blossom5(24, 14, 2.3, sc, '%23fde047');
    } else if (kind === 'koi-gold') {
      emblem =
        `%3Cpath d='M82 17C87 9 96 9 101 15C96 21 87 21 82 17Z' fill='${pr}' fill-opacity='.75' stroke='${sp}' stroke-width='1'/%3E` +
        `%3Cpath d='M101 15L106 11V19Z' fill='${sc}'/%3E` +
        `%3Ccircle cx='85' cy='15' r='1.1' fill='%23081430'/%3E` +
        blossom5(24, 14, 2.2, g, '%23fde68a');
    } else if (kind === 'twilight-petal') {
      emblem =
        blossom5(94, 14, 3.2, g, '%23fde047') +
        blossom5(83, 19, 2.5, pr, '%23fff7ed') +
        `%3Ccircle cx='24' cy='14' r='4.2' fill='${sc}' fill-opacity='.55' stroke='${sp}' stroke-width='.9'/%3E`;
    } else if (kind === 'shrine-lantern') {
      emblem =
        `%3Crect x='87' y='9' width='10' height='12' rx='4.5' fill='${pr}' stroke='${sc}' stroke-width='1.2'/%3E` +
        `%3Cpath d='M92 5v4M92 21v5' stroke='${sc}' stroke-width='1.1' stroke-linecap='round'/%3E` +
        `%3Cpath d='M24 9C27 13 27 17 24 20C21 17 21 13 24 9Z' fill='${g}' stroke='%23e0f2fe' stroke-width='.8'/%3E`;
    } else if (kind === 'jelly-star') {
      emblem =
        `%3Cpath d='M85 17A7 7 0 0 1 99 17Z' fill='${g}' fill-opacity='.52' stroke='${sp}' stroke-width='1'/%3E` +
        `%3Cpath d='M88 17v6M92 17v7M96 17v6' stroke='${sc}' stroke-width='.9' stroke-linecap='round'/%3E` +
        blossom5(24, 14, 2.2, sc, '%23fef3c7');
    } else if (kind === 'ribbon-heart') {
      emblem =
        `%3Cpath d='M92 22C85 17 83 12 87 9C89 7.5 92 10 92 11C92 10 95 7.5 97 9C101 12 99 17 92 22Z' fill='${pr}' fill-opacity='.86' stroke='${sc}' stroke-width='1'/%3E` +
        blossom5(24, 14, 2.3, g, '%23fde047');
    } else if (kind === 'torii-comet') {
      emblem =
        `%3Cpath d='M83 10H101M85 13H99M88 10V23M96 10V23' stroke='${sc}' stroke-width='1.4' stroke-linecap='round'/%3E` +
        `%3Cpath d='M16 18Q24 9 32 10' stroke='${g}' stroke-width='1.3' stroke-linecap='round'/%3E` +
        `%3Ccircle cx='32' cy='10' r='1.7' fill='%23ffffff'/%3E`;
    } else if (kind === 'hourglass-gold') {
      emblem =
        `%3Cpath d='M86 8H98L92 15L98 22H86L92 15Z' fill='${pr}' fill-opacity='.4' stroke='${sc}' stroke-width='1.15' stroke-linejoin='round'/%3E` +
        blossom5(24, 14, 2.2, g, '%23fef3c7');
    } else if (kind === 'moonlight-lantern') {
      emblem =
        `%3Ccircle cx='96' cy='11' r='4.6' fill='%23fef9c3' fill-opacity='.82' stroke='${pr}' stroke-width='.9'/%3E` +
        `%3Crect x='82' y='13' width='8' height='9' rx='2' fill='%23fde047' fill-opacity='.88' stroke='%23f97316' stroke-width='1'/%3E` +
        `%3Cpath d='M76 24Q86 21 96 24' stroke='${pr}' stroke-width='1.1' stroke-linecap='round' opacity='.85'/%3E` +
        blossom5(24, 14, 2.3, sc, '%23fde047');
    } else if (kind === 'moonlit-bow') {
      emblem =
        `%3Cpath d='M84 8Q102 15 84 22' stroke='${g}' stroke-width='1.5' stroke-linecap='round' fill='none'/%3E` +
        `%3Cpath d='M84 8V22M80 15H99M95 12L99 15L95 18' stroke='${sc}' stroke-width='1' stroke-linecap='round'/%3E` +
        blossom5(24, 14, 2.3, sc, '%23fef3c7');
    } else if (kind === 'crimson-ribbon') {
      emblem =
        `%3Cpath d='M78 19Q88 7 98 15T108 11' stroke='${pr}' stroke-width='1.8' stroke-linecap='round' fill='none'/%3E` +
        `%3Ccircle cx='92' cy='14' r='2.6' fill='${g}' stroke='%23fff1f2' stroke-width='.8'/%3E` +
        blossom5(24, 14, 2.4, pr, '%23fde047');
    } else if (kind === 'hydrangea-bloom') {
      emblem =
        blossom5(88, 13, 2.6, pr, '%23fef3c7') +
        blossom5(97, 17, 2.5, g, '%23fde047') +
        blossom5(24, 14, 2.2, sc, '%23fffbeb');
    }

    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 36' fill='none'%3E` +
      `%3Cpath d='M6 25Q58 9 112 22' stroke='${pr}' stroke-width='1.3' stroke-linecap='round' opacity='.88'/%3E` +
      `%3Cpath d='M16 29Q60 15 104 25' stroke='${sc}' stroke-width='.9' stroke-dasharray='3 3' opacity='.82'/%3E` +
      emblem +
      `%3Cpath d='M48 16 49 13.5 51.5 12.5 49 11.5 48 9 47 11.5 44.5 12.5 47 13.5Z' fill='%23fde68a'/%3E` +
      `%3Cpath d='M68 12 68.8 10 70.8 9.2 68.8 8.4 68 6.4 67.2 8.4 65.2 9.2 67.2 10Z' fill='%23f9a8d4'/%3E%3C/svg%3E`
    );
  }

  // Delicate 5-petal blossom helper (pure ASCII SVG markup for data URIs)
  function svgBlossom(cx, cy, r, fill, core, dot = '%23fffbeb') {
    const k = (n) => Number(n).toFixed(1);
    return (
      `%3Ccircle cx='${k(cx)}' cy='${k(cy - r)}' r='${k(r)}' fill='${fill}' fill-opacity='.92'/%3E` +
      `%3Ccircle cx='${k(cx + r * 0.95)}' cy='${k(cy - r * 0.31)}' r='${k(r)}' fill='${fill}' fill-opacity='.88'/%3E` +
      `%3Ccircle cx='${k(cx + r * 0.59)}' cy='${k(cy + r * 0.81)}' r='${k(r)}' fill='${fill}' fill-opacity='.88'/%3E` +
      `%3Ccircle cx='${k(cx - r * 0.59)}' cy='${k(cy + r * 0.81)}' r='${k(r)}' fill='${fill}' fill-opacity='.88'/%3E` +
      `%3Ccircle cx='${k(cx - r * 0.95)}' cy='${k(cy - r * 0.31)}' r='${k(r)}' fill='${fill}' fill-opacity='.88'/%3E` +
      `%3Ccircle cx='${k(cx)}' cy='${k(cy)}' r='${k(r * 0.58)}' fill='${core}'/%3E` +
      `%3Ccircle cx='${k(cx)}' cy='${k(cy)}' r='${k(r * 0.25)}' fill='${dot}'/%3E`
    );
  }

  function svgLantern(x, y, s, body = '%23dc2626', rim = '%23fbbf24') {
    const k = (n) => Number(n).toFixed(1);
    return (
      `%3Cpath d='M${k(x)} 0V${k(y)}' stroke='${rim}' stroke-width='1.15' opacity='.92'/%3E` +
      `%3Ccircle cx='${k(x)}' cy='${k(y + 10.5 * s)}' r='${k(20 * s)}' fill='url(%23aglh)' opacity='.82'/%3E` +
      `%3Ccircle cx='${k(x)}' cy='${k(y + 10.5 * s)}' r='${k(13.5 * s)}' fill='%23fde047' fill-opacity='.18'/%3E` +
      `%3Crect x='${k(x - 3.8 * s)}' y='${k(y)}' width='${k(7.6 * s)}' height='${k(2.4 * s)}' rx='1' fill='${rim}'/%3E` +
      `%3Cellipse cx='${k(x)}' cy='${k(y + 10.5 * s)}' rx='${k(9.4 * s)}' ry='${k(9.1 * s)}' fill='${body}' stroke='${rim}' stroke-width='1.2'/%3E` +
      `%3Cellipse cx='${k(x)}' cy='${k(y + 10.5 * s)}' rx='${k(5.8 * s)}' ry='${k(8.7 * s)}' stroke='%23fef08a' stroke-width='.78' opacity='.68'/%3E` +
      `%3Cpath d='M${k(x)} ${k(y + 2 * s)}V${k(y + 19 * s)}' stroke='%23fef08a' stroke-width='.78' opacity='.68'/%3E` +
      `%3Cellipse cx='${k(x - 2.2 * s)}' cy='${k(y + 8.5 * s)}' rx='${k(2.8 * s)}' ry='${k(3.6 * s)}' fill='%23fef08a' fill-opacity='.28'/%3E` +
      `%3Cpath d='M${k(x)} ${k(y + 6.8 * s)}L${k(x + 3.4 * s)} ${k(y + 10.5 * s)}L${k(x)} ${k(y + 14.2 * s)}L${k(x - 3.4 * s)} ${k(y + 10.5 * s)}Z' fill='%23fef08a' fill-opacity='.9'/%3E` +
      `%3Crect x='${k(x - 3.6 * s)}' y='${k(y + 18.6 * s)}' width='${k(7.2 * s)}' height='${k(2.3 * s)}' rx='1' fill='${rim}'/%3E` +
      `%3Cpath d='M${k(x)} ${k(y + 20.9 * s)}V${k(y + 29.2 * s)}M${k(x - 1.9 * s)} ${k(y + 25.8 * s)}L${k(x - 2.9 * s)} ${k(y + 31 * s)}M${k(x + 1.9 * s)} ${k(y + 25.8 * s)}L${k(x + 2.9 * s)} ${k(y + 31 * s)}' stroke='${rim}' stroke-width='1.18' stroke-linecap='round'/%3E` +
      `%3Ccircle cx='${k(x)}' cy='${k(y + 22.8 * s)}' r='${k(1.6 * s)}' fill='%23ef4444' stroke='${rim}' stroke-width='.75'/%3E`
    );
  }

  function svgGlowDefs() {
    return (
      `%3Cdefs%3E` +
      `%3CradialGradient id='aglh' cx='50%25' cy='50%25' r='50%25'%3E` +
      `%3Cstop offset='0%25' stop-color='%23fef08a' stop-opacity='.95'/%3E` +
      `%3Cstop offset='40%25' stop-color='%23f59e0b' stop-opacity='.42'/%3E` +
      `%3Cstop offset='100%25' stop-color='%23dc2626' stop-opacity='0'/%3E` +
      `%3C/radialGradient%3E` +
      `%3C/defs%3E`
    );
  }

  // Tet band ornaments for the home composer floating toolbar: fuller Hoa Mai & Hoa Dao branch + luminous lanterns
  function buildTetBranchSvg(p = FALLBACK_PALETTE) {
    const dao = encHex(p.secondary || '#f9a8d4');
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 264 46' fill='none'%3E` +
      svgGlowDefs() +
      `%3Cpath d='M2 38C42 30 82 40 128 26S206 13 262 20' stroke='%2378350f' stroke-width='2.6' stroke-linecap='round'/%3E` +
      `%3Cpath d='M2 38C42 30 82 40 128 26S206 13 262 20' stroke='%23fbbf24' stroke-width='1.0' stroke-linecap='round' opacity='.62'/%3E` +
      `%3Cpath d='M54 34L66 19M118 27L134 9M176 18L188 32M224 18L238 7' stroke='%2378350f' stroke-width='1.55' stroke-linecap='round'/%3E` +
      `%3Ccircle cx='134' cy='9' r='11' fill='url(%23aglh)' opacity='.45'/%3E` +
      `%3Ccircle cx='66' cy='17' r='9' fill='url(%23aglh)' opacity='.4'/%3E` +
      svgBlossom(24, 34, 3.2, dao, '%23fde68a') +
      svgBlossom(66, 17, 4.4, '%23fde047', '%23dc2626') +
      svgBlossom(96, 30, 3.1, '%23fda4af', '%23fde047') +
      svgBlossom(134, 9, 4.8, dao, '%23fde047') +
      svgBlossom(162, 18, 3.2, '%23fde047', '%23f97316') +
      svgBlossom(188, 33, 4.1, '%23fde047', '%23ef4444') +
      svgBlossom(238, 7, 3.6, '%23facc15', '%23dc2626') +
      `%3Cpath d='M86 33C89 27 95 25 100 28C96 33 90 34 86 33Z' fill='%2334d399' fill-opacity='.82'/%3E` +
      `%3Cpath d='M150 20C153 15 160 14 164 17C160 21 154 22 150 20Z' fill='%234ade80' fill-opacity='.78'/%3E` +
      `%3Ccircle cx='110' cy='21' r='1.7' fill='%23fbbf24'/%3E%3Ccircle cx='212' cy='23' r='1.8' fill='%23fde68a'/%3E` +
      `%3Cpath d='M45 20L46.2 16.5L49.7 15.3L46.2 14.1L45 10.6L43.8 14.1L40.3 15.3L43.8 16.5Z' fill='%23fef3c7' opacity='.94'/%3E` +
      `%3Cpath d='M202 12L203 9.5L205.5 8.5L203 7.5L202 5L201 7.5L198.5 8.5L201 9.5Z' fill='%23fef3c7' opacity='.88'/%3E%3C/svg%3E`
    );
  }

  function buildTetLanternsSvg() {
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 82 68' fill='none'%3E` +
      svgGlowDefs() +
      svgLantern(21, 7, 1.02) +
      svgLantern(59, 14, 0.84, '%23e11d48', '%23fde047') +
      `%3C/svg%3E`
    );
  }

  // Scalloped Tet fairy-light & mini lantern garland along top header edge (pure SVG radial glow, zero blur cost)
  function buildTetRibbonSvg() {
    const bulb = (cx, cy, r = 2.2, col = '%23fef08a') =>
      `%3Ccircle cx='${cx}' cy='${cy}' r='${(r * 3.4).toFixed(1)}' fill='url(%23aglh)' opacity='.55'/%3E` +
      `%3Ccircle cx='${cx}' cy='${cy}' r='${r}' fill='${col}'/%3E`;
    const miniL = (cx, cy) =>
      `%3Ccircle cx='${cx}' cy='${cy + 6}' r='9' fill='url(%23aglh)' opacity='.46'/%3E` +
      `%3Cline x1='${cx}' y1='${cy}' x2='${cx}' y2='${cy + 3}' stroke='%23fbbf24' stroke-width='.9'/%3E` +
      `%3Cellipse cx='${cx}' cy='${cy + 6}' rx='3.2' ry='3.5' fill='%23dc2626' stroke='%23fde047' stroke-width='.8'/%3E` +
      `%3Cline x1='${cx}' y1='${cy + 9.5}' x2='${cx}' y2='${cy + 13}' stroke='%23fde047' stroke-width='.85'/%3E`;
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 24' fill='none'%3E` +
      svgGlowDefs() +
      `%3Cpath d='M0 2Q120 11 240 2T480 2T720 2T960 2T1200 2T1440 2' stroke='%23fbbf24' stroke-width='.9' opacity='.58'/%3E` +
      bulb(64, 5.5, 1.9, '%23fef08a') +
      miniL(120, 6.2) +
      bulb(176, 5.5, 1.8, '%23fda4af') +
      bulb(296, 5.5, 1.7, '%23fef08a') +
      bulb(360, 6.4, 1.6, '%23fbbf24') +
      bulb(424, 5.5, 1.5, '%23fef9c3') +
      bulb(1016, 5.5, 1.6, '%23fef9c3') +
      bulb(1080, 6.4, 1.7, '%23fda4af') +
      bulb(1144, 5.5, 1.8, '%23fef08a') +
      miniL(1200, 6.2) +
      bulb(1264, 5.5, 1.9, '%23fef08a') +
      miniL(1320, 6.2) +
      bulb(1380, 5.5, 2.0, '%23fde047') +
      `%3C/svg%3E`
    );
  }

  // Top-right sweeping Hoa Dao & Hoa Mai corner branch with baked golden aura glow
  function buildTetCanopySvg(p = FALLBACK_PALETTE) {
    const dao = encHex(p.secondary || '#f9a8d4');
    const gl = encHex(p.glow || '#67e8f9');
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 340 162' fill='none'%3E` +
      svgGlowDefs() +
      `%3Ccircle cx='286' cy='24' r='34' fill='url(%23aglh)' opacity='.36'/%3E` +
      `%3Ccircle cx='186' cy='38' r='26' fill='url(%23aglh)' opacity='.28'/%3E` +
      `%3Cpath d='M342 12C292 22 246 44 196 36S104 42 42 66' stroke='%236c2e0c' stroke-width='4.5' stroke-linecap='round' opacity='.94'/%3E` +
      `%3Cpath d='M342 12C292 22 246 44 196 36S104 42 42 66' stroke='%23fbbf24' stroke-width='1.15' stroke-linecap='round' opacity='.5'/%3E` +
      `%3Cpath d='M270 26C252 52 232 70 198 88M190 36C166 56 142 66 112 70M304 20C290 50 286 74 276 102M126 44C108 28 88 22 68 20' stroke='%236c2e0c' stroke-width='2.2' stroke-linecap='round' opacity='.9'/%3E` +
      `%3Cpath d='M244 44C251 39 258 42 260 48C253 51 247 49 244 44Z' fill='%2334d399' fill-opacity='.72'/%3E` +
      `%3Cpath d='M170 46C175 54 169 61 162 62C162 54 165 49 170 46Z' fill='%234ade80' fill-opacity='.68'/%3E` +
      `%3Cpath d='M98 48C104 43 111 45 113 51C106 54 100 52 98 48Z' fill='%2334d399' fill-opacity='.66'/%3E` +
      svgBlossom(312, 17, 6.6, dao, '%23fde047') +
      svgBlossom(268, 23, 5.8, '%23fde047', '%23dc2626') +
      svgBlossom(236, 46, 6.1, dao, '%23fef08a') +
      svgBlossom(202, 85, 5.2, '%23fde047', '%23ea580c') +
      svgBlossom(192, 35, 5.6, '%23fda4af', '%23fde047') +
      svgBlossom(146, 58, 5.1, '%23fde047', '%23dc2626') +
      svgBlossom(110, 68, 4.7, dao, '%23fde68a') +
      svgBlossom(64, 60, 4.9, '%23fde047', '%23f97316') +
      svgBlossom(74, 22, 4.1, dao, '%23fde68a') +
      svgBlossom(280, 72, 4.9, '%23fda4af', '%23fde047') +
      `%3Ccircle cx='124' cy='92' r='2.3' fill='%23fde047' opacity='.84'/%3E` +
      `%3Ccircle cx='172' cy='98' r='1.9' fill='${dao}' opacity='.88'/%3E` +
      `%3Ccircle cx='252' cy='98' r='2.1' fill='%23fde68a' opacity='.84'/%3E` +
      `%3Cpath d='M154 16L156 10.6L161.4 8.6L156 6.6L154 1.2L152 6.6L146.6 8.6L152 10.6Z' fill='%23fef3c7' opacity='.95'/%3E` +
      `%3Cpath d='M40 42L41.6 38L45.6 36.4L41.6 34.8L40 30.8L38.4 34.8L34.4 36.4L38.4 38Z' fill='${gl}' opacity='.9'/%3E` +
      `%3C/svg%3E`
    );
  }

  // Ornate glowing swaying lantern pair hanging cleanly BELOW the top-right branch
  function buildTetCanopyLanternsSvg() {
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 118' fill='none'%3E` +
      svgGlowDefs() +
      svgLantern(34, 34, 1.22) +
      svgLantern(92, 18, 1.0, '%23e11d48', '%23fde047') +
      `%3C/svg%3E`
    );
  }

  // Bottom-left double lucky Li Xi red envelopes + radial golden aura + auspicious cloud + Hoa Mai & Dao sprig
  function buildTetCharmSvg(p = FALLBACK_PALETTE) {
    const dao = encHex(p.secondary || '#f9a8d4');
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 148 130' fill='none'%3E` +
      svgGlowDefs() +
      `%3Ccircle cx='58' cy='72' r='52' fill='url(%23aglh)' opacity='.38'/%3E` +
      `%3Cpath d='M4 120C28 100 54 70 94 46M28 104C54 100 78 92 108 80' stroke='%2378350f' stroke-width='2.4' stroke-linecap='round' opacity='.88'/%3E` +
      `%3Cpath d='M86 108Q96 96 110 100Q120 92 132 100Q142 102 138 112Q132 118 118 116Q98 118 86 108Z' fill='%23fde68a' fill-opacity='.22' stroke='%23fde047' stroke-width='.9' stroke-opacity='.55'/%3E` +
      `%3Cg transform='translate(54 40) rotate(11)'%3E` +
      `%3Crect x='0' y='0' width='42' height='58' rx='6' fill='%23991b1b' stroke='%23fde047' stroke-width='1.55'/%3E` +
      `%3Cpath d='M0 9C10 22 32 22 42 9' fill='%23dc2626' stroke='%23fde047' stroke-width='1.15'/%3E` +
      `%3Ccircle cx='21' cy='29' r='8' fill='%23f59e0b' stroke='%23fef3c7' stroke-width='1.05'/%3E` +
      `%3Crect x='17.5' y='25.5' width='7' height='7' rx='.9' fill='%23991b1b' stroke='%23fef3c7' stroke-width='.75'/%3E` +
      `%3C/g%3E` +
      `%3Cg transform='translate(20 30) rotate(-10)'%3E` +
      `%3Crect x='0' y='0' width='48' height='66' rx='6.5' fill='%23b91c1c' stroke='%23fbbf24' stroke-width='2.0'/%3E` +
      `%3Cpath d='M0 10C10 25 38 25 48 10' fill='%23dc2626' stroke='%23fde047' stroke-width='1.4'/%3E` +
      `%3Crect x='4' y='4' width='40' height='58' rx='3.8' stroke='%23fde68a' stroke-width='.8' opacity='.66'/%3E` +
      `%3Ccircle cx='24' cy='32' r='11' fill='%23f59e0b' stroke='%23fef3c7' stroke-width='1.35'/%3E` +
      `%3Crect x='19.8' y='27.8' width='8.4' height='8.4' rx='1' fill='%23b91c1c' stroke='%23fef3c7' stroke-width='.95'/%3E` +
      `%3Cpath d='M13 53Q24 49 35 53' stroke='%23fde68a' stroke-width='1.2' stroke-linecap='round' opacity='.95'/%3E` +
      `%3C/g%3E` +
      svgBlossom(90, 42, 5.5, '%23fde047', '%23dc2626') +
      svgBlossom(112, 74, 5.0, dao, '%23fde047') +
      svgBlossom(24, 102, 4.6, '%23fde047', '%23ea580c') +
      svgBlossom(68, 22, 3.8, dao, '%23fde68a') +
      `%3Cpath d='M66 62C72 57 78 59 80 65C73 68 68 66 66 62Z' fill='%2334d399' fill-opacity='.78'/%3E` +
      `%3Ccircle cx='122' cy='96' r='7.2' fill='%23f59e0b' stroke='%23fef3c7' stroke-width='1.1'/%3E` +
      `%3Crect x='119.5' y='93.5' width='5' height='5' rx='.6' fill='%23991b1b' stroke='%23fef3c7' stroke-width='.7'/%3E` +
      `%3Ccircle cx='106' cy='112' r='5.6' fill='%23fde047' stroke='%23fffbeb' stroke-width='.95'/%3E` +
      `%3Crect x='104.2' y='110.2' width='3.6' height='3.6' rx='.4' fill='%23991b1b'/%3E` +
      `%3Cpath d='M110 26L111.8 21.4L116.4 19.6L111.8 17.8L110 13.2L108.2 17.8L103.6 19.6L108.2 21.4Z' fill='%23fef3c7' opacity='.96'/%3E` +
      `%3Ccircle cx='124' cy='52' r='2.1' fill='%23fde047' opacity='.92'/%3E` +
      `%3C/svg%3E`
    );
  }

  // Hanging red-gold auspicious Tet diamond tassel medallion with warm radiant backdrop aura
  function buildTetCoupletSvg() {
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 146' fill='none'%3E` +
      svgGlowDefs() +
      `%3Ccircle cx='36' cy='64' r='34' fill='url(%23aglh)' opacity='.42'/%3E` +
      `%3Cpath d='M36 0V20' stroke='%23fbbf24' stroke-width='1.5'/%3E` +
      `%3Ccircle cx='36' cy='22' r='4.8' fill='%23dc2626' stroke='%23fde047' stroke-width='1.25'/%3E` +
      `%3Cpath d='M36 26.8V35' stroke='%23fbbf24' stroke-width='1.35'/%3E` +
      `%3Cg transform='translate(36 64) rotate(45)'%3E` +
      `%3Crect x='-21' y='-21' width='42' height='42' rx='4.5' fill='%23b91c1c' stroke='%23fbbf24' stroke-width='2.1'/%3E` +
      `%3Crect x='-16.2' y='-16.2' width='32.4' height='32.4' rx='2.2' stroke='%23fde68a' stroke-width='.95' opacity='.88'/%3E` +
      `%3C/g%3E` +
      `%3Cpath d='M28 58H44M36 52V76M29 65H43M31 71H41M31 58V71M41 58V71' stroke='%23fef08a' stroke-width='1.65' stroke-linecap='round' opacity='.96'/%3E` +
      `%3Ccircle cx='36' cy='64' r='2.3' fill='%23fffbeb'/%3E` +
      `%3Cpath d='M36 94V102' stroke='%23fbbf24' stroke-width='1.35'/%3E` +
      `%3Crect x='30.5' y='102' width='11' height='5.5' rx='2.2' fill='%23f59e0b' stroke='%23fef3c7' stroke-width='.95'/%3E` +
      `%3Cpath d='M32.5 107.5L30 135M36 107.5V140M39.5 107.5L42 135' stroke='%23ef4444' stroke-width='1.6' stroke-linecap='round'/%3E` +
      `%3Cpath d='M30 133L32.5 137M42 133L39.5 137' stroke='%23fde047' stroke-width='1.15' stroke-linecap='round'/%3E` +
      `%3Ccircle cx='12' cy='46' r='1.7' fill='%23fde047' opacity='.92'/%3E` +
      `%3Ccircle cx='60' cy='80' r='1.5' fill='%23f9a8d4' opacity='.88'/%3E` +
      `%3C/svg%3E`
    );
  }

  // Swaying miniature Bao Li Xi & golden lucky coins dangling right off the top-right Hoa Mai/Dao branch
  function buildTetHangingLixiSvg() {
    const miniLixi = (cx, yTop, s = 1) => {
      const k = (n) => Number(n).toFixed(1);
      const w = 16 * s;
      const h = 23 * s;
      const lx = cx - w / 2;
      const ly = yTop + 14;
      return (
        `%3Cline x1='${k(cx)}' y1='0' x2='${k(cx)}' y2='${k(ly)}' stroke='%23fbbf24' stroke-width='1.15'/%3E` +
        `%3Ccircle cx='${k(cx)}' cy='${k(ly + h * 0.5)}' r='${k(18 * s)}' fill='url(%23aglh)' opacity='.46'/%3E` +
        `%3Crect x='${k(lx)}' y='${k(ly)}' width='${k(w)}' height='${k(h)}' rx='2.5' fill='%23b91c1c' stroke='%23fde047' stroke-width='1.2'/%3E` +
        `%3Cpath d='M${k(lx)} ${k(ly + 4 * s)}Q${k(cx)} ${k(ly + 9.5 * s)} ${k(lx + w)} ${k(ly + 4 * s)}' fill='%23dc2626' stroke='%23fde047' stroke-width='.9'/%3E` +
        `%3Ccircle cx='${k(cx)}' cy='${k(ly + h * 0.54)}' r='${k(3.6 * s)}' fill='%23f59e0b' stroke='%23fef3c7' stroke-width='.75'/%3E` +
        `%3Crect x='${k(cx - 1.3 * s)}' y='${k(ly + h * 0.54 - 1.3 * s)}' width='${k(2.6 * s)}' height='${k(2.6 * s)}' fill='%23b91c1c'/%3E` +
        `%3Cline x1='${k(cx)}' y1='${k(ly + h)}' x2='${k(cx)}' y2='${k(ly + h + 11 * s)}' stroke='%23ef4444' stroke-width='1.2'/%3E` +
        `%3Ccircle cx='${k(cx)}' cy='${k(ly + h + 11 * s)}' r='${k(1.8 * s)}' fill='%23fde047'/%3E`
      );
    };
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 92 78' fill='none'%3E` +
      svgGlowDefs() +
      miniLixi(24, 2, 1.0) +
      `%3Cline x1='52' y1='0' x2='52' y2='22' stroke='%23fde047' stroke-width='1.1'/%3E` +
      `%3Ccircle cx='52' cy='28' r='11' fill='url(%23aglh)' opacity='.46'/%3E` +
      `%3Ccircle cx='52' cy='28' r='6.2' fill='%23f59e0b' stroke='%23fef3c7' stroke-width='1.05'/%3E` +
      `%3Crect x='49.8' y='25.8' width='4.4' height='4.4' fill='%23991b1b' stroke='%23fef3c7' stroke-width='.6'/%3E` +
      `%3Cline x1='52' y1='34.2' x2='52' y2='45' stroke='%23fde047' stroke-width='1.1'/%3E` +
      miniLixi(74, 8, 0.84) +
      `%3C/svg%3E`
    );
  }

  // Bottom-right ethereal auspicious cloud wave (May Tuong Van) + rising Hoa Dang + golden firework spark (Phao Hoa Xuan)
  function buildTetCloudSvg(p = FALLBACK_PALETTE) {
    const sc = encHex(p.secondary || '#f9a8d4');
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 116 84' fill='none'%3E` +
      svgGlowDefs() +
      `%3Ccircle cx='78' cy='26' r='22' fill='url(%23aglh)' opacity='.48'/%3E` +
      `%3Cg stroke='%23fde047' stroke-width='1.2' stroke-linecap='round' opacity='.88'%3E` +
      `%3Cpath d='M78 14V20M78 32V38M66 26H72M84 26H90M70 18L74 22M82 30L86 34M86 18L82 22M74 30L70 34'/%3E` +
      `%3C/g%3E` +
      `%3Ccircle cx='78' cy='26' r='2.4' fill='%23fffbeb'/%3E` +
      `%3Ccircle cx='44' cy='32' r='21' fill='url(%23aglh)' opacity='.56'/%3E` +
      `%3Crect x='37' y='23' width='14' height='18' rx='4.5' fill='%23fbbf24' fill-opacity='.92' stroke='%23fef9c3' stroke-width='1.1'/%3E` +
      `%3Cellipse cx='44' cy='33' rx='4.4' ry='5.4' fill='%23fffbeb' fill-opacity='.82'/%3E` +
      `%3Cpath d='M10 68Q24 48 48 56Q62 42 82 52Q98 52 106 66Q104 78 86 78H24Q8 78 10 68Z' fill='${sc}' fill-opacity='.24' stroke='%23fde68a' stroke-width='1.1' stroke-opacity='.66'/%3E` +
      `%3Cpath d='M26 70Q40 60 54 65Q68 56 84 65' stroke='%23fef3c7' stroke-width='1.0' stroke-linecap='round' opacity='.58'/%3E` +
      svgBlossom(28, 56, 3.6, '%23fde047', '%23dc2626') +
      svgBlossom(92, 62, 3.0, sc, '%23fde047') +
      `%3Cpath d='M22 28L23.2 24.8L26.4 23.6L23.2 22.4L22 19.2L20.8 22.4L17.6 23.6L20.8 24.8Z' fill='%23fef3c7' opacity='.95'/%3E` +
      `%3C/svg%3E`
    );
  }

  // Delicate small spring blossom sprig for composer left corner
  function buildTetMiniSprigSvg(p = FALLBACK_PALETTE) {
    const dao = encHex(p.secondary || '#f9a8d4');
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 46 28' fill='none'%3E` +
      `%3Cpath d='M3 25Q20 15 43 6' stroke='%2378350f' stroke-width='1.55' stroke-linecap='round' opacity='.88'/%3E` +
      svgBlossom(17, 17, 3.3, '%23fde047', '%23dc2626') +
      svgBlossom(33, 9.5, 2.9, dao, '%23fde047') +
      `%3Ccircle cx='7' cy='21' r='1.3' fill='%23fde68a'/%3E` +
      `%3C/svg%3E`
    );
  }

  // Compact festive crest next to Home greeting text with glowing lantern halo
  function buildGreetingTetSvg(p = FALLBACK_PALETTE) {
    const dao = encHex(p.secondary || '#f9a8d4');
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 32' fill='none'%3E` +
      svgGlowDefs() +
      svgLantern(16, 4, 0.78) +
      svgBlossom(41, 17, 4.5, '%23fde047', '%23dc2626') +
      svgBlossom(54, 11, 3.0, dao, '%23fde68a') +
      `%3Cpath d='M30 8.5L31 5.8L33.7 4.8L31 3.8L30 1.1L29 3.8L26.3 4.8L29 5.8Z' fill='%23fef3c7'/%3E` +
      `%3C/svg%3E`
    );
  }

  function sanitizeCssUri(raw) {
    if (typeof raw !== 'string') return '';
    const s = raw.trim();
    if (!s || !/^data:image\/(?:webp|png|jpeg|jpg|svg\+xml|gif|avif);/i.test(s)) return '';
    return s.replace(/[\r\n"\\]/g, '');
  }

  function buildSapphireCss(cfg, defaultAvatarUri = '', palette = null, themeSpec = null) {
    if (!cfg || cfg.enabled === false) return '';

    const p = { ...FALLBACK_PALETTE, ...(palette && typeof palette === 'object' ? palette : {}) };
    const ic = { ...DEFAULT_ICON_COLORS, ...(themeSpec?.iconColors || {}) };
    const ornKind = String(themeSpec?.ornamentKind || 'azure-blossom');
    const ui = cfg.ui || {};
    const wp = cfg.wallpaper || {};
    const av = cfg.avatars || {};
    const avSize = Math.min(44, Math.max(24, Number(av.sizePx) || 32));
    const avRadius = Math.min(50, Math.max(8, Number(av.radiusPct) || 50));
    const userAvatar = sanitizeCssUri(av.userDataUri) || sanitizeCssUri(defaultAvatarUri);
    const agentAvatar = sanitizeCssUri(av.agentDataUri) || sanitizeCssUri(defaultAvatarUri);
    const wpOpacity = Math.min(0.95, Math.max(0.05, Number(wp.opacity ?? 0.84)));
    const wpBlur = Math.min(24, Math.max(0, Math.round(Number(wp.blurPx ?? 0))));
    const wpDim = Math.min(0.85, Math.max(0, Number(wp.dimOverlay ?? 0.14)));
    const wpFit = wp.fit === 'contain' ? 'contain' : 'cover';
    const wpPad = wpBlur > 0 ? Math.min(48, wpBlur * 2) : 0;

    const cornerSvg = buildCornerSvg(p, ornKind);
    const ornamentSvg = buildOrnamentSvg(p, ornKind);

    const R = 'html[data-ag-sapphire="on"]:not([data-ag-cs-theme="light"])';
    const W = `${R}[data-ag-sapphire-wp="on"]:not([data-ag-sapphire-hole="1"])`;
    const NH = ':not([data-has-browser-hole="true"]):not([data-has-drawer-browser-hole="true"])';
    const CUST = '.agy-shell .flex-1.overflow-hidden.bg-background';
    const DLG = `${W} div[role="dialog"]`;
    const FRAME_GRAD = `linear-gradient(135deg,#fde68ac8,${p.secondary}a0 34%,#fb718560 60%,${p.primary}c0)`;
    const tetEnabled = ui.tetDecor !== false;
    const auraEnabled = ui.dreamyAura !== false;
    const tetBranchSvg = buildTetBranchSvg(p);
    const tetLanternSvg = buildTetLanternsSvg();
    const tetRibbonSvg = buildTetRibbonSvg();
    const tetCanopySvg = buildTetCanopySvg(p);
    const tetCanopyLanternsSvg = buildTetCanopyLanternsSvg();
    const tetCharmSvg = buildTetCharmSvg(p);
    const tetCoupletSvg = buildTetCoupletSvg();
    const tetHangingLixiSvg = buildTetHangingLixiSvg();
    const tetCloudSvg = buildTetCloudSvg(p);
    const tetMiniSprigSvg = buildTetMiniSprigSvg(p);
    const greetingTetSvg = buildGreetingTetSvg(p);
    const TB = `${R} .surface-composer>[data-ag-cs-top-toolbar="1"]`;
    const BUBBLE_BG = `linear-gradient(145deg,${p.bgCard}cc,${p.bgDeep}d9)`;
    const COMP_BG = `linear-gradient(145deg,${p.bgCard}94,${p.bgDeep}ad)`;
    const PILL_BTN = ':is(button,[role="button"],[data-testid="location-selector-trigger"],[data-testid="project-selector-trigger"],[data-testid="branch-pill-trigger"],[aria-label="Select Environment"])';

    const rules = [
      // Wallpaper layer: single GPU layer, zero blur overhead when blurPx=0, hides cleanly for full browser holes
      `#ag-sapphire-wallpaper{position:fixed;inset:0;z-index:-2;background:${p.bgDeep};pointer-events:none;overflow:hidden;contain:strict;}`,
      `#ag-sapphire-wallpaper img,#ag-sapphire-wallpaper video{position:absolute;inset:-${wpPad}px;width:calc(100% + ${wpPad * 2}px);height:calc(100% + ${wpPad * 2}px);object-fit:${wpFit};object-position:center;opacity:${wpOpacity};filter:${wpBlur > 0 ? `blur(${wpBlur}px)` : 'none'};transform:translateZ(0);display:block;pointer-events:none;user-select:none;}`,
      `#ag-sapphire-wallpaper video{z-index:1;background:transparent;}`,
      `#ag-sapphire-wallpaper .ag-sapphire-wp-dim{position:absolute;inset:0;z-index:2;background:${p.bgDeep};opacity:${wpDim};pointer-events:none;}`,
      `html:not([data-ag-sapphire-clip="1"]) body[data-has-browser-hole="true"] #ag-sapphire-wallpaper,body[data-has-drawer-browser-hole="true"] #ag-sapphire-wallpaper,html[data-ag-sapphire-hole="1"] #ag-sapphire-wallpaper{display:none!important;}`,

      // Ethereal Dreamy Aurora light-leak layer (pure radial gradients, zero blur cost, GPU opacity/transform only)
      ...(auraEnabled
        ? [
            `#ag-sapphire-aurora{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;contain:strict;}`,
            `#ag-sapphire-aurora .ag-sp-aurora-a{position:absolute;inset:-8%;background:radial-gradient(ellipse 46% 38% at 88% 12%,#fbbf2433 0%,#ef44441a 42%,transparent 74%),radial-gradient(ellipse 44% 40% at 14% 88%,${p.glow}2e 0%,${p.primary}1a 46%,transparent 76%);transform-origin:50% 50%;animation:ag-sp-aurora 14s ease-in-out infinite alternate;}`,
            `#ag-sapphire-aurora .ag-sp-aurora-b{position:absolute;inset:-6%;background:radial-gradient(ellipse 42% 34% at 22% 10%,${p.secondary}26 0%,transparent 68%),radial-gradient(ellipse 40% 34% at 84% 86%,${p.glow}24 0%,#f59e0b1a 48%,transparent 76%);transform-origin:50% 50%;animation:ag-sp-aurora 18s ease-in-out -6s infinite alternate-reverse;}`,
            `html:not([data-ag-sapphire-clip="1"]) body[data-has-browser-hole="true"] #ag-sapphire-aurora,body[data-has-drawer-browser-hole="true"] #ag-sapphire-aurora,html[data-ag-sapphire-hole="1"] #ag-sapphire-aurora{display:none!important;}`,
          ]
        : [`#ag-sapphire-aurora{display:none!important;}`]),
      `@keyframes ag-sp-aurora{from{opacity:.68;transform:translate3d(-1.5%,-1%,0) scale(1)}to{opacity:1;transform:translate3d(1.5%,1.2%,0) scale(1.045)}}`,
      `html[data-ag-sapphire-paused="1"] :is(#ag-sapphire-aurora .ag-sp-aurora-a,#ag-sapphire-aurora .ag-sp-aurora-b,[data-ag-cs-top-toolbar="1"]::after,#ag-sapphire-tet-decor .ag-sp-tet-ribbon,#ag-sapphire-tet-decor .ag-sp-tet-lanterns,#ag-sapphire-tet-decor .ag-sp-tet-hanging-lixi,#ag-sapphire-tet-decor .ag-sp-tet-couplet,#ag-sapphire-tet-decor .ag-sp-tet-cloud,#ag-sapphire-tet-decor::after){animation-play-state:paused!important;}`,

      // Global Spring Glastic palette tokens (+ Antigravity 2.41+ glass & Obsidian Prism harmony)
      `${R},${R}>body{--background:${p.bgDeep}!important;--content:${p.bgDeep}!important;--shell:${p.bgDeep}!important;--sidebar:${p.bgSidebar}!important;--card:${p.bgCard}c4!important;--card-border:${p.glow}3d!important;--border:${p.glow}2e!important;--secondary:${p.bgElevated}cf!important;--muted:${p.bgCard}b3!important;--foreground:${p.fgMain}!important;--secondary-foreground:${p.fgSub}!important;--muted-foreground:${p.fgMuted}!important;--placeholder:${p.fgPlaceholder}!important;--primary:${p.primary}!important;--primary-foreground:#f8fcff!important;--link:${p.link}!important;--focus-ring-color:${p.glow}7a!important;--bg-selection:${p.primary}45!important;--glass:${p.bgCard}b3!important;--glass-border:${p.glow}57!important;--glass-highlight:${p.sparkle}38!important;--shell-canvas:transparent!important;--ag-cs-accent:${p.glow}!important;--ag-cs-tonal-0:${p.bgDeep}!important;--ag-cs-tonal-1:${p.bgCard}!important;--ag-cs-tonal-2:${p.bgModal}!important;--ag-cs-tonal-3:${p.bgElevated}!important;--ag-cs-tonal-4:${p.bgActive}!important;--ag-cs-pill-bg:${p.bgElevated}bd!important;--ag-cs-panel-bg:${p.bgCard}c4!important;--ag-cs-popover-bg:${p.bgModal}d9!important;--ag-cs-menu-bg:${p.bgSidebar}db!important;--_di:${p.glow}!important;--_h1:${p.sparkle}!important;--_h2:${p.fgMain}!important;--_cb:${p.link}!important;--_na:${p.glow}!important;--_sb:linear-gradient(${p.glow},${p.primary})!important;--_rb:linear-gradient(${p.sparkle},${p.glow} 28%,${p.primary} 64%,${p.secondary})!important;--_rr:conic-gradient(${p.primary} 0deg,${p.glow} 140deg,${p.sparkle} 225deg,${p.secondary} 300deg,${p.primary} 360deg)!important;--_k1:${p.bgSidebar}99!important;--_k2:${p.bgElevated}c4!important;--_kb:${p.glow}45!important;--_tb:${p.bgCard}80!important;--_he:${p.bgElevated}85!important;--font-sans:"Google Sans Flex","Inter","Segoe UI Variable Text",system-ui,sans-serif!important;--font-mono:"Google Sans Code","Cascadia Code","JetBrains Mono",Consolas,ui-monospace,monospace!important;}`,
      `${R}>body{-webkit-font-smoothing:antialiased;font-optical-sizing:auto;}`,

      // Hide disabled legacy prism-glass-theme card, neutralize duplicate style clash, & disable heavy WebGL background aura/ripple
      `${R} [data-testid="prism-glass-theme-card"]{display:none!important;}`,
      `${W} :is(.ag-cs-conv-aura-host,.ag-cs-ripple-host){display:none!important;}`,
      // Antigravity 2.43.1 fix: prevent CSS text-box:trim-both + overflow-x:clip from clipping descenders (e.g. "Extra High")
      `${R} :is([data-testid="model-selector-trigger-label"],[data-testid="model-selector-effort-group"]){text-box:normal!important;line-height:1.38!important;margin-top:0!important;margin-bottom:0!important;padding-top:1px!important;padding-bottom:2px!important;overflow-y:visible!important;}`,
      `${R} [data-testid="model-selector-trigger"]{height:auto!important;min-height:28px!important;line-height:1.38!important;padding-top:2px!important;padding-bottom:2px!important;}`,
      // Upgrade Orchestrator dim silhouette glyph inside Antigravity 2.43.1 model menu
      `${R} [data-testid="model-selector-panel"] .ag-cs-model-glyph[data-brand="antigravity"]{opacity:1!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;}`,
      `${R} [data-testid="model-selector-panel"] .ag-cs-model-glyph[data-brand="antigravity"] svg.ag-spark-orbit-svg{opacity:1!important;}`,
      `${R} [data-ag-has-orch-glyph="1"] .ag-cs-model-glyph{display:none!important;}`,

      // Transparent backdrop chain when wallpaper is active (CRITICAL: beats obsidian-prism [data-ag-cs-conv-seat="1"] opaque rule!)
      `${W}>body${NH},${W} :is(.agy-shell,.agy-inset-shell,.agy-sheet,[data-main-content-body],[data-tiling-pane]>div.flex-1)${NH}{background:transparent!important;background-color:transparent!important;}`,
      `${W}[data-ag-cs-style="1"] [data-ag-cs-conv-seat="1"]${NH},${W} [data-ag-cs-conv-seat="1"]${NH}{background:transparent!important;background-color:${p.bgDeep}26!important;}`,
      `${W} .agy-sheet${NH}>div.flex-1.min-h-0.flex.flex-col,${W} .agy-sheet${NH}>div.flex-1.min-h-0.flex.flex-col>div.flex-1.min-w-0.h-full{background:transparent!important;background-color:transparent!important;}`,
      `${W} [data-testid="conversation-view"]::before{display:none!important;}`,

      // Permanent anti-duplicate Antigravity "A" logo guard (survives React re-renders)
      `${W} :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"]) svg[viewBox="0 0 180 180"]:not([data-ag-brand-custom="1"]):not([data-ag-sapphire-brand="1"]){display:none!important;}`,
    ];

    if (ui.glassShell !== false) {
      rules.push(
        // Borderless translucent Glastic header with strong text legibility
        `${W} .agy-shell>div.shrink-0:is(.bg-sidebar,.flex)${NH}{position:relative!important;z-index:90!important;background:${p.bgSidebar}5c!important;backdrop-filter:none!important;border-bottom:0!important;box-shadow:none!important;}`,
        `${W} .agy-shell>div.shrink-0:is(.bg-sidebar,.flex)${NH}>:is(div,[data-testid="title-menu-bar"],[data-testid="legacy-window-controls-reserve"]),${W} .agy-shell [data-testid="title-menu-bar"]${NH},${W} .agy-shell :is(div.absolute.right-0>div,div.absolute.left-0.top-0,[data-testid="window-controls-reserve"],[data-testid="legacy-window-controls-reserve"])${NH}{background:transparent!important;backdrop-filter:none!important;border:0!important;box-shadow:none!important;}`,
        `${W} .agy-shell [data-testid="title-menu-bar-item"]{color:${p.fgMain}!important;text-shadow:0 1px 4px #000000cc!important;transition:background-color .12s ease,color .12s ease!important;}`,
        `${W} .agy-shell [data-testid="title-menu-bar-item"]:is(:hover,.bg-secondary,[aria-expanded="true"],[data-state="open"],[data-popup-open]){background:${p.primary}40!important;color:#ffffff!important;border-color:${p.glow}66!important;}`,
        `${W} .agy-shell [class*="@container/titlebar"]${NH}{background:transparent!important;backdrop-filter:none!important;border-bottom:0!important;box-shadow:none!important;}`,
        `${W} .agy-shell [class*="@container/titlebar"] :is([data-testid="breadcrumb-segment"],[data-testid="pane-titlebar-toolbar"] :is(button,span)){color:${p.fgMain}!important;text-shadow:0 1px 5px #000000e6!important;}`,
        `${W} .agy-shell [class*="@container/titlebar"] [data-testid="pane-titlebar-toolbar"] button.border{background:${p.bgElevated}8c!important;border-color:${p.glow}59!important;}`,

        // Frosted Glastic sidebar + borderless divider + high-contrast sticky Projects bar + collapse-to-logo FX
        `${W} :is(aside,[data-testid="sidebar-split"]>div:first-child)${NH}{background:linear-gradient(180deg,${p.bgSidebar}7d,${p.bgDeep}66)!important;backdrop-filter:none!important;border-right:0!important;box-shadow:none!important;}`,
        `${W} [data-testid="sidebar-split"]>div:nth-child(2):not([data-sash-handle]){opacity:0!important;width:0!important;min-width:0!important;border:0!important;background:transparent!important;pointer-events:none!important;}`,
        `${W} [data-testid="sidebar-split"]>div:first-child .bg-sidebar:not(.surface-opaque):not(.border-menu-border):not([style*="sticky"]):not(.sticky)${NH}{background:transparent!important;backdrop-filter:none!important;border-right:0!important;box-shadow:none!important;}`,
        `${W} [data-testid="conversation-list-sidebar"] :is([style*="sticky"],.sticky).bg-sidebar${NH}{background:linear-gradient(125deg,${p.bgElevated}c4,${p.primary}9e 58%,#fbbf2440)!important;border:1px solid ${p.glow}85!important;border-radius:10px!important;box-shadow:inset 0 1px 0 ${p.sparkle}7a,0 4px 14px #00000059!important;backdrop-filter:none!important;}`,
        `${W} :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"]){transition:transform .2s cubic-bezier(.22,1,.36,1)!important;}`,
        `${W} :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"]):hover{transform:scale(1.08)!important;}`,
        `html[data-ag-sapphire-sb-collapsed="1"] :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"]) svg:not([data-ag-sapphire-brand="1"]){display:none!important;}`,
        `html[data-ag-sapphire-sb-collapsed="1"] :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"]) svg[data-ag-brand-custom="1"]{display:block!important;}`,
        `${W} :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"])+div{max-width:160px;overflow:hidden;transform-origin:0 50%;transition:max-width .22s cubic-bezier(.22,1,.36,1),opacity .16s ease,transform .22s cubic-bezier(.22,1,.36,1)!important;}`,
        `html[data-ag-sapphire-sb-collapsed="1"] :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"])+div{max-width:0!important;opacity:0!important;transform:translate3d(-10px,0,0) scale(.8)!important;pointer-events:none!important;}`,
        `html[data-ag-sapphire-sb-collapsed="1"] .agy-layout-vars{--static-cluster-width:48px!important;}`,
        `${W} .agy-shell button:not([data-sash-handle]),${W} .agy-shell [data-testid="conversation-row-sidebar"]{transition:transform .16s cubic-bezier(.22,1,.36,1),background-color .12s ease!important;}`,
        `${W} .agy-shell [data-testid="conversation-row-sidebar"]{border-radius:10px!important;contain:layout style!important;font-variant-numeric:tabular-nums;}`,
        `${W} .agy-shell button:not([data-sash-handle]):active{transform:scale(.92)!important;transition:transform 70ms ease!important;}`,
        `${W} .agy-shell button:focus{outline:none!important;}`,
        `${W} .agy-shell button:focus-visible{outline:none!important;box-shadow:0 0 0 1.5px ${p.glow}80!important;}`,
        `${W} .agy-shell [data-testid="conversation-row-sidebar"]:active{transform:scale(.985)!important;}`,
        `${W} :is(.agy-overlay,.surface-opaque,.border-menu-border,[role="menu"],[role="listbox"],body>.border-menu-border,.surface-glass,.agy-takeover-card,.agy-fastpick,.compact-tooltip,.agy-selection-pill,.agy-scroll-bottom,.agy-teammate-bubble,[data-testid="voice-live-pill"]){background:linear-gradient(155deg,${p.bgCard}db,${p.bgDeep}eb)!important;border-color:${p.glow}6b!important;box-shadow:inset 0 1px 0 ${p.sparkle}42,0 10px 26px #000000b3!important;backdrop-filter:none!important;}`,
        `${R} ::-webkit-scrollbar{width:6px;height:6px;}${R} ::-webkit-scrollbar-thumb{background:${p.glow}45;border-radius:999px;}${R} ::-webkit-scrollbar-thumb:hover{background:${p.glow}7a;}`,
        `${W} .agy-shell .bg-sidebar :is(a,span,button){text-shadow:0 1px 4px #000000f0;}`,
        `${W} .agy-shell .bg-sidebar :is([class*="group/headerbtn"],a,[data-testid="conversation-row-sidebar"]):hover{background:${p.primary}38!important;}`,
        `${W} .agy-shell [data-testid="conversation-list-sidebar"] :is([data-active="true"],.bg-sidebar-accent,.bg-accent){background:linear-gradient(90deg,${p.primary}5c,${p.glow}2e)!important;box-shadow:inset 0 0 0 1px ${p.glow}66!important;}`,
        `${W} .agy-button-custom.border.border-border{background:${p.bgElevated}8f!important;border-color:${p.glow}66!important;box-shadow:0 2px 8px #0000004d!important;}`,

        // Spring Ambient Blossom Canvas + Localized Browser-Hole Cutout + Sidebar Icon Colors + Home Studio Harmony
        `${W} [data-testid="holiday-frost-overlay"]{z-index:2!important;pointer-events:none!important;}`,
        `${W} [data-testid="holiday-snow-overlay"]{z-index:2!important;pointer-events:none!important;}`,
        `#ag-sapphire-noel-snow{position:fixed!important;inset:0!important;width:100%!important;height:100%!important;z-index:20!important;pointer-events:none!important;contain:strict!important;display:block!important;}`,
        `html:not([data-ag-sapphire-clip="1"]) body[data-has-browser-hole="true"] #ag-sapphire-noel-snow,body[data-has-drawer-browser-hole="true"] #ag-sapphire-noel-snow,html[data-ag-sapphire-hole="1"] #ag-sapphire-noel-snow{display:none!important;}`,
        `${W}[data-ag-sapphire-clip="1"] :is(body,.agy-shell,.agy-inset-shell,.agy-sheet,[data-main-content-body],[data-split-panes] [data-tiling-pane],[data-pane-id],[data-testid="builtin-browser-pane"],.browser-hole-opaque,.browser-hole-ancestor>*:not(.sticky),${CUST},.agy-sheet[data-sheet-inset] :is([data-main-content-body],[data-side-panel-body],[data-tiling-pane],[data-pane-id],[data-side-panel-strip]),.agy-inset-shell>[data-split-root]>[data-split-sash]){background:transparent!important;background-image:none!important;box-shadow:none!important;}`,
        `${W}[data-ag-sapphire-clip="1"] [data-ag-cs-conv-seat="1"]{background:transparent!important;background-color:${p.bgDeep}26!important;}`,
        `${W}[data-ag-sapphire-clip="1"] :is(.agy-shell>div.shrink-0,[data-testid="sidebar-split"]>div:first-child,[data-testid="aux-pane-split"]>div:first-child .shrink-0:first-child){background:${p.bgSidebar}66!important;backdrop-filter:none!important;border:0!important;box-shadow:none!important;}`,
        `${W}[data-ag-sapphire-clip="1"] :is([data-testid="browser-omnibox-pill"],.agy-aux-tab.bg-secondary){background:${p.bgElevated}a6!important;border:1px solid ${p.glow}52!important;box-shadow:inset 0 1px 0 ${p.sparkle}33!important;}`,
        `${W} :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"]){opacity:1!important;}`,
        `${W} :is([data-testid="new-conversation-button"],[data-testid="overview-panel-row-review"],[data-testid="overview-panel-row-browser"]) svg{color:${ic.newChat}!important;}`,
        `${W} :is([data-testid="automations-button"],[data-testid="overview-panel-row-terminal"]) svg{color:${ic.automations}!important;}`,
        `${W} :is([data-testid="plugins-button"],[data-testid="customizations-button"],[data-testid="overview-panel-row-plugins"]) svg{color:${ic.plugins}!important;}`,
        `${W} :is([data-testid="sidebar-add-project-button"],[data-testid="overview-panel-row-files"]) svg{color:${ic.addProject}!important;}`,
        `${W} [data-testid="customize-sidebar-button"] svg{color:${ic.customize}!important;}`,
        `${W} :is([data-testid="settings-button"],[data-testid="model-selector-view-usage"]) svg{color:${ic.settings}!important;}`,
        `${W} [data-testid="overview-panel"]{background:${p.bgCard}b3!important;border-color:${p.glow}52!important;box-shadow:inset 0 1px 0 ${p.sparkle}26!important;}`,
        `${W} .ag-cs-home-panel{background:radial-gradient(ellipse 88% 46% at 50% 0%,${p.glow}24,transparent 65%),radial-gradient(ellipse 56% 40% at 96% 8%,#fbbf241f,transparent 64%),linear-gradient(155deg,${p.bgCard}c7,${p.bgDeep}d4)!important;border:1px solid ${p.glow}66!important;border-radius:16px!important;box-shadow:inset 0 1px 0 ${p.sparkle}4d,0 10px 28px #00000080!important;}`,
        `${W} .ag-cs-home-panel :is(.ag-cs-home-stat,.ag-cs-quota-card){background:linear-gradient(155deg,${p.bgElevated}91,${p.bgCard}78)!important;border:1px solid ${p.glow}4d!important;box-shadow:inset 0 1px 0 ${p.sparkle}2e!important;}`,
        `${R} .ces-ag-effort-row[data-ag-orch-p] .ces-track{background:${p.bgDeep}cc!important;border-color:${p.glow}4d!important;box-shadow:inset 0 1px 4px #00000099!important;}`,
        `${R} .ces-ag-effort-row[data-ag-orch-p] .ces-fill{background:linear-gradient(90deg,${p.primary},${p.glow} 48%,${p.secondary})!important;}`,
        `${R} .ces-ag-effort-row .ces-ag-effort-value{color:${p.sparkle}!important;text-shadow:0 0 8px ${p.glow}80!important;}`,
        `${W} [data-testid="conversation-view"] [class*="bg-card/"].rounded-full{background:${p.bgElevated}b3!important;border-color:${p.glow}5c!important;color:${p.sparkle}!important;}`,

        // Automations (/sidecars) & Plugins/Customizations pages with crisp contrast over bright wallpapers
        `${W} ${CUST}${NH}{background:${p.bgDeep}54!important;background-image:none!important;}`,
        `${W} .agy-shell [data-testid="sidecars-view"]${NH}{background:radial-gradient(ellipse at 48% 36%,${p.bgDeep}80,${p.bgDeep}4d 74%)!important;background-color:transparent!important;}`,
        `${W} .agy-shell [data-testid="sidecars-view"]${NH} :is(p,h1,h2,span){text-shadow:0 1px 8px #000000fa;}`,
        `${W} ${CUST}${NH} :is(p,h1,h2,h3,span){text-shadow:0 1px 6px #000000e6;}`,
        `${W} :is(.agy-shell [data-testid="sidecars-view"],${CUST})${NH} .sticky.top-0.bg-background{background:${p.bgDeep}a6!important;border-bottom:1px solid ${p.glow}33!important;}`,
        `${W} :is(.agy-shell [data-testid="sidecars-view"],${CUST})${NH} :is(.agy-card,.agy-spotlight-card,.agy-field){background:${p.bgCard}b3!important;border-color:${p.glow}4d!important;box-shadow:inset 0 1px 0 ${p.sparkle}24!important;contain:style!important;}`,
        `${W} ${CUST}${NH} :is(.agy-card,.agy-spotlight-card):hover{background:${p.bgElevated}cc!important;border-color:${p.glow}85!important;}`,
        `${W} ${CUST}${NH} .agy-pill.active{background:${p.bgActive}d1!important;border:1px solid ${p.glow}75!important;color:${p.fgMain}!important;}`,

        // Settings modal: high-readability deep frosted Glastic glass (zero background text bleed-through!)
        `${DLG}.settings-modal-container,${DLG}[data-ag-cs-settings-dlg="1"]{background:${p.bgModal}f4!important;border:1px solid ${p.glow}66!important;box-shadow:inset 0 1px 0 ${p.sparkle}38,0 14px 32px #000000cc!important;backdrop-filter:none!important;}`,
        `${DLG} .bg-background{background:transparent!important;}`,
        `${DLG} :is([data-ag-cs-settings-nav="1"],[data-testid="settings-sidebar"],aside,nav){background:${p.bgSidebar}bf!important;border-right:1px solid ${p.glow}33!important;}`,
        `${DLG} [data-testid="settings-sidebar"] .sticky{background:${p.bgSidebar}de!important;border-bottom:1px solid ${p.glow}2e!important;}`,
        `${DLG} :is([data-ag-cs-nav-active="1"],[data-testid^="settings-nav-item-"].bg-sidebar-secondary,[aria-current="page"],[data-active="true"]){background:${p.bgActive}cf!important;box-shadow:inset 0 0 0 1px ${p.glow}99!important;}`,
        `${DLG} [data-testid^="settings-nav-item-"]:not(.bg-sidebar-secondary):hover{background:${p.primary}38!important;}`,
        `${DLG} .agy-card{background:${p.bgCard}b8!important;border-color:${p.glow}45!important;}`,
        `${DLG} :is(.agy-select-trigger,.agy-field,select,textarea,.bg-muted){background:${p.bgDeep}bd!important;border-color:${p.glow}42!important;}`,

        // Unified Spring Glastic composer frame + delicate blossom corner accents (GPU-only static glow, zero box-shadow paint lag)
        `${R} .agy-shell .surface-composer,${R} .agy-shell #antigravity\\.agentSidePanelInputBox.surface-composer{background:${FRAME_GRAD}!important;border-radius:16px!important;padding:1.5px!important;box-shadow:0 6px 20px #00000085,0 0 18px ${p.primary}47!important;position:relative!important;overflow:visible!important;}`,
        `${R} .agy-shell .surface-composer:focus-within,${R} .agy-shell #antigravity\\.agentSidePanelInputBox.surface-composer:focus-within{box-shadow:0 8px 24px #00000094,0 0 24px ${p.glow}66!important;}`,
        `${R} .agy-shell .surface-composer::before,${R} .agy-shell .surface-composer::after{content:""!important;position:absolute!important;left:4px!important;width:16px!important;height:16px!important;background:url("${cornerSvg}") 0 0/contain no-repeat!important;pointer-events:none!important;opacity:.94!important;z-index:26!important;}`,
        `${R} .agy-shell .surface-composer::before{top:3px!important;}${R} .agy-shell .surface-composer::after{bottom:3px!important;transform:scaleY(-1)!important;}`,

      // Compact Tet home composer: obsidian-prism reserves 46px (inline !important margin) above the card for pets.
      // Lift the pill row out of the frame so the frame is only the card; pills float cleanly on the wallpaper (beats .agy-home).
      `${TB},${R} .agy-home .surface-composer>[data-ag-cs-top-toolbar="1"]{position:absolute!important;left:0!important;right:0!important;bottom:calc(100% + 6px)!important;margin:0!important;padding:0!important;background:none!important;box-shadow:none!important;pointer-events:none!important;z-index:18!important;}`,
      `html[data-ag-sapphire="on"][data-ag-cs-has-crab="1"]:root .surface-composer>[data-ag-cs-top-toolbar="1"],html[data-ag-sapphire="on"][data-ag-cs-has-crab="1"]:root .agy-home .surface-composer>[data-ag-cs-top-toolbar="1"]{bottom:calc(100% - 38px)!important;}`,
      `${TB} :is(button,[role="button"],a){pointer-events:auto!important;}`,
      ...(tetEnabled
        ? [
            `${TB}::before{content:""!important;position:absolute!important;left:264px!important;top:-5px!important;width:228px!important;height:40px!important;background:url("${tetBranchSvg}") 0 0/contain no-repeat!important;pointer-events:none!important;opacity:.98!important;}`,
            `${TB}::after{content:""!important;position:absolute!important;left:498px!important;top:-5px!important;width:64px!important;height:54px!important;background:url("${tetLanternSvg}") 0 0/contain no-repeat!important;pointer-events:none!important;transform-origin:50% 0!important;animation:ag-sp-sway 5.2s ease-in-out infinite alternate!important;}`,
            // Subtle global Tet 2027 canopy: fairy-light garland, top-right Hoa Mai/Dao branch, luminous swaying lanterns, diamond couplet, Li Xi charm & rising sky lantern cloud
            `#ag-sapphire-tet-decor{position:fixed!important;inset:0!important;pointer-events:none!important;z-index:14!important;contain:layout style!important;overflow:hidden!important;}`,
            `html:not([data-ag-sapphire-clip="1"]) body[data-has-browser-hole="true"] #ag-sapphire-tet-decor,body[data-has-drawer-browser-hole="true"] #ag-sapphire-tet-decor,html[data-ag-sapphire-hole="1"] #ag-sapphire-tet-decor{display:none!important;}`,
            `#ag-sapphire-tet-decor .ag-sp-tet-ribbon{position:fixed!important;top:34px!important;left:0!important;right:0!important;height:22px!important;background:url("${tetRibbonSvg}") 50% 0/100% 22px no-repeat,linear-gradient(90deg,transparent 0%,#fbbf2455 16%,#ef444499 44%,#fde047cc 54%,#ef444499 68%,#fbbf2466 88%,transparent 100%) 0 0/100% 1.5px no-repeat!important;pointer-events:none!important;opacity:.92!important;animation:ag-sp-twinkle 4.2s ease-in-out infinite alternate!important;}`,
            `#ag-sapphire-tet-decor::before{content:""!important;position:fixed!important;top:35px!important;right:2px!important;width:310px!important;height:148px!important;background:url("${tetCanopySvg}") 100% 0/contain no-repeat!important;pointer-events:none!important;opacity:.97!important;}`,
            `#ag-sapphire-tet-decor .ag-sp-tet-lanterns{position:fixed!important;top:68px!important;right:74px!important;width:112px!important;height:98px!important;background:url("${tetCanopyLanternsSvg}") 50% 0/contain no-repeat!important;pointer-events:none!important;transform-origin:52% 0!important;opacity:.98!important;animation:ag-sp-sway 6.0s ease-in-out infinite alternate!important;}`,
            `#ag-sapphire-tet-decor .ag-sp-tet-hanging-lixi{position:fixed!important;top:68px!important;right:180px!important;width:82px!important;height:70px!important;background:url("${tetHangingLixiSvg}") 50% 0/contain no-repeat!important;pointer-events:none!important;transform-origin:50% 0!important;opacity:.96!important;animation:ag-sp-sway 4.8s ease-in-out -1.1s infinite alternate!important;}`,
            `#ag-sapphire-tet-decor .ag-sp-tet-couplet{position:fixed!important;top:120px!important;right:14px!important;width:54px!important;height:112px!important;background:url("${tetCoupletSvg}") 50% 0/contain no-repeat!important;pointer-events:none!important;transform-origin:50% 0!important;opacity:.95!important;animation:ag-sp-sway 7.4s ease-in-out -1.8s infinite alternate!important;}`,
            `#ag-sapphire-tet-decor .ag-sp-tet-cloud{position:fixed!important;right:6px!important;bottom:8px!important;width:108px!important;height:78px!important;background:url("${tetCloudSvg}") 100% 100%/contain no-repeat!important;pointer-events:none!important;opacity:.92!important;animation:ag-sp-float 7.2s ease-in-out infinite alternate!important;}`,
            `#ag-sapphire-tet-decor::after{content:""!important;position:fixed!important;left:254px!important;bottom:6px!important;width:124px!important;height:108px!important;background:url("${tetCharmSvg}") 0 100%/contain no-repeat!important;pointer-events:none!important;opacity:.98!important;transform-origin:36% 100%!important;animation:ag-sp-lixi-bob 5.4s ease-in-out infinite alternate!important;transition:left .22s cubic-bezier(.22,1,.36,1),opacity .18s ease!important;}`,
            `html[data-ag-sapphire-sb-collapsed="1"] #ag-sapphire-tet-decor::after{left:12px!important;}`,
            // Hide extra corner Tet graphics gracefully when a split browser pane covers the right edge or viewport is narrow
            `html[data-ag-sapphire-clip="1"] #ag-sapphire-tet-decor::before,html[data-ag-sapphire-clip="1"] #ag-sapphire-tet-decor .ag-sp-tet-lanterns,html[data-ag-sapphire-clip="1"] #ag-sapphire-tet-decor .ag-sp-tet-hanging-lixi,html[data-ag-sapphire-clip="1"] #ag-sapphire-tet-decor .ag-sp-tet-couplet,html[data-ag-sapphire-clip="1"] #ag-sapphire-tet-decor .ag-sp-tet-cloud{display:none!important;}`,
            `@media (max-width:1200px){#ag-sapphire-tet-decor .ag-sp-tet-couplet,#ag-sapphire-tet-decor .ag-sp-tet-cloud,#ag-sapphire-tet-decor .ag-sp-tet-hanging-lixi{opacity:0!important;}}`,
            `@media (max-width:1160px){#ag-sapphire-tet-decor::after{opacity:0!important;}}`,
            `@media (max-width:980px){#ag-sapphire-tet-decor::before{width:210px!important;height:102px!important;}#ag-sapphire-tet-decor .ag-sp-tet-lanterns{right:48px!important;top:58px!important;width:82px!important;height:72px!important;}}`,
            // Festive gold-crimson highlights on New Conversation shortcut, active row, Home Studio panel & greeting
            `${W} [data-testid="home-greeting"]{display:inline-flex!important;align-items:center!important;gap:9px!important;text-shadow:0 0 14px #fde04759,0 2px 8px #000000cc!important;}`,
            `${W} [data-testid="home-greeting"]::after{content:""!important;display:inline-block!important;width:54px!important;height:28px!important;background:url("${greetingTetSvg}") center/contain no-repeat!important;pointer-events:none!important;flex-shrink:0!important;}`,
            `${W} .ag-cs-home-panel{border-color:#fde0476b!important;box-shadow:inset 0 1px 0 #fef3c766,0 10px 28px #00000085,0 0 24px #dc262630!important;}`,
            `${W} [data-testid="new-conversation-shortcut"]{border-color:#fbbf2485!important;color:#fef08a!important;background:linear-gradient(135deg,#991b1b6b,#b453094d)!important;box-shadow:inset 0 1px 0 #fef3c74d!important;}`,
            `${W} [data-testid="conversation-list-sidebar"] :is([data-active="true"],.bg-sidebar-accent,.bg-accent){background:linear-gradient(90deg,#dc262633,${p.primary}4a 42%,${p.glow}24)!important;box-shadow:inset 2.5px 0 0 #fde047,inset 0 0 0 1px #fde04759!important;}`,
            `${W} [data-testid="conversation-list-sidebar"] :is([style*="sticky"],.sticky).bg-sidebar${NH}{position:sticky!important;border-color:#fde04799!important;box-shadow:inset 0 1px 0 #fef3c799,0 4px 16px #00000066,0 0 12px #fbbf2426!important;}`,
            `${W} [data-testid="conversation-list-sidebar"] :is([style*="sticky"],.sticky).bg-sidebar${NH}::after{content:""!important;position:absolute!important;top:-5px!important;right:34px!important;width:14px!important;height:14px!important;background:url("${cornerSvg}") 0 0/contain no-repeat!important;pointer-events:none!important;opacity:.92!important;transform:rotate(90deg)!important;}`,
            `${W} .agy-shell .surface-composer .surface-composer-card::before{content:""!important;position:absolute!important;top:-12px!important;left:42px!important;width:40px!important;height:25px!important;background:url("${tetMiniSprigSvg}") center/contain no-repeat!important;pointer-events:none!important;opacity:.94!important;z-index:22!important;}`,
            `${W} .agy-home .surface-composer .surface-composer-card::before{display:none!important;}`,
          ]
        : [`#ag-sapphire-tet-decor{display:none!important;}`]),
      '@keyframes ag-sp-sway{from{transform:rotate(-2.8deg)}to{transform:rotate(2.8deg)}}',
      '@keyframes ag-sp-float{from{transform:translate3d(0,0,0)}to{transform:translate3d(-3px,-6px,0)}}',
      '@keyframes ag-sp-twinkle{from{opacity:.76}to{opacity:1}}',
      '@keyframes ag-sp-lixi-bob{from{transform:translate3d(0,0,0) rotate(-1.4deg)}to{transform:translate3d(0,-3px,0) rotate(1.6deg)}}',
      '@media (prefers-reduced-motion:reduce){#ag-sapphire-aurora .ag-sp-aurora-a,#ag-sapphire-aurora .ag-sp-aurora-b,[data-ag-cs-top-toolbar="1"]::after,#ag-sapphire-tet-decor .ag-sp-tet-ribbon,#ag-sapphire-tet-decor .ag-sp-tet-lanterns,#ag-sapphire-tet-decor .ag-sp-tet-hanging-lixi,#ag-sapphire-tet-decor .ag-sp-tet-couplet,#ag-sapphire-tet-decor .ag-sp-tet-cloud,#ag-sapphire-tet-decor::after{animation:none!important;}}',
        `${R} .agy-shell .surface-composer>.surface-composer-card,${R} .agy-shell #antigravity\\.agentSidePanelInputBox.surface-composer>.surface-composer-card{background:${COMP_BG}!important;border:1px solid ${p.glow}4f!important;border-radius:14.5px!important;box-shadow:inset 0 1px 0 ${p.sparkle}2e!important;backdrop-filter:none!important;}`
      );
    }

    if (ui.compactPills !== false) {
      rules.push(
        `${R} .agy-shell :is(#antigravity\\.agentSidePanelInputBox,[data-testid="agent-input-box"]) [data-testid="input-box-bottom-toolbar"] ${PILL_BTN}{background:${p.bgCard}d6!important;border:1px solid ${p.glow}52!important;border-radius:9999px!important;box-shadow:inset 0 1px 0 ${p.sparkle}24,0 2px 6px #00000059!important;color:${p.fgMain}!important;height:27px!important;min-height:27px!important;padding:0 11px!important;font-size:12px!important;font-weight:500!important;transition:background-color .14s ease,border-color .14s ease!important;}`,
        `${R} .agy-shell :is(#antigravity\\.agentSidePanelInputBox,[data-testid="agent-input-box"]) [data-testid="input-box-bottom-toolbar"] ${PILL_BTN}:hover{background:${p.bgElevated}e8!important;border-color:${p.glow}b3!important;}`
      );
    }

    if (ui.glassCards !== false) {
      rules.push(
        `${R} .agy-shell [data-testid="agent-response"]{background:radial-gradient(ellipse 75% 42% at 14% 0%,${p.glow}1f,transparent 65%) padding-box,radial-gradient(ellipse 55% 36% at 92% 4%,#fbbf241a,transparent 62%) padding-box,linear-gradient(155deg,${p.bgCard}c2,${p.bgDeep}cc) padding-box,linear-gradient(135deg,#fde68aa0,${p.glow}75 42%,${p.secondary}66 74%,${p.primary}85) border-box!important;border:1px solid transparent!important;border-radius:15px!important;padding:12px 16px!important;line-height:1.62!important;box-shadow:inset 0 1px 0 ${p.sparkle}38,0 6px 20px #0000005e!important;box-sizing:border-box!important;overflow:hidden!important;contain:style!important;}`,
        `${R} .agy-shell [data-testid="step-plan"]{background:linear-gradient(155deg,${p.bgCard}ad,${p.bgDeep}c2)!important;border:1px solid ${p.glow}59!important;box-shadow:inset 0 1px 0 ${p.sparkle}38,0 6px 18px #00000059!important;backdrop-filter:none!important;}`,
        `${R} .agy-shell [data-testid="changed-files-card"]{background:${p.bgCard}9e!important;border:1px solid ${p.glow}47!important;box-shadow:inset 0 1px 0 ${p.sparkle}24!important;}`,
        `${R} .agy-shell [data-testid="agent-response"] :is(h1,h2,h3){font-weight:650!important;letter-spacing:-.015em!important;color:${p.sparkle}!important;}`,
        `${R} .agy-shell [data-testid="agent-response"] :not(pre)>code{font-family:var(--font-mono)!important;background:${p.primary}24!important;border:1px solid ${p.glow}3d!important;border-radius:5px!important;padding:1px 5px!important;color:${p.sparkle}!important;font-size:.9em!important;}`,
        `${R} .agy-shell [data-testid="agent-response"] :is(.md-table-bleed,.md-table-host){width:100%!important;min-width:0!important;max-width:100%!important;margin-inline:0!important;left:auto!important;right:auto!important;transform:none!important;}`,
        `${R} .agy-shell [data-testid="agent-response"] :is(.md-table-scroll,.md-math-display,.katex-display){display:block!important;width:100%!important;min-width:0!important;max-width:100%!important;overflow-x:auto!important;overflow-y:hidden!important;}`,
        `${R}>body:not([data-has-browser-hole="true"]) .agy-shell [data-side-panel-body="true"]:not([data-has-browser-hole="true"]){background:${p.bgDeep}b8!important;border-left:1px solid ${p.glow}45!important;}`
      );
    }

    if (ui.doubleBubble !== false) {
      rules.push(
        `${R} .agy-shell .group\\/user-input-step{padding-top:16px!important;}`,
        `${R} .agy-shell .agy-user-bubble-frame{position:relative!important;overflow:visible!important;padding:1.5px!important;border-radius:14px!important;background:${FRAME_GRAD}!important;box-shadow:0 4px 12px #0000006e,0 0 10px ${p.primary}38!important;}`,
        `${R} .agy-shell .agy-user-bubble-frame::before{content:""!important;position:absolute!important;top:-14px!important;right:12px!important;width:88px!important;height:26px!important;background:url("${ornamentSvg}") center/contain no-repeat!important;pointer-events:none!important;z-index:25!important;}`,
        `${R} .agy-shell .agy-user-bubble-frame::after{content:""!important;position:absolute!important;top:3px!important;left:3px!important;width:16px!important;height:16px!important;background:url("${cornerSvg}") 0 0/contain no-repeat!important;pointer-events:none!important;opacity:.9!important;z-index:24!important;}`,
        `${R} .agy-shell :is([data-testid="user-message-bubble"],.agy-user-bubble){border-radius:12.5px!important;background:${BUBBLE_BG}!important;border:1px solid ${p.glow}38!important;box-shadow:inset 0 1px 0 ${p.sparkle}1f!important;color:${p.fgMain}!important;overflow:visible!important;}`
      );
    }

    if (av.enabled !== false && (userAvatar || agentAvatar)) {
      if (userAvatar) {
        rules.push(
          `${R} .agy-shell [data-testid="user-message"]{position:relative!important;padding-right:${avSize + 14}px!important;}`,
          `${R} .agy-shell [data-testid="user-message"]::after{content:""!important;position:absolute!important;right:0!important;bottom:28px!important;z-index:3!important;width:${avSize}px!important;height:${avSize}px!important;border-radius:${avRadius}%!important;background:${p.bgCard}eb url("${userAvatar}") center/cover!important;border:1.5px solid ${p.glow}!important;box-shadow:0 2px 10px #00000073,0 0 10px ${p.glow}66!important;pointer-events:none!important;}`
        );
      }
      if (agentAvatar) {
        rules.push(
          `${R} .agy-shell [data-testid="agent-response"]{position:relative!important;padding-left:${avSize + 26}px!important;min-height:${avSize + 24}px!important;}`,
          `${R} .agy-shell [data-testid="agent-response"]::before{content:""!important;position:absolute!important;top:12px!important;left:12px!important;z-index:3!important;width:${avSize}px!important;height:${avSize}px!important;border-radius:${avRadius}%!important;background:${p.bgCard}eb url("${agentAvatar}") center/cover!important;border:1.5px solid ${p.secondary}!important;box-shadow:0 2px 10px #00000073,0 0 10px ${p.secondary}59!important;pointer-events:none!important;}`
        );
      }
    }

    // Single crisp multi-color model glyphs
    rules.push(
      `${R} [data-ag-has-glyph="1"] :is(img[data-testid="model-selector-icon"],span[data-icon]:not(.ag-sapphire-model-glyph),svg[data-icon]){display:none!important;}`,
      `.ag-sapphire-model-glyph{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;flex-shrink:0;margin-right:3px;}`,
      `.ag-sapphire-model-glyph svg{display:block;width:100%;height:100%;}`,
      `.ag-sapphire-model-glyph[data-panel-row="1"]{width:15px;height:15px;margin-right:4px;opacity:.96;transition:transform .12s ease,opacity .12s ease;}`,
      `:is([data-testid="model-selector-panel"] [role="menuitem"],[data-testid="model-selector-panel"] [role="option"],[data-testid="model-selector-panel"] button):is([data-selected="true"],[data-ces-model-selected="true"],[aria-checked="true"],:hover) .ag-sapphire-model-glyph{opacity:1;transform:scale(1.07);}`
    );

    // Compact standalone mascot fallback & clean Spring Studio card inside Settings -> Appearance
    rules.push(
      `.ag-sapphire-mascot-host{position:absolute;right:12px;bottom:calc(100% - 4px);width:96px;height:68px;pointer-events:auto;cursor:pointer;z-index:30;contain:strict;transition:transform .18s ease;}`,
      `.ag-sapphire-mascot-host:hover{transform:translateY(-2px) scale(1.04);}`,
      `.ag-sapphire-mascot-host canvas{width:96px;height:68px;display:block;image-rendering:pixelated;}`,
      `#ag-sapphire-settings-card{display:flex;flex-direction:column;gap:10px;padding:14px 16px;margin-top:12px;border-radius:12px;border:1px solid transparent;background:radial-gradient(ellipse 80% 45% at 88% 0%,#fbbf241f,transparent 62%) padding-box,linear-gradient(155deg,${p.bgCard}de,${p.bgDeep}eb) padding-box,linear-gradient(135deg,#fde0478c,${p.glow}66 48%,${p.secondary}59) border-box;color:${p.fgMain};font-size:12px;box-shadow:inset 0 1px 0 ${p.sparkle}3d,0 8px 22px #00000052;}`,
      `.ag-sp-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}`,
      `.ag-sp-group{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}`,
      `.ag-sp-title{font-weight:650;font-size:13.5px;color:${p.fgMain};}`,
      `.ag-sp-sub{font-size:11px;color:${p.fgMuted};}`,
      `.ag-sp-section-lbl{font-size:11px;font-weight:650;letter-spacing:.03em;text-transform:uppercase;color:${p.glow};margin-top:2px;}`,
      `.ag-sp-badge{display:inline-flex;align-items:center;padding:2px 9px;border-radius:999px;background:${p.primary}38;border:1px solid ${p.glow}66;color:${p.sparkle};font-size:10.5px;font-weight:600;}`,
      `.ag-sp-theme-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%;max-height:232px;overflow-y:auto;padding-right:4px;}`,
      `.ag-sp-theme-card{position:relative;appearance:none;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;height:68px;padding:6px 8px;border-radius:9px;border:1px solid ${p.glow}45;background-color:${p.bgCard};background-size:cover;background-position:center;color:#f8fafc;cursor:pointer;overflow:hidden;text-align:left;transition:transform .14s ease,border-color .14s ease,box-shadow .14s ease;}`,
      `.ag-sp-theme-card::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#02061414 8%,#020614e3 92%);pointer-events:none;}`,
      `.ag-sp-theme-card:hover{transform:translateY(-2px);border-color:${p.glow}b8;}`,
      `.ag-sp-theme-card[data-active="1"]{border:1.5px solid ${p.sparkle};box-shadow:0 0 0 1px ${p.glow}a8,0 4px 12px ${p.primary}5c;}`,
      `.ag-sp-theme-meta{position:relative;z-index:1;display:flex;flex-direction:column;gap:2px;width:100%;}`,
      `.ag-sp-theme-name{font-size:10.8px;font-weight:650;line-height:1.15;color:#ffffff;text-shadow:0 1px 4px #000000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}`,
      `.ag-sp-theme-dots{display:flex;align-items:center;gap:3px;}`,
      `.ag-sp-theme-dot{width:7px;height:7px;border-radius:999px;border:1px solid #ffffff85;}`,
      `.ag-sp-live-badge{position:absolute;top:5px;right:5px;z-index:2;padding:1px 6px;border-radius:999px;background:#dc2626e6;border:1px solid #fde047cc;color:#fffbeb;font-size:9px;font-weight:700;letter-spacing:.05em;line-height:1.3;box-shadow:0 2px 6px #00000080;}`,
      `.ag-sp-btn{appearance:none;border:1px solid ${p.glow}4d;background:${p.bgElevated}d6;color:${p.fgMain};border-radius:7px;padding:4px 10px;font-size:11.5px;cursor:pointer;transition:background-color .12s ease,border-color .12s ease;}`,
      `.ag-sp-btn:hover{background:${p.bgActive}eb;border-color:${p.glow}99;}`,
      `.ag-sp-btn[data-active="1"]{background:${p.bgActive}f2;border-color:${p.glow}cc;font-weight:600;box-shadow:0 0 8px ${p.primary}45;}`,
      `.ag-sp-swatch{display:inline-block;width:12px;height:12px;border-radius:999px;border:1px solid ${p.sparkle}80;vertical-align:middle;}`,
      `.ag-sp-av-prev{width:24px;height:24px;border:1.5px solid ${p.glow}80;background-size:cover;background-position:center;flex-shrink:0;}`,
      `.ag-sp-range{width:92px;accent-color:${p.primary};cursor:pointer;}`,
      `.ag-sp-color{width:28px;height:24px;padding:0;border:1px solid ${p.glow}66;border-radius:6px;background:transparent;cursor:pointer;}`
    );

    return rules.join('\n');
  }

  return {
    buildSapphireCss,
    buildCornerSvg,
    buildOrnamentSvg,
    buildTetCanopySvg,
    buildTetCharmSvg,
    buildTetCoupletSvg,
    buildTetRibbonSvg,
    buildTetHangingLixiSvg,
    buildTetCloudSvg,
    buildGreetingTetSvg,
    FALLBACK_PALETTE,
  };
});
