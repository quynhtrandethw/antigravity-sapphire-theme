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
      `%3Cellipse cx='${k(x)}' cy='${k(y + 10.5 * s)}' rx='${k(13.5 * s)}' ry='${k(13.5 * s)}' fill='%23f59e0b' fill-opacity='.14'/%3E` +
      `%3Crect x='${k(x - 3.8 * s)}' y='${k(y)}' width='${k(7.6 * s)}' height='${k(2.4 * s)}' rx='1' fill='${rim}'/%3E` +
      `%3Cellipse cx='${k(x)}' cy='${k(y + 10.5 * s)}' rx='${k(9.2 * s)}' ry='${k(9.0 * s)}' fill='${body}' stroke='${rim}' stroke-width='1.15'/%3E` +
      `%3Cellipse cx='${k(x)}' cy='${k(y + 10.5 * s)}' rx='${k(5.6 * s)}' ry='${k(8.6 * s)}' stroke='%23fde68a' stroke-width='.75' opacity='.62'/%3E` +
      `%3Cpath d='M${k(x)} ${k(y + 2 * s)}V${k(y + 19 * s)}' stroke='%23fde68a' stroke-width='.75' opacity='.62'/%3E` +
      `%3Cpath d='M${k(x)} ${k(y + 7 * s)}L${k(x + 3.2 * s)} ${k(y + 10.5 * s)}L${k(x)} ${k(y + 14 * s)}L${k(x - 3.2 * s)} ${k(y + 10.5 * s)}Z' fill='%23fde68a' fill-opacity='.82'/%3E` +
      `%3Crect x='${k(x - 3.6 * s)}' y='${k(y + 18.6 * s)}' width='${k(7.2 * s)}' height='${k(2.3 * s)}' rx='1' fill='${rim}'/%3E` +
      `%3Cpath d='M${k(x)} ${k(y + 20.9 * s)}V${k(y + 27.5 * s)}M${k(x - 1.8 * s)} ${k(y + 25.2 * s)}L${k(x - 2.6 * s)} ${k(y + 29 * s)}M${k(x + 1.8 * s)} ${k(y + 25.2 * s)}L${k(x + 2.6 * s)} ${k(y + 29 * s)}' stroke='${rim}' stroke-width='1.15' stroke-linecap='round'/%3E` +
      `%3Ccircle cx='${k(x)}' cy='${k(y + 22.8 * s)}' r='${k(1.5 * s)}' fill='%23ef4444' stroke='${rim}' stroke-width='.7'/%3E`
    );
  }

  // Tet band ornaments for the home composer floating toolbar: curved Hoa Mai & Hoa Dao branch + two swaying red-gold lanterns
  function buildTetBranchSvg(p = FALLBACK_PALETTE) {
    const dao = encHex(p.secondary || '#f9a8d4');
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 44' fill='none'%3E` +
      `%3Cpath d='M2 37C38 30 74 39 116 26S186 14 238 20' stroke='%2392400e' stroke-width='2.4' stroke-linecap='round'/%3E` +
      `%3Cpath d='M2 37C38 30 74 39 116 26S186 14 238 20' stroke='%23d97706' stroke-width='1.0' stroke-linecap='round' opacity='.65'/%3E` +
      `%3Cpath d='M58 34L67 20M118 26L131 10M170 18L180 31M208 18L218 8' stroke='%2392400e' stroke-width='1.5' stroke-linecap='round'/%3E` +
      svgBlossom(26, 33, 3.0, dao, '%23fde68a') +
      svgBlossom(67, 17, 4.1, '%23fde047', '%23f97316') +
      svgBlossom(131, 8, 4.4, dao, '%23fde047') +
      svgBlossom(180, 32, 3.8, '%23fde047', '%23ef4444') +
      svgBlossom(218, 6, 3.3, '%23facc15', '%23ea580c') +
      `%3Cpath d='M94 31C96 26 102 24 106 27C102 31 97 32 94 31Z' fill='%2334d399' fill-opacity='.78'/%3E` +
      `%3Cpath d='M148 20C151 15 157 14 161 17C157 21 152 21 148 20Z' fill='%234ade80' fill-opacity='.75'/%3E` +
      `%3Ccircle cx='96' cy='23' r='1.7' fill='%23fbbf24'/%3E%3Ccircle cx='197' cy='23' r='1.6' fill='%23fde68a'/%3E` +
      `%3Cpath d='M45 20L46 17L49 16L46 15L45 12L44 15L41 16L44 17Z' fill='%23fef3c7' opacity='.9'/%3E%3C/svg%3E`
    );
  }

  function buildTetLanternsSvg() {
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 74 64' fill='none'%3E` +
      svgLantern(19, 6, 1.0) +
      svgLantern(53, 14, 0.8) +
      `%3C/svg%3E`
    );
  }

  // Top-right sweeping Hoa Dao & Hoa Mai corner branch (static, sits right below window controls)
  function buildTetCanopySvg(p = FALLBACK_PALETTE) {
    const dao = encHex(p.secondary || '#f9a8d4');
    const gl = encHex(p.glow || '#67e8f9');
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 156' fill='none'%3E` +
      `%3Cpath d='M322 14C276 22 232 42 184 36S100 44 50 62' stroke='%2378350f' stroke-width='4.2' stroke-linecap='round' opacity='.92'/%3E` +
      `%3Cpath d='M322 14C276 22 232 42 184 36S100 44 50 62' stroke='%23f59e0b' stroke-width='1.1' stroke-linecap='round' opacity='.45'/%3E` +
      `%3Cpath d='M256 26C240 50 222 68 192 84M178 36C156 54 134 62 108 66M288 20C276 48 272 70 264 96M120 44C102 30 84 24 68 22' stroke='%2378350f' stroke-width='2.1' stroke-linecap='round' opacity='.88'/%3E` +
      `%3Cpath d='M232 44C239 39 246 42 248 48C241 51 235 49 232 44Z' fill='%2334d399' fill-opacity='.66'/%3E` +
      `%3Cpath d='M160 46C165 54 159 61 152 62C152 54 155 49 160 46Z' fill='%234ade80' fill-opacity='.62'/%3E` +
      `%3Cpath d='M92 48C98 43 105 45 107 51C100 54 94 52 92 48Z' fill='%2334d399' fill-opacity='.6'/%3E` +
      svgBlossom(294, 18, 6.2, dao, '%23fde047') +
      svgBlossom(252, 24, 5.4, '%23fde047', '%23dc2626') +
      svgBlossom(222, 46, 5.8, dao, '%23fef08a') +
      svgBlossom(192, 82, 4.9, '%23fde047', '%23ea580c') +
      svgBlossom(180, 35, 5.2, '%23fda4af', '%23fde047') +
      svgBlossom(138, 56, 4.8, '%23fde047', '%23dc2626') +
      svgBlossom(106, 66, 4.4, dao, '%23fde68a') +
      svgBlossom(64, 58, 4.6, '%23fde047', '%23f97316') +
      svgBlossom(74, 24, 3.8, dao, '%23fde68a') +
      svgBlossom(268, 68, 4.6, '%23fda4af', '%23fde047') +
      `%3Ccircle cx='118' cy='88' r='2.1' fill='%23fde047' opacity='.78'/%3E` +
      `%3Ccircle cx='164' cy='96' r='1.7' fill='${dao}' opacity='.82'/%3E` +
      `%3Ccircle cx='242' cy='94' r='1.9' fill='%23fde68a' opacity='.76'/%3E` +
      `%3Cpath d='M148 16L149.8 11.2L154.6 9.4L149.8 7.6L148 2.8L146.2 7.6L141.4 9.4L146.2 11.2Z' fill='%23fef3c7' opacity='.88'/%3E` +
      `%3Cpath d='M42 42L43.4 38.6L46.8 37.2L43.4 35.8L42 32.4L40.6 35.8L37.2 37.2L40.6 38.6Z' fill='${gl}' opacity='.82'/%3E` +
      `%3C/svg%3E`
    );
  }

  // Ornate swaying lantern pair anchored beneath the top-right branch
  function buildTetCanopyLanternsSvg() {
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 118 96' fill='none'%3E` +
      svgLantern(32, 18, 1.15) +
      svgLantern(88, 6, 0.96, '%23e11d48', '%23fde047') +
      `%3C/svg%3E`
    );
  }

  // Bottom-left double lucky Li Xi red envelopes + golden coin + spring Hoa Mai & Hoa Dao sprig
  function buildTetCharmSvg(p = FALLBACK_PALETTE) {
    const dao = encHex(p.secondary || '#f9a8d4');
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 136 122' fill='none'%3E` +
      `%3Cpath d='M6 114C28 96 52 68 88 46M28 100C52 96 74 90 100 78' stroke='%2392400e' stroke-width='2.2' stroke-linecap='round' opacity='.86'/%3E` +
      `%3Cg transform='translate(50 40) rotate(11)'%3E` +
      `%3Crect x='0' y='0' width='40' height='56' rx='5.5' fill='%23991b1b' stroke='%23fde047' stroke-width='1.5'/%3E` +
      `%3Cpath d='M0 9C9 21 31 21 40 9' fill='%23dc2626' stroke='%23fde047' stroke-width='1.1'/%3E` +
      `%3Ccircle cx='20' cy='28' r='7.5' fill='%23f59e0b' stroke='%23fef3c7' stroke-width='1'/%3E` +
      `%3Crect x='17' y='25' width='6' height='6' rx='.8' fill='%23991b1b' stroke='%23fef3c7' stroke-width='.7'/%3E` +
      `%3C/g%3E` +
      `%3Cg transform='translate(20 30) rotate(-10)'%3E` +
      `%3Crect x='0' y='0' width='46' height='64' rx='6' fill='%23b91c1c' stroke='%23fbbf24' stroke-width='1.9'/%3E` +
      `%3Cpath d='M0 10C10 24 36 24 46 10' fill='%23dc2626' stroke='%23fde047' stroke-width='1.35'/%3E` +
      `%3Crect x='4' y='4' width='38' height='56' rx='3.5' stroke='%23fde68a' stroke-width='.75' opacity='.6'/%3E` +
      `%3Ccircle cx='23' cy='31' r='10.5' fill='%23f59e0b' stroke='%23fef3c7' stroke-width='1.3'/%3E` +
      `%3Crect x='19' y='27' width='8' height='8' rx='1' fill='%23b91c1c' stroke='%23fef3c7' stroke-width='.9'/%3E` +
      `%3Cpath d='M13 51Q23 47 33 51' stroke='%23fde68a' stroke-width='1.15' stroke-linecap='round' opacity='.9'/%3E` +
      `%3C/g%3E` +
      svgBlossom(84, 42, 5.2, '%23fde047', '%23dc2626') +
      svgBlossom(104, 72, 4.7, dao, '%23fde047') +
      svgBlossom(24, 98, 4.4, '%23fde047', '%23ea580c') +
      svgBlossom(64, 24, 3.6, dao, '%23fde68a') +
      `%3Cpath d='M62 60C68 55 74 57 76 63C69 66 64 64 62 60Z' fill='%2334d399' fill-opacity='.75'/%3E` +
      `%3Cpath d='M104 26L105.6 22L109.6 20.4L105.6 18.8L104 14.8L102.4 18.8L98.4 20.4L102.4 22Z' fill='%23fef3c7' opacity='.92'/%3E` +
      `%3Ccircle cx='116' cy='52' r='2' fill='%23fde047' opacity='.88'/%3E` +
      `%3C/svg%3E`
    );
  }

  // Hanging red-gold auspicious Tet diamond tassel medallion (Cau Doi inspired, pure geometric ASCII SVG)
  function buildTetCoupletSvg() {
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 136' fill='none'%3E` +
      `%3Cpath d='M32 0V20' stroke='%23fbbf24' stroke-width='1.4'/%3E` +
      `%3Ccircle cx='32' cy='22' r='4.5' fill='%23dc2626' stroke='%23fde047' stroke-width='1.2'/%3E` +
      `%3Cpath d='M32 26V34' stroke='%23fbbf24' stroke-width='1.3'/%3E` +
      `%3Cg transform='translate(32 62) rotate(45)'%3E` +
      `%3Crect x='-20' y='-20' width='40' height='40' rx='4' fill='%23b91c1c' stroke='%23fbbf24' stroke-width='2'/%3E` +
      `%3Crect x='-15.5' y='-15.5' width='31' height='31' rx='2' stroke='%23fde68a' stroke-width='.9' opacity='.82'/%3E` +
      `%3C/g%3E` +
      // Stylized geometric prosperity knot inside the diamond
      `%3Cpath d='M24 56H40M32 50V74M25 63H39M27 69H37M27 56V69M37 56V69' stroke='%23fde68a' stroke-width='1.6' stroke-linecap='round' opacity='.94'/%3E` +
      `%3Ccircle cx='32' cy='62' r='2.1' fill='%23fef3c7'/%3E` +
      `%3Cpath d='M32 90V98' stroke='%23fbbf24' stroke-width='1.3'/%3E` +
      `%3Crect x='27' y='98' width='10' height='5' rx='2' fill='%23f59e0b' stroke='%23fef3c7' stroke-width='.9'/%3E` +
      `%3Cpath d='M29 103L27 128M32 103V132M35 103L37 128' stroke='%23ef4444' stroke-width='1.5' stroke-linecap='round'/%3E` +
      `%3Cpath d='M27 126L29 130M35 126L37 130' stroke='%23fde047' stroke-width='1.1' stroke-linecap='round'/%3E` +
      `%3Ccircle cx='12' cy='46' r='1.6' fill='%23fde047' opacity='.86'/%3E` +
      `%3Ccircle cx='52' cy='76' r='1.4' fill='%23f9a8d4' opacity='.84'/%3E` +
      `%3C/svg%3E`
    );
  }

  // Delicate small spring blossom sprig for composer right corner & sidebar header accent
  function buildTetMiniSprigSvg(p = FALLBACK_PALETTE) {
    const dao = encHex(p.secondary || '#f9a8d4');
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 42 28' fill='none'%3E` +
      `%3Cpath d='M3 25Q19 16 39 7' stroke='%2392400e' stroke-width='1.4' stroke-linecap='round' opacity='.86'/%3E` +
      svgBlossom(16, 17, 3.1, '%23fde047', '%23dc2626') +
      svgBlossom(30, 10, 2.7, dao, '%23fde047') +
      `%3Ccircle cx='7' cy='21' r='1.2' fill='%23fde68a'/%3E` +
      `%3C/svg%3E`
    );
  }

  // Compact festive crest next to Home greeting text
  function buildGreetingTetSvg(p = FALLBACK_PALETTE) {
    const dao = encHex(p.secondary || '#f9a8d4');
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 58 30' fill='none'%3E` +
      svgLantern(15, 3, 0.72) +
      svgBlossom(38, 16, 4.2, '%23fde047', '%23dc2626') +
      svgBlossom(50, 11, 2.7, dao, '%23fde68a') +
      `%3Cpath d='M28 8L28.8 5.8L31 5L28.8 4.2L28 2L27.2 4.2L25 5L27.2 5.8Z' fill='%23fef3c7'/%3E` +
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
    const tetBranchSvg = buildTetBranchSvg(p);
    const tetLanternSvg = buildTetLanternsSvg();
    const tetCanopySvg = buildTetCanopySvg(p);
    const tetCanopyLanternsSvg = buildTetCanopyLanternsSvg();
    const tetCharmSvg = buildTetCharmSvg(p);
    const tetCoupletSvg = buildTetCoupletSvg();
    const tetMiniSprigSvg = buildTetMiniSprigSvg(p);
    const greetingTetSvg = buildGreetingTetSvg(p);
    const TB = `${R} .surface-composer>[data-ag-cs-top-toolbar="1"]`;
    const BUBBLE_BG = `linear-gradient(145deg,${p.bgCard}cc,${p.bgDeep}d9)`;
    const COMP_BG = `linear-gradient(145deg,${p.bgCard}94,${p.bgDeep}ad)`;
    const PILL_BTN = ':is(button,[role="button"],[data-testid="location-selector-trigger"],[data-testid="project-selector-trigger"],[data-testid="branch-pill-trigger"],[aria-label="Select Environment"])';

    const rules = [
      // Wallpaper layer: single GPU layer, zero blur overhead when blurPx=0, hides cleanly for full browser holes
      `#ag-sapphire-wallpaper{position:fixed;inset:0;z-index:-1;background:${p.bgDeep};pointer-events:none;overflow:hidden;contain:strict;}`,
      `#ag-sapphire-wallpaper img,#ag-sapphire-wallpaper video{position:absolute;inset:-${wpPad}px;width:calc(100% + ${wpPad * 2}px);height:calc(100% + ${wpPad * 2}px);object-fit:${wpFit};object-position:center;opacity:${wpOpacity};filter:${wpBlur > 0 ? `blur(${wpBlur}px)` : 'none'};transform:translateZ(0);display:block;pointer-events:none;user-select:none;}`,
      `#ag-sapphire-wallpaper video{z-index:1;background:transparent;}`,
      `#ag-sapphire-wallpaper .ag-sapphire-wp-dim{position:absolute;inset:0;z-index:2;background:${p.bgDeep};opacity:${wpDim};pointer-events:none;}`,
      `html:not([data-ag-sapphire-clip="1"]) body[data-has-browser-hole="true"] #ag-sapphire-wallpaper,body[data-has-drawer-browser-hole="true"] #ag-sapphire-wallpaper,html[data-ag-sapphire-hole="1"] #ag-sapphire-wallpaper{display:none!important;}`,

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
        `${W} [data-testid="conversation-list-sidebar"] :is([style*="sticky"],.sticky).bg-sidebar${NH}{background:linear-gradient(125deg,${p.bgElevated}ff,${p.primary}ff)!important;border:1px solid ${p.glow}7a!important;border-radius:9px!important;box-shadow:inset 0 1px 0 ${p.sparkle}6b,0 4px 12px #0000004d!important;backdrop-filter:none!important;}`,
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
        `${W} .ag-cs-home-panel{background:linear-gradient(145deg,${p.bgCard}bd,${p.bgDeep}cc)!important;border:1px solid ${p.glow}57!important;box-shadow:inset 0 1px 0 ${p.sparkle}33,0 8px 22px #00000075!important;}`,
        `${W} .ag-cs-home-panel :is(.ag-cs-home-stat,.ag-cs-quota-card){background:${p.bgElevated}85!important;border-color:${p.glow}45!important;}`,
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

        // Unified Spring Glastic composer frame + delicate blossom corner accents
        `${R} .agy-shell .surface-composer,${R} .agy-shell #antigravity\\.agentSidePanelInputBox.surface-composer{background:${FRAME_GRAD}!important;border-radius:16px!important;padding:1.5px!important;box-shadow:0 4px 16px #00000080,0 0 12px ${p.primary}40!important;position:relative!important;overflow:visible!important;transition:box-shadow .2s ease!important;}`,
        `${R} .agy-shell .surface-composer:focus-within,${R} .agy-shell #antigravity\\.agentSidePanelInputBox.surface-composer:focus-within{box-shadow:0 6px 20px #0000008c,0 0 18px ${p.glow}5c!important;}`,
        `${R} .agy-shell .surface-composer::before,${R} .agy-shell .surface-composer::after{content:""!important;position:absolute!important;left:4px!important;width:16px!important;height:16px!important;background:url("${cornerSvg}") 0 0/contain no-repeat!important;pointer-events:none!important;opacity:.94!important;z-index:26!important;}`,
        `${R} .agy-shell .surface-composer::before{top:3px!important;}${R} .agy-shell .surface-composer::after{bottom:3px!important;transform:scaleY(-1)!important;}`,

      // Compact Tet home composer: obsidian-prism reserves 46px (inline !important margin) above the card for pets.
      // Lift the pill row out of the frame so the frame is only the card; pills float cleanly on the wallpaper (beats .agy-home).
      `${TB},${R} .agy-home .surface-composer>[data-ag-cs-top-toolbar="1"]{position:absolute!important;left:0!important;right:0!important;bottom:calc(100% + 6px)!important;margin:0!important;padding:0!important;background:none!important;box-shadow:none!important;pointer-events:none!important;z-index:18!important;}`,
      `html[data-ag-sapphire="on"][data-ag-cs-has-crab="1"]:root .surface-composer>[data-ag-cs-top-toolbar="1"],html[data-ag-sapphire="on"][data-ag-cs-has-crab="1"]:root .agy-home .surface-composer>[data-ag-cs-top-toolbar="1"]{bottom:calc(100% - 38px)!important;}`,
      `${TB} :is(button,[role="button"],a){pointer-events:auto!important;}`,
      ...(tetEnabled
        ? [
            `${TB}::before{content:""!important;position:absolute!important;left:272px!important;top:-4px!important;width:205px!important;height:38px!important;background:url("${tetBranchSvg}") 0 0/contain no-repeat!important;pointer-events:none!important;opacity:.96!important;}`,
            `${TB}::after{content:""!important;position:absolute!important;left:486px!important;top:-4px!important;width:58px!important;height:50px!important;background:url("${tetLanternSvg}") 0 0/contain no-repeat!important;pointer-events:none!important;transform-origin:50% 0!important;animation:ag-sp-sway 5.2s ease-in-out infinite alternate!important;}`,
            // Subtle global Tet corner canopy (top-right Hoa Mai/Dao branch + swaying lanterns + diamond couplet) & bottom-left double Li Xi charm
            `#ag-sapphire-tet-decor{position:fixed!important;inset:0!important;pointer-events:none!important;z-index:14!important;contain:layout style!important;overflow:hidden!important;}`,
            `html:not([data-ag-sapphire-clip="1"]) body[data-has-browser-hole="true"] #ag-sapphire-tet-decor,body[data-has-drawer-browser-hole="true"] #ag-sapphire-tet-decor,html[data-ag-sapphire-hole="1"] #ag-sapphire-tet-decor{display:none!important;}`,
            `#ag-sapphire-tet-decor .ag-sp-tet-ribbon{position:fixed!important;top:35px!important;left:0!important;right:0!important;height:1.5px!important;background:linear-gradient(90deg,transparent 0%,#fbbf2440 16%,#ef444485 44%,#fde047b3 54%,#ef444485 68%,#fbbf2455 88%,transparent 100%)!important;pointer-events:none!important;opacity:.82!important;}`,
            `#ag-sapphire-tet-decor::before{content:""!important;position:fixed!important;top:36px!important;right:4px!important;width:276px!important;height:134px!important;background:url("${tetCanopySvg}") 100% 0/contain no-repeat!important;pointer-events:none!important;opacity:.94!important;}`,
            `#ag-sapphire-tet-decor .ag-sp-tet-lanterns{position:fixed!important;top:64px!important;right:56px!important;width:104px!important;height:84px!important;background:url("${tetCanopyLanternsSvg}") 50% 0/contain no-repeat!important;pointer-events:none!important;transform-origin:54% 0!important;opacity:.95!important;animation:ag-sp-sway 6.2s ease-in-out infinite alternate!important;}`,
            `#ag-sapphire-tet-decor .ag-sp-tet-couplet{position:fixed!important;top:114px!important;right:16px!important;width:50px!important;height:106px!important;background:url("${tetCoupletSvg}") 50% 0/contain no-repeat!important;pointer-events:none!important;transform-origin:50% 0!important;opacity:.92!important;animation:ag-sp-sway 7.4s ease-in-out -1.8s infinite alternate!important;}`,
            `#ag-sapphire-tet-decor::after{content:""!important;position:fixed!important;left:256px!important;bottom:8px!important;width:100px!important;height:90px!important;background:url("${tetCharmSvg}") 0 100%/contain no-repeat!important;pointer-events:none!important;opacity:.93!important;transition:left .22s cubic-bezier(.22,1,.36,1),opacity .18s ease!important;}`,
            `html[data-ag-sapphire-sb-collapsed="1"] #ag-sapphire-tet-decor::after{left:14px!important;}`,
            // Hide extra corner Tet graphics gracefully when a split browser pane covers the right edge or viewport is narrow
            `html[data-ag-sapphire-clip="1"] #ag-sapphire-tet-decor::before,html[data-ag-sapphire-clip="1"] #ag-sapphire-tet-decor .ag-sp-tet-lanterns,html[data-ag-sapphire-clip="1"] #ag-sapphire-tet-decor .ag-sp-tet-couplet{display:none!important;}`,
            `@media (max-width:1200px){#ag-sapphire-tet-decor .ag-sp-tet-couplet{opacity:0!important;}}`,
            `@media (max-width:1160px){#ag-sapphire-tet-decor::after{opacity:0!important;}}`,
            `@media (max-width:980px){#ag-sapphire-tet-decor::before{width:200px!important;height:98px!important;}#ag-sapphire-tet-decor .ag-sp-tet-lanterns{right:38px!important;top:56px!important;width:78px!important;height:64px!important;}}`,
            // Festive gold-crimson highlights on New Conversation shortcut, active row, Home Studio panel & greeting
            `${W} [data-testid="home-greeting"]{display:inline-flex!important;align-items:center!important;gap:8px!important;}`,
            `${W} [data-testid="home-greeting"]::after{content:""!important;display:inline-block!important;width:48px!important;height:26px!important;background:url("${greetingTetSvg}") center/contain no-repeat!important;pointer-events:none!important;flex-shrink:0!important;}`,
            `${W} .ag-cs-home-panel{border-color:#fde0475c!important;box-shadow:inset 0 1px 0 #fde68a4d,0 8px 24px #00000080,0 0 18px #dc262626!important;}`,
            `${W} [data-testid="new-conversation-shortcut"]{border-color:#fbbf2470!important;color:#fde68a!important;background:#7f1d1d4d!important;}`,
            `${W} [data-testid="conversation-list-sidebar"] :is([data-active="true"],.bg-sidebar-accent,.bg-accent){box-shadow:inset 2.5px 0 0 #fbbf24,inset 0 0 0 1px #fde0474f!important;}`,
            `${W} [data-testid="conversation-list-sidebar"] :is([style*="sticky"],.sticky).bg-sidebar${NH}{position:sticky!important;border-color:#fde04788!important;box-shadow:inset 0 1px 0 #fef3c785,0 4px 12px #00000059!important;}`,
            `${W} [data-testid="conversation-list-sidebar"] :is([style*="sticky"],.sticky).bg-sidebar${NH}::after{content:""!important;position:absolute!important;top:-6px!important;right:34px!important;width:14px!important;height:14px!important;background:url("${cornerSvg}") 0 0/contain no-repeat!important;pointer-events:none!important;opacity:.9!important;transform:rotate(90deg)!important;}`,
            `${W} .agy-shell .surface-composer .surface-composer-card::before{content:""!important;position:absolute!important;top:-11px!important;right:18px!important;width:36px!important;height:24px!important;background:url("${tetMiniSprigSvg}") center/contain no-repeat!important;pointer-events:none!important;opacity:.9!important;z-index:22!important;}`,
            `${W} .agy-home .surface-composer .surface-composer-card::before{display:none!important;}`,
          ]
        : [`#ag-sapphire-tet-decor{display:none!important;}`]),
      '@keyframes ag-sp-sway{from{transform:rotate(-2.4deg)}to{transform:rotate(2.4deg)}}',
      '@media (prefers-reduced-motion:reduce){[data-ag-cs-top-toolbar="1"]::after,#ag-sapphire-tet-decor .ag-sp-tet-lanterns,#ag-sapphire-tet-decor .ag-sp-tet-couplet{animation:none!important;}}',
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
        `${R} .agy-shell [data-testid="agent-response"]{background:${p.bgDeep}b8!important;border:1px solid ${p.glow}4a!important;border-radius:14px!important;padding:12px 16px!important;line-height:1.62!important;box-shadow:inset 0 1px 0 ${p.sparkle}26,0 4px 14px #00000052!important;box-sizing:border-box!important;overflow:hidden!important;contain:style!important;}`,
        `${R} .agy-shell [data-testid="step-plan"]{background:linear-gradient(155deg,${p.bgCard}9e,${p.bgDeep}b8)!important;border:1px solid ${p.glow}52!important;box-shadow:inset 0 1px 0 ${p.sparkle}2e,0 6px 18px #00000059!important;backdrop-filter:none!important;}`,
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
      `#ag-sapphire-settings-card{display:flex;flex-direction:column;gap:10px;padding:14px 16px;margin-top:12px;border-radius:12px;border:1px solid ${p.glow}4d;background:linear-gradient(155deg,${p.bgCard}d6,${p.bgDeep}e3);color:${p.fgMain};font-size:12px;box-shadow:inset 0 1px 0 ${p.sparkle}29;}`,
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
    buildGreetingTetSvg,
    FALLBACK_PALETTE,
  };
});
