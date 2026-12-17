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

  // Tet band ornaments for the home composer top toolbar: golden Hoa Mai branch + two hanging red lanterns (static, ASCII, tiny)
  function buildTetBranchSvg() {
    const mai = (cx, cy, r) =>
      `%3Ccircle cx='${cx}' cy='${cy - r}' r='${r}' fill='%23fde047'/%3E` +
      `%3Ccircle cx='${(cx + r * 0.95).toFixed(1)}' cy='${(cy - r * 0.3).toFixed(1)}' r='${r}' fill='%23fde047'/%3E` +
      `%3Ccircle cx='${(cx + r * 0.6).toFixed(1)}' cy='${(cy + r * 0.85).toFixed(1)}' r='${r}' fill='%23facc15'/%3E` +
      `%3Ccircle cx='${(cx - r * 0.6).toFixed(1)}' cy='${(cy + r * 0.85).toFixed(1)}' r='${r}' fill='%23facc15'/%3E` +
      `%3Ccircle cx='${(cx - r * 0.95).toFixed(1)}' cy='${(cy - r * 0.3).toFixed(1)}' r='${r}' fill='%23fde047'/%3E` +
      `%3Ccircle cx='${cx}' cy='${cy}' r='${(r * 0.5).toFixed(1)}' fill='%23f97316'/%3E`;
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 44' fill='none'%3E` +
      `%3Cpath d='M2 38C42 32 74 40 114 28S184 15 238 21' stroke='%23a16207' stroke-width='2.4' stroke-linecap='round'/%3E` +
      `%3Cpath d='M60 35L67 21M120 27L131 11M172 19L180 31M210 18L218 8' stroke='%23a16207' stroke-width='1.6' stroke-linecap='round'/%3E` +
      mai(67, 17, 4.2) + mai(131, 8, 4.6) + mai(180, 33, 3.8) + mai(218, 6, 3.4) + mai(28, 33, 3.2) +
      `%3Ccircle cx='96' cy='30' r='2.2' fill='%23fbbf24'/%3E%3Ccircle cx='150' cy='19' r='2' fill='%23fbbf24'/%3E%3Ccircle cx='198' cy='23' r='2' fill='%23fde68a'/%3E%3C/svg%3E`
    );
  }

  function buildTetLanternsSvg() {
    const lantern = (x, y, s) =>
      `%3Cpath d='M${x} 0V${y}' stroke='%23fbbf24' stroke-width='1.1'/%3E` +
      `%3Crect x='${x - 3.5 * s}' y='${y}' width='${7 * s}' height='${2 * s}' rx='1' fill='%23fbbf24'/%3E` +
      `%3Cellipse cx='${x}' cy='${y + 10 * s}' rx='${9 * s}' ry='${9 * s}' fill='%23dc2626' stroke='%23fbbf24' stroke-width='1.1'/%3E` +
      `%3Cpath d='M${x} ${y + 1.5 * s}V${y + 18.5 * s}M${x - 4.5 * s} ${y + 2.6 * s}Q${x - 8.5 * s} ${y + 10 * s} ${x - 4.5 * s} ${y + 17.4 * s}M${x + 4.5 * s} ${y + 2.6 * s}Q${x + 8.5 * s} ${y + 10 * s} ${x + 4.5 * s} ${y + 17.4 * s}' stroke='%23fca5a5' stroke-width='.8' opacity='.75'/%3E` +
      `%3Crect x='${x - 3.5 * s}' y='${y + 18 * s}' width='${7 * s}' height='${2 * s}' rx='1' fill='%23fbbf24'/%3E` +
      `%3Cpath d='M${x} ${y + 20 * s}V${y + 25 * s}M${x - 1.6} ${y + 25 * s}H${x + 1.6}' stroke='%23fbbf24' stroke-width='1.1' stroke-linecap='round'/%3E` +
      `%3Ccircle cx='${x}' cy='${y + 10 * s}' r='${2.2 * s}' fill='%23fde68a'/%3E`;
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 58' fill='none'%3E` +
      lantern(18, 6, 1.0) + lantern(52, 14, 0.82) + `%3C/svg%3E`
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
    const tetBranchSvg = buildTetBranchSvg();
    const tetLanternSvg = buildTetLanternsSvg();
    const TB = `${R} .surface-composer>[data-ag-cs-top-toolbar="1"]`;
    const BUBBLE_BG = `linear-gradient(145deg,${p.bgCard}cc,${p.bgDeep}d9)`;
    const COMP_BG = `linear-gradient(145deg,${p.bgCard}94,${p.bgDeep}ad)`;
    const PILL_BTN = ':is(button,[role="button"],[data-testid="location-selector-trigger"],[data-testid="project-selector-trigger"],[data-testid="branch-pill-trigger"],[aria-label="Select Environment"])';

    const rules = [
      // Wallpaper layer: single GPU layer, zero blur overhead when blurPx=0, hides cleanly for full browser holes
      `#ag-sapphire-wallpaper{position:fixed;inset:0;z-index:-1;background:${p.bgDeep};pointer-events:none;overflow:hidden;contain:strict;}`,
      `#ag-sapphire-wallpaper img{position:absolute;inset:-${wpPad}px;width:calc(100% + ${wpPad * 2}px);height:calc(100% + ${wpPad * 2}px);object-fit:${wpFit};object-position:center;opacity:${wpOpacity};filter:${wpBlur > 0 ? `blur(${wpBlur}px)` : 'none'};transform:translateZ(0);display:block;pointer-events:none;user-select:none;}`,
      `#ag-sapphire-wallpaper .ag-sapphire-wp-dim{position:absolute;inset:0;background:${p.bgDeep};opacity:${wpDim};pointer-events:none;}`,
      `html:not([data-ag-sapphire-clip="1"]) body[data-has-browser-hole="true"] #ag-sapphire-wallpaper,body[data-has-drawer-browser-hole="true"] #ag-sapphire-wallpaper,html[data-ag-sapphire-hole="1"] #ag-sapphire-wallpaper{display:none!important;}`,

      // Global Spring Glastic palette tokens (+ Antigravity 2.41+ glass & Obsidian Prism harmony)
      `${R},${R}>body{--background:${p.bgDeep}!important;--content:${p.bgDeep}!important;--shell:${p.bgDeep}!important;--sidebar:${p.bgSidebar}!important;--card:${p.bgCard}c4!important;--card-border:${p.glow}3d!important;--border:${p.glow}2e!important;--secondary:${p.bgElevated}cf!important;--muted:${p.bgCard}b3!important;--foreground:${p.fgMain}!important;--secondary-foreground:${p.fgSub}!important;--muted-foreground:${p.fgMuted}!important;--placeholder:${p.fgPlaceholder}!important;--primary:${p.primary}!important;--primary-foreground:#f8fcff!important;--link:${p.link}!important;--focus-ring-color:${p.glow}7a!important;--bg-selection:${p.primary}45!important;--glass:${p.bgCard}b3!important;--glass-border:${p.glow}57!important;--glass-highlight:${p.sparkle}38!important;--shell-canvas:transparent!important;--ag-cs-accent:${p.glow}!important;--ag-cs-tonal-0:${p.bgDeep}!important;--ag-cs-tonal-1:${p.bgCard}!important;--ag-cs-tonal-2:${p.bgModal}!important;--ag-cs-tonal-3:${p.bgElevated}!important;--ag-cs-tonal-4:${p.bgActive}!important;--ag-cs-pill-bg:${p.bgElevated}bd!important;--ag-cs-panel-bg:${p.bgCard}c4!important;--ag-cs-popover-bg:${p.bgModal}d9!important;--ag-cs-menu-bg:${p.bgSidebar}db!important;--_di:${p.glow}!important;--_h1:${p.sparkle}!important;--_h2:${p.fgMain}!important;--_cb:${p.link}!important;--_na:${p.glow}!important;--_sb:linear-gradient(${p.glow},${p.primary})!important;--_rb:linear-gradient(${p.sparkle},${p.glow} 28%,${p.primary} 64%,${p.secondary})!important;--_rr:conic-gradient(${p.primary} 0deg,${p.glow} 140deg,${p.sparkle} 225deg,${p.secondary} 300deg,${p.primary} 360deg)!important;--_k1:${p.bgSidebar}99!important;--_k2:${p.bgElevated}c4!important;--_kb:${p.glow}45!important;--_tb:${p.bgCard}80!important;--_he:${p.bgElevated}85!important;--font-sans:"Google Sans Flex","Inter","Segoe UI Variable Text",system-ui,sans-serif!important;--font-mono:"Google Sans Code","Cascadia Code","JetBrains Mono",Consolas,ui-monospace,monospace!important;}`,
      `${R}>body{-webkit-font-smoothing:antialiased;font-optical-sizing:auto;}`,

      // Hide disabled legacy prism-glass-theme card & disable heavy WebGL background aura/ripple when Spring wallpaper is active
      `${R} [data-testid="prism-glass-theme-card"]{display:none!important;}`,
      `${W} :is(.ag-cs-conv-aura-host,.ag-cs-ripple-host){display:none!important;}`,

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
      // Lift the pill row out of the frame so the frame is only the card; pills float on the wallpaper like a clean glass toolbar.
      `${TB}{position:absolute!important;left:0!important;right:0!important;bottom:calc(100% + 6px)!important;padding:0!important;background:none!important;box-shadow:none!important;pointer-events:none!important;}`,
      `html[data-ag-cs-has-crab="1"]:root .surface-composer>[data-ag-cs-top-toolbar="1"]{bottom:calc(100% - 40px)!important;}`,
      `${TB} :is(button,[role="button"],a){pointer-events:auto!important;}`,
      `${TB}::before{content:""!important;position:absolute!important;left:276px!important;top:-1px!important;width:190px!important;height:35px!important;background:url("${tetBranchSvg}") 0 0/contain no-repeat!important;pointer-events:none!important;opacity:.96!important;}`,
      `${TB}::after{content:""!important;position:absolute!important;left:488px!important;top:-2px!important;width:52px!important;height:42px!important;background:url("${tetLanternSvg}") 0 0/contain no-repeat!important;pointer-events:none!important;transform-origin:50% 0!important;animation:ag-sp-sway 5.2s ease-in-out infinite alternate!important;}`,
      '@keyframes ag-sp-sway{from{transform:rotate(-2.2deg)}to{transform:rotate(2.2deg)}}',
      '@media (prefers-reduced-motion:reduce){[data-ag-cs-top-toolbar="1"]::after{animation:none!important;}}',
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
      `.ag-sp-theme-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%;}`,
      `.ag-sp-theme-card{position:relative;appearance:none;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;height:68px;padding:6px 8px;border-radius:9px;border:1px solid ${p.glow}45;background-color:${p.bgCard};background-size:cover;background-position:center;color:#f8fafc;cursor:pointer;overflow:hidden;text-align:left;transition:transform .14s ease,border-color .14s ease,box-shadow .14s ease;}`,
      `.ag-sp-theme-card::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#02061414 8%,#020614e3 92%);pointer-events:none;}`,
      `.ag-sp-theme-card:hover{transform:translateY(-2px);border-color:${p.glow}b8;}`,
      `.ag-sp-theme-card[data-active="1"]{border:1.5px solid ${p.sparkle};box-shadow:0 0 0 1px ${p.glow}a8,0 4px 12px ${p.primary}5c;}`,
      `.ag-sp-theme-meta{position:relative;z-index:1;display:flex;flex-direction:column;gap:2px;width:100%;}`,
      `.ag-sp-theme-name{font-size:10.8px;font-weight:650;line-height:1.15;color:#ffffff;text-shadow:0 1px 4px #000000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}`,
      `.ag-sp-theme-dots{display:flex;align-items:center;gap:3px;}`,
      `.ag-sp-theme-dot{width:7px;height:7px;border-radius:999px;border:1px solid #ffffff85;}`,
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

  return { buildSapphireCss, buildCornerSvg, buildOrnamentSvg, FALLBACK_PALETTE };
});
