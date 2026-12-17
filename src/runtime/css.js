(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.__agSapphireCss = api;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  const FALLBACK_PALETTE = Object.freeze({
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
  });

  const DEFAULT_ICON_COLORS = Object.freeze({
    newChat: '#38bdf8',
    automations: '#fbbf24',
    plugins: '#a78bfa',
    addProject: '#34d399',
    customize: '#fb7185',
    settings: '#7dd3fc',
  });

  function encHex(hex) {
    return encodeURIComponent(String(hex || '#67e8f9'));
  }

  function buildCornerSvg(p, kind = 'butterfly') {
    const g = encHex(p.glow);
    const sp = encHex(p.sparkle);
    const pr = encHex(p.primary);
    const sc = encHex(p.secondary);
    let inner =
      `%3Cpath d='M8 4v8M4 8h8M5.2 5.2l5.6 5.6M10.8 5.2l-5.6 5.6' stroke='${sp}' stroke-width='1' stroke-linecap='round'/%3E` +
      `%3Ccircle cx='8' cy='8' r='1.4' fill='%23fde68a'/%3E%3Ccircle cx='18' cy='7' r='1' fill='%23f9a8d4' opacity='.9'/%3E`;
    if (kind === 'lightning') {
      inner = `%3Cpath d='M10 3L5.5 9.5H9L7.5 15L13 8.5H9.5Z' fill='${pr}' stroke='${g}' stroke-width='.9' stroke-linejoin='round'/%3E`;
    } else if (kind === 'blade' || kind === 'shard' || kind === 'prism') {
      inner = `%3Cpath d='M8 3.5L12.5 8L8 12.5L3.5 8Z' fill='${g}' fill-opacity='.38' stroke='${sp}' stroke-width='1.1'/%3E%3Ccircle cx='16' cy='7' r='1.1' fill='${sc}'/%3E`;
    } else if (kind === 'clover' || kind === 'jade') {
      inner = `%3Ccircle cx='8' cy='6.2' r='2' fill='${g}' fill-opacity='.75'/%3E%3Ccircle cx='6.2' cy='8.8' r='2' fill='${pr}' fill-opacity='.75'/%3E%3Ccircle cx='9.8' cy='8.8' r='2' fill='${pr}' fill-opacity='.75'/%3E%3Ccircle cx='16' cy='7' r='1' fill='${sc}'/%3E`;
    } else if (kind === 'halo' || kind === 'feather' || kind === 'dawn') {
      inner = `%3Cellipse cx='8.5' cy='8' rx='4.4' ry='2.2' stroke='${pr}' stroke-width='1.2' fill='none'/%3E%3Ccircle cx='8.5' cy='8' r='1.2' fill='${sp}'/%3E`;
    }
    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' fill='none'%3E` +
      `%3Cpath d='M3 24V8Q3 3 8 3H24' stroke='${g}' stroke-width='1.5' opacity='.92'/%3E` +
      inner +
      `%3C/svg%3E`
    );
  }

  function buildOrnamentSvg(p, kind = 'butterfly') {
    const pr = encHex(p.primary);
    const g = encHex(p.glow);
    const sc = encHex(p.secondary);
    const sp = encHex(p.sparkle);
    let emblem =
      `%3Cpath d='M92 16C84 8 76 11 81 17C75 19 78 26 87 21M92 16C99 7 107 11 101 17C107 20 103 26 95 21' fill='${g}' fill-opacity='.42' stroke='${sp}' stroke-width='1.2' stroke-linejoin='round'/%3E` +
      `%3Cpath d='M22 10v8M18 14h8M19.2 11.2l5.6 5.6M24.8 11.2l-5.6 5.6' stroke='${sp}' stroke-width='1.1' stroke-linecap='round'/%3E`;
    if (kind === 'lightning') {
      emblem =
        `%3Cpath d='M91 6L84 16H90L87 26L99 14H92Z' fill='${pr}' stroke='${sp}' stroke-width='1.1' stroke-linejoin='round'/%3E` +
        `%3Cpath d='M23 9L19 15H23L21 21L27 14H23Z' fill='${g}' stroke='${sp}' stroke-width='.8'/%3E`;
    } else if (kind === 'halo' || kind === 'dawn') {
      emblem =
        `%3Cellipse cx='92' cy='15' rx='11' ry='4.5' stroke='${pr}' stroke-width='1.5' fill='${g}' fill-opacity='.22'/%3E` +
        `%3Cpath d='M92 7L93.8 13.2L100 15L93.8 16.8L92 23L90.2 16.8L84 15L90.2 13.2Z' fill='${sp}'/%3E` +
        `%3Ccircle cx='22' cy='14' r='3.2' stroke='${g}' stroke-width='1.1' fill='${pr}' fill-opacity='.35'/%3E`;
    } else if (kind === 'jade' || kind === 'clover') {
      emblem =
        `%3Cpath d='M92 15C89 10 95 10 92 15C97 12 97 18 92 15C95 20 89 20 92 15C87 18 87 12 92 15Z' fill='${g}' fill-opacity='.55' stroke='${sp}' stroke-width='1.1'/%3E` +
        `%3Cpath d='M18 16C20 10 26 9 29 14C24 17 20 18 18 16Z' fill='${pr}' fill-opacity='.55' stroke='${sp}' stroke-width='1'/%3E`;
    } else if (kind === 'constellation' || kind === 'prism' || kind === 'shard') {
      emblem =
        `%3Cpath d='M92 6L100 15L92 24L84 15Z' fill='${g}' fill-opacity='.38' stroke='${sp}' stroke-width='1.2'/%3E` +
        `%3Cpath d='M18 14L24 9L30 14L24 19Z' fill='${pr}' fill-opacity='.45' stroke='${sp}' stroke-width='1'/%3E`;
    } else if (kind === 'blade') {
      emblem =
        `%3Cpath d='M78 21L98 8L104 9L84 22Z' fill='${g}' fill-opacity='.48' stroke='${sp}' stroke-width='1.1'/%3E` +
        `%3Cpath d='M18 15L26 11L23 18Z' fill='${sc}' stroke='${sp}' stroke-width='.9'/%3E`;
    } else if (kind === 'feather') {
      emblem =
        `%3Cpath d='M82 22C85 13 94 8 104 8C100 15 94 21 82 22Z' fill='${g}' fill-opacity='.42' stroke='${sp}' stroke-width='1.2'/%3E` +
        `%3Cpath d='M19 17C20 12 24 9 29 9C27 14 23 17 19 17Z' fill='${pr}' fill-opacity='.45' stroke='${sp}' stroke-width='.9'/%3E`;
    } else if (kind === 'noel') {
      emblem =
        `%3Ccircle cx='91' cy='15' r='3' fill='${pr}' stroke='${sp}' stroke-width='1'/%3E%3Ccircle cx='96' cy='17' r='2.6' fill='${sc}' stroke='${sp}' stroke-width='1'/%3E` +
        `%3Cpath d='M84 14C86 10 90 10 92 12' stroke='${g}' stroke-width='1.4' stroke-linecap='round'/%3E` +
        `%3Cpath d='M22 10v8M18 14h8' stroke='${sp}' stroke-width='1.2' stroke-linecap='round'/%3E`;
    }

    return (
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 36' fill='none'%3E` +
      `%3Cpath d='M6 25Q58 9 112 22' stroke='${pr}' stroke-width='1.3' stroke-linecap='round' opacity='.9'/%3E` +
      `%3Cpath d='M16 29Q60 15 104 25' stroke='${sc}' stroke-width='.9' stroke-dasharray='3 3' opacity='.85'/%3E` +
      emblem +
      `%3Cpath d='M48 16 49 13.5 51.5 12.5 49 11.5 48 9 47 11.5 44.5 12.5 47 13.5Z' fill='%23fde68a'/%3E` +
      `%3Cpath d='M68 12 68.8 10 70.8 9.2 68.8 8.4 68 6.4 67.2 8.4 65.2 9.2 67.2 10Z' fill='%23f9a8d4'/%3E%3C/svg%3E`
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
    const ornKind = String(themeSpec?.ornamentKind || 'butterfly');
    const ui = cfg.ui || {};
    const wp = cfg.wallpaper || {};
    const av = cfg.avatars || {};
    const avSize = Math.min(44, Math.max(24, Number(av.sizePx) || 32));
    const avRadius = Math.min(50, Math.max(8, Number(av.radiusPct) || 50));
    const userAvatar = sanitizeCssUri(av.userDataUri) || sanitizeCssUri(defaultAvatarUri);
    const agentAvatar = sanitizeCssUri(av.agentDataUri) || sanitizeCssUri(defaultAvatarUri);
    const wpOpacity = Math.min(0.95, Math.max(0.05, Number(wp.opacity ?? 0.85)));
    const wpBlur = Math.min(24, Math.max(0, Math.round(Number(wp.blurPx ?? 0))));
    const wpDim = Math.min(0.85, Math.max(0, Number(wp.dimOverlay ?? 0.08)));
    const wpFit = wp.fit === 'contain' ? 'contain' : 'cover';
    const wpPad = wpBlur > 0 ? Math.min(48, wpBlur * 2) : 0;

    const cornerSvg = buildCornerSvg(p, ornKind);
    const ornamentSvg = buildOrnamentSvg(p, ornKind);

    const R = 'html[data-ag-sapphire="on"]:not([data-ag-cs-theme="light"])';
    const W = `${R}[data-ag-sapphire-wp="on"]:not([data-ag-sapphire-hole="1"])`;
    const NH = ':not([data-has-browser-hole="true"]):not([data-has-drawer-browser-hole="true"])';
    const CUST = '.agy-shell .flex-1.overflow-hidden.bg-background';
    const DLG = `${W} div[role="dialog"]`;
    const FRAME_GRAD = `linear-gradient(135deg,${p.sparkle}c7,${p.glow}ad 36%,${p.secondary}ad 70%,${p.primary}b5)`;
    const BUBBLE_BG = `linear-gradient(145deg,${p.bgCard}9c,${p.bgDeep}b5)`;
    const COMP_BG = `linear-gradient(145deg,${p.bgCard}6b,${p.bgDeep}85)`;
    const PILL_BTN = ':is(button,[role="button"],[data-testid="location-selector-trigger"],[data-testid="project-selector-trigger"],[data-testid="branch-pill-trigger"],[aria-label="Select Environment"])';

    const rules = [
      // Wallpaper layer: single GPU layer, zero blur overhead when blurPx=0, hides cleanly for browser holes
      `#ag-sapphire-wallpaper{position:fixed;inset:0;z-index:-1;background:${p.bgDeep};pointer-events:none;overflow:hidden;contain:strict;}`,
      `#ag-sapphire-wallpaper img{position:absolute;inset:-${wpPad}px;width:calc(100% + ${wpPad * 2}px);height:calc(100% + ${wpPad * 2}px);object-fit:${wpFit};object-position:center;opacity:${wpOpacity};filter:${wpBlur > 0 ? `blur(${wpBlur}px)` : 'none'};transform:translateZ(0);display:block;pointer-events:none;user-select:none;}`,
      `#ag-sapphire-wallpaper .ag-sapphire-wp-dim{position:absolute;inset:0;background:${p.bgDeep};opacity:${wpDim};pointer-events:none;}`,
      `html:not([data-ag-sapphire-clip="1"]) body[data-has-browser-hole="true"] #ag-sapphire-wallpaper,body[data-has-drawer-browser-hole="true"] #ag-sapphire-wallpaper,html[data-ag-sapphire-hole="1"] #ag-sapphire-wallpaper{display:none!important;}`,

      // Global adaptive palette design tokens synced with active theme/wallpaper (+ Antigravity 2.41+ glass & Obsidian Prism harmony)
      `${R},${R}>body{--background:${p.bgDeep}!important;--content:${p.bgDeep}!important;--shell:${p.bgDeep}!important;--sidebar:${p.bgSidebar}!important;--card:${p.bgCard}b0!important;--card-border:${p.glow}36!important;--border:${p.glow}26!important;--secondary:${p.bgElevated}c7!important;--muted:${p.bgCard}a8!important;--foreground:${p.fgMain}!important;--secondary-foreground:${p.fgSub}!important;--muted-foreground:${p.fgMuted}!important;--placeholder:${p.fgPlaceholder}!important;--primary:${p.primary}!important;--primary-foreground:#f8fcff!important;--link:${p.link}!important;--focus-ring-color:${p.glow}7a!important;--bg-selection:${p.primary}3d!important;--glass:${p.bgCard}94!important;--glass-border:${p.glow}52!important;--glass-highlight:${p.sparkle}38!important;--shell-canvas:transparent!important;--ag-cs-accent:${p.glow}!important;--ag-cs-tonal-0:${p.bgDeep}!important;--ag-cs-tonal-1:${p.bgCard}!important;--ag-cs-tonal-2:${p.bgModal}!important;--ag-cs-tonal-3:${p.bgElevated}!important;--ag-cs-tonal-4:${p.bgActive}!important;--ag-cs-pill-bg:${p.bgElevated}a6!important;--ag-cs-panel-bg:${p.bgCard}9e!important;--ag-cs-popover-bg:${p.bgModal}99!important;--ag-cs-menu-bg:${p.bgSidebar}a3!important;--_di:${p.glow}!important;--_h1:${p.sparkle}!important;--_h2:${p.fgMain}!important;--_cb:${p.link}!important;--_na:${p.glow}!important;--_sb:linear-gradient(${p.glow},${p.primary})!important;--_rb:linear-gradient(${p.sparkle},${p.glow} 28%,${p.primary} 64%,${p.secondary})!important;--_rr:conic-gradient(${p.primary} 0deg,${p.glow} 140deg,${p.sparkle} 225deg,${p.secondary} 300deg,${p.primary} 360deg)!important;--_k1:${p.bgSidebar}85!important;--_k2:${p.bgElevated}b8!important;--_kb:${p.glow}3d!important;--_tb:${p.bgCard}6b!important;--_he:${p.bgElevated}75!important;--font-sans:"Google Sans Flex","Inter","Segoe UI Variable Text",system-ui,sans-serif!important;--font-mono:"Google Sans Code","Cascadia Code","JetBrains Mono",Consolas,ui-monospace,monospace!important;}`,
      `${R}>body{-webkit-font-smoothing:antialiased;font-optical-sizing:auto;}`,

      // Transparent backdrop chain when wallpaper is active
      `${W}>body${NH},${W} :is(.agy-shell,.agy-inset-shell,.agy-sheet,[data-main-content-body])${NH}{background:transparent!important;background-color:transparent!important;}`,
      `${W} .agy-sheet${NH}>div.flex-1.min-h-0.flex.flex-col,${W} .agy-sheet${NH}>div.flex-1.min-h-0.flex.flex-col>div.flex-1.min-w-0.h-full{background:transparent!important;}`,
      `${W} [data-testid="conversation-view"]::before{display:none!important;}`,
    ];

    if (ui.glassShell !== false) {
      rules.push(
        // Borderless transparent header, floating window-controls-reserve & tactile GPU collapse UX
        `${W} .agy-shell>div.shrink-0:is(.bg-sidebar,.flex)${NH}{position:relative!important;z-index:90!important;background:${p.bgSidebar}26!important;backdrop-filter:none!important;border-bottom:0!important;box-shadow:none!important;}`,
        `${W} .agy-shell>div.shrink-0:is(.bg-sidebar,.flex)${NH}>:is(div,[data-testid="title-menu-bar"],[data-testid="legacy-window-controls-reserve"]),${W} .agy-shell [data-testid="title-menu-bar"]${NH},${W} .agy-shell :is(div.absolute.right-0>div,div.absolute.left-0.top-0,[data-testid="window-controls-reserve"],[data-testid="legacy-window-controls-reserve"])${NH}{background:transparent!important;backdrop-filter:none!important;border:0!important;box-shadow:none!important;}`,
        `${W} .agy-shell [data-testid="title-menu-bar-item"]{color:${p.fgMain}!important;transition:background-color .12s ease,color .12s ease,transform .2s cubic-bezier(.22,1,.36,1)!important;}`,
        `${W} .agy-shell [data-testid="title-menu-bar-item"]:is(:hover,.bg-secondary,[aria-expanded="true"],[data-state="open"],[data-popup-open]){background:${p.primary}33!important;color:#ffffff!important;border-color:${p.glow}5e!important;}`,
        `${W} .agy-shell [class*="@container/titlebar"]${NH}{background:transparent!important;backdrop-filter:none!important;border-bottom:0!important;box-shadow:none!important;}`,
        `${W} .agy-shell [class*="@container/titlebar"] :is([data-testid="breadcrumb-segment"],[data-testid="pane-titlebar-toolbar"] :is(button,span)){color:${p.fgMain}!important;text-shadow:0 1px 4px #000000e6!important;}`,
        `${W} .agy-shell [class*="@container/titlebar"] [data-testid="pane-titlebar-toolbar"] button.border{background:${p.bgElevated}69!important;border-color:${p.glow}59!important;}`,

        // Borderless crystal translucent sidebar + divider removal + sticky Projects bar + collapse-to-logo FX
        `${W} :is(aside,[data-testid="sidebar-split"]>div:first-child)${NH}{background:${p.bgSidebar}29!important;backdrop-filter:none!important;border-right:0!important;box-shadow:none!important;}`,
        `${W} [data-testid="sidebar-split"]>div:nth-child(2):not([data-sash-handle]){opacity:0!important;width:0!important;min-width:0!important;border:0!important;background:transparent!important;pointer-events:none!important;}`,
        `${W} [data-testid="sidebar-split"]>div:first-child .bg-sidebar:not(.surface-opaque):not(.border-menu-border):not([style*="sticky"]):not(.sticky)${NH}{background:transparent!important;backdrop-filter:none!important;border-right:0!important;box-shadow:none!important;}`,
        `${W} [data-testid="conversation-list-sidebar"] :is([style*="sticky"],.sticky).bg-sidebar${NH}{background:linear-gradient(125deg,${p.bgElevated}a8,${p.primary}66)!important;border:1px solid ${p.glow}7a!important;border-radius:9px!important;box-shadow:inset 0 1px 0 ${p.sparkle}6b,0 4px 14px #00000040!important;backdrop-filter:none!important;}`,
        `${W} :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"]){transition:transform .24s cubic-bezier(.22,1,.36,1),filter .22s ease!important;}`,
        `${W} :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"]):hover{transform:scale(1.1)!important;filter:brightness(1.12)!important;}`,
        `html[data-ag-sapphire-sb-collapsed="1"] :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"]) svg:not([data-ag-sapphire-brand="1"]){display:none!important;}`,
        `html[data-ag-sapphire-sb-collapsed="1"] :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"]) svg[data-ag-brand-custom="1"]{display:block!important;}`,
        `${W} :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"])+div{max-width:160px;overflow:hidden;transform-origin:0 50%;transition:max-width .24s cubic-bezier(.22,1,.36,1),opacity .18s ease,transform .24s cubic-bezier(.22,1,.36,1)!important;}`,
        `html[data-ag-sapphire-sb-collapsed="1"] :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"])+div{max-width:0!important;opacity:0!important;transform:translate3d(-10px,0,0) scale(.8)!important;pointer-events:none!important;}`,
        `html[data-ag-sapphire-sb-collapsed="1"] .agy-layout-vars{--static-cluster-width:48px!important;}`,
        `${W} .agy-shell button:not([data-sash-handle]),${W} .agy-shell [data-testid="conversation-row-sidebar"]{transition:transform .2s cubic-bezier(.22,1,.36,1),background-color .14s ease!important;}`,
        `${W} .agy-shell [data-testid="conversation-row-sidebar"]{border-radius:10px!important;contain:layout style!important;font-variant-numeric:tabular-nums;}`,
        `${W} .agy-shell button:not([data-sash-handle]):active{transform:scale(.92)!important;transition:transform 70ms ease!important;}`,
        `${W} .agy-shell button:focus{outline:none!important;}`,
        `${W} .agy-shell button:focus-visible{outline:none!important;box-shadow:0 0 0 1.5px ${p.glow}80!important;}`,
        `${W} .agy-shell [data-testid="conversation-row-sidebar"]:active{transform:scale(.985)!important;}`,
        `${W} :is(.agy-overlay,.surface-opaque,.border-menu-border,[role="menu"],[role="listbox"],body>.border-menu-border,.surface-glass,.agy-takeover-card,.agy-fastpick,.compact-tooltip,.agy-selection-pill,.agy-scroll-bottom,.agy-teammate-bubble,[data-testid="voice-live-pill"]){background:radial-gradient(120% 70% at 15% 0%,${p.glow}22,#0000 65%),linear-gradient(155deg,${p.bgCard}8c,${p.bgDeep}a6)!important;border-color:${p.glow}6b!important;box-shadow:inset 0 1px 0 ${p.sparkle}4a,0 14px 36px #000000b8,0 0 24px ${p.primary}29!important;backdrop-filter:none!important;}`,
        `${R} ::-webkit-scrollbar{width:6px;height:6px;}${R} ::-webkit-scrollbar-thumb{background:${p.glow}38;border-radius:999px;}${R} ::-webkit-scrollbar-thumb:hover{background:${p.glow}6b;}`,
        `${W} .agy-shell .bg-sidebar :is(a,span,button){text-shadow:0 1px 3px #000000e0;}`,
        `${W} .agy-shell .bg-sidebar :is([class*="group/headerbtn"],a,[data-testid="conversation-row-sidebar"]):hover{background:${p.primary}29!important;}`,
        `${W} .agy-shell [data-testid="conversation-list-sidebar"] :is([data-active="true"],.bg-sidebar-accent,.bg-accent){background:linear-gradient(90deg,${p.primary}4d,${p.glow}24)!important;box-shadow:inset 0 0 0 1px ${p.glow}52!important;}`,
        `${W} .agy-button-custom.border.border-border{background:${p.bgElevated}70!important;border-color:${p.glow}66!important;box-shadow:0 2px 10px #0000004d!important;}`,

        // Per-theme Ambient Weather Canvas + Home Studio + Browser Hole Transparency + Sidebar Icon Colors
        `${W} [data-testid="holiday-frost-overlay"]{z-index:2!important;pointer-events:none!important;}`,
        `${W} [data-testid="holiday-snow-overlay"]{z-index:2!important;pointer-events:none!important;}`,
        `#ag-sapphire-noel-snow{position:fixed!important;inset:0!important;width:100%!important;height:100%!important;z-index:20!important;pointer-events:none!important;contain:strict!important;display:block!important;}`,
        `html:not([data-ag-sapphire-clip="1"]) body[data-has-browser-hole="true"] #ag-sapphire-noel-snow,body[data-has-drawer-browser-hole="true"] #ag-sapphire-noel-snow,html[data-ag-sapphire-hole="1"] #ag-sapphire-noel-snow{display:none!important;}`,
        `${W}[data-ag-sapphire-clip="1"] :is(body,.agy-shell,.agy-inset-shell,.agy-sheet,[data-main-content-body],[data-split-panes] [data-tiling-pane],[data-pane-id],[data-testid="builtin-browser-pane"],.browser-hole-opaque,.browser-hole-ancestor>*:not(.sticky),${CUST},.agy-sheet[data-sheet-inset] :is([data-main-content-body],[data-side-panel-body],[data-tiling-pane],[data-pane-id],[data-side-panel-strip]),.agy-inset-shell>[data-split-root]>[data-split-sash]){background:transparent!important;background-image:none!important;box-shadow:none!important;}`,
        `${W}[data-ag-sapphire-clip="1"] :is(.agy-shell>div.shrink-0,[data-testid="sidebar-split"]>div:first-child,[data-testid="aux-pane-split"]>div:first-child .shrink-0:first-child){background:${p.bgSidebar}29!important;backdrop-filter:none!important;border:0!important;box-shadow:none!important;}`,
        `${W}[data-ag-sapphire-clip="1"] :is([data-testid="browser-omnibox-pill"],.agy-aux-tab.bg-secondary){background:${p.bgElevated}8a!important;border:1px solid ${p.glow}52!important;box-shadow:inset 0 1px 0 ${p.sparkle}33!important;}`,
        `${W} :is([data-testid="app-logo-menu-trigger"],[data-testid="app-icon-new-conversation-button"]){opacity:1!important;}`,
        `${W} :is([data-testid="new-conversation-button"],[data-testid="overview-panel-row-review"],[data-testid="overview-panel-row-browser"]) svg{color:${ic.newChat}!important;}`,
        `${W} :is([data-testid="automations-button"],[data-testid="overview-panel-row-terminal"]) svg{color:${ic.automations}!important;}`,
        `${W} :is([data-testid="plugins-button"],[data-testid="customizations-button"],[data-testid="overview-panel-row-plugins"]) svg{color:${ic.plugins}!important;}`,
        `${W} :is([data-testid="sidebar-add-project-button"],[data-testid="overview-panel-row-files"]) svg{color:${ic.addProject}!important;}`,
        `${W} [data-testid="customize-sidebar-button"] svg{color:${ic.customize}!important;}`,
        `${W} :is([data-testid="settings-button"],[data-testid="model-selector-view-usage"]) svg{color:${ic.settings}!important;}`,
        `${W} [data-testid="overview-panel"]{background:${p.bgCard}8c!important;border-color:${p.glow}4d!important;box-shadow:inset 0 1px 0 ${p.sparkle}26!important;}`,
        `${W} .ag-cs-home-panel{background:radial-gradient(120% 70% at 15% 0%,${p.glow}24,#0000 65%),linear-gradient(145deg,${p.bgCard}8c,${p.bgDeep}a6)!important;border:1px solid ${p.glow}52!important;box-shadow:inset 0 1px 0 ${p.sparkle}33,0 10px 28px #00000075!important;}`,
        `${W} .ag-cs-home-panel :is(.ag-cs-home-stat,.ag-cs-quota-card){background:${p.bgElevated}66!important;border-color:${p.glow}42!important;}`,
        `${R} .ces-ag-effort-row[data-ag-orch-p] .ces-track{background:${p.bgDeep}c4!important;border-color:${p.glow}4d!important;box-shadow:inset 0 1px 4px #00000099,0 0 12px ${p.primary}26!important;}`,
        `${R} .ces-ag-effort-row[data-ag-orch-p] .ces-fill{background:linear-gradient(90deg,${p.primary},${p.glow} 48%,${p.secondary})!important;}`,
        `${R} .ces-ag-effort-row .ces-ag-effort-value{color:${p.sparkle}!important;text-shadow:0 0 8px ${p.glow}80!important;}`,
        `${W} [data-testid="conversation-view"] [class*="bg-card/"].rounded-full{background:${p.bgElevated}94!important;border-color:${p.glow}5c!important;color:${p.sparkle}!important;}`,

        // Automations (/sidecars) & Plugins/Customizations pages
        `${W} ${CUST}${NH}{background:transparent!important;background-image:none!important;}`,
        `${W} .agy-shell [data-testid="sidecars-view"]${NH}{background:radial-gradient(ellipse at 48% 36%,${p.bgDeep}61,${p.bgDeep}1f 74%)!important;background-color:transparent!important;}`,
        `${W} .agy-shell [data-testid="sidecars-view"]${NH} :is(p,h1,h2,span){text-shadow:0 1px 8px #000000fa;}`,
        `${W} ${CUST}${NH} p{text-shadow:0 1px 6px #000000e6;}`,
        `${W} :is(.agy-shell [data-testid="sidecars-view"],${CUST})${NH} .sticky.top-0.bg-background{background:${p.bgDeep}69!important;border-bottom:1px solid ${p.glow}29!important;}`,
        `${W} :is(.agy-shell [data-testid="sidecars-view"],${CUST})${NH} :is(.agy-card,.agy-spotlight-card,.agy-field){background:${p.bgCard}7a!important;border-color:${p.glow}45!important;box-shadow:inset 0 1px 0 ${p.sparkle}1f!important;contain:style!important;}`,
        `${W} ${CUST}${NH} :is(.agy-card,.agy-spotlight-card):hover{background:${p.bgElevated}9c!important;border-color:${p.glow}78!important;}`,
        `${W} ${CUST}${NH} .agy-pill.active{background:${p.bgActive}ad!important;border:1px solid ${p.glow}66!important;color:${p.fgMain}!important;}`,

        // Settings modal frosted adaptive glass
        `${DLG}.settings-modal-container,${DLG}[data-ag-cs-settings-dlg="1"]{background:${p.bgModal}a3!important;border:1px solid ${p.glow}5c!important;box-shadow:inset 0 1px 0 ${p.sparkle}33,0 14px 36px #000000b8,0 0 24px ${p.primary}29!important;backdrop-filter:none!important;}`,
        `${DLG} .bg-background{background:transparent!important;}`,
        `${DLG} :is([data-ag-cs-settings-nav="1"],[data-testid="settings-sidebar"],aside,nav){background:${p.bgSidebar}47!important;border-right:1px solid ${p.glow}2e!important;}`,
        `${DLG} [data-testid="settings-sidebar"] .sticky{background:${p.bgSidebar}7a!important;border-bottom:1px solid ${p.glow}24!important;}`,
        `${DLG} :is([data-ag-cs-nav-active="1"],[data-testid^="settings-nav-item-"].bg-sidebar-secondary,[aria-current="page"],[data-active="true"]){background:${p.bgActive}a8!important;box-shadow:inset 0 0 0 1px ${p.glow}8f!important;}`,
        `${DLG} [data-testid^="settings-nav-item-"]:not(.bg-sidebar-secondary):hover{background:${p.primary}29!important;}`,
        `${DLG} .agy-card{background:${p.bgCard}7d!important;border-color:${p.glow}40!important;}`,
        `${DLG} :is(.agy-select-trigger,.agy-field,select,textarea,.bg-muted){background:${p.bgDeep}85!important;border-color:${p.glow}38!important;}`,

        // Unified glowing Glastic composer frame + corner ornament
        `${R} .agy-shell .surface-composer,${R} .agy-shell #antigravity\\.agentSidePanelInputBox.surface-composer{background:${FRAME_GRAD}!important;border-radius:16px!important;padding:1.5px!important;box-shadow:0 4px 18px #00000080,0 0 14px ${p.primary}45!important;position:relative!important;overflow:visible!important;transition:box-shadow .22s ease!important;}`,
        `${R} .agy-shell .surface-composer:focus-within,${R} .agy-shell #antigravity\\.agentSidePanelInputBox.surface-composer:focus-within{box-shadow:0 6px 24px #0000008c,0 0 22px ${p.glow}66,0 0 36px ${p.secondary}40!important;}`,
        `${R} .agy-shell .surface-composer::before,${R} .agy-shell .surface-composer::after{content:""!important;position:absolute!important;left:4px!important;width:15px!important;height:15px!important;background:url("${cornerSvg}") 0 0/contain no-repeat!important;pointer-events:none!important;opacity:.94!important;z-index:26!important;}`,
        `${R} .agy-shell .surface-composer::before{top:3px!important;}${R} .agy-shell .surface-composer::after{bottom:3px!important;transform:scaleY(-1)!important;}`,
        `${R} .agy-shell .surface-composer>.surface-composer-card,${R} .agy-shell #antigravity\\.agentSidePanelInputBox.surface-composer>.surface-composer-card{background:${COMP_BG}!important;border:1px solid ${p.glow}4f!important;border-radius:14.5px!important;box-shadow:inset 0 1px 0 ${p.sparkle}2e!important;backdrop-filter:none!important;}`
      );
    }

    if (ui.compactPills !== false) {
      rules.push(
        `${R} .agy-shell :is(#antigravity\\.agentSidePanelInputBox,[data-testid="agent-input-box"]) [data-testid="input-box-bottom-toolbar"] ${PILL_BTN}{background:${p.bgCard}c7!important;border:1px solid ${p.glow}4d!important;border-radius:9999px!important;box-shadow:inset 0 1px 0 ${p.sparkle}1f,0 2px 8px #00000059!important;color:${p.fgMain}!important;height:27px!important;min-height:27px!important;padding:0 11px!important;font-size:12px!important;font-weight:500!important;transition:background-color .15s ease,border-color .15s ease!important;}`,
        `${R} .agy-shell :is(#antigravity\\.agentSidePanelInputBox,[data-testid="agent-input-box"]) [data-testid="input-box-bottom-toolbar"] ${PILL_BTN}:hover{background:${p.bgElevated}e0!important;border-color:${p.glow}ad!important;}`
      );
    }

    if (ui.glassCards !== false) {
      rules.push(
        `${R} .agy-shell [data-testid="agent-response"]{background:${p.bgDeep}8c!important;border:1px solid ${p.glow}42!important;border-radius:14px!important;padding:12px 16px!important;line-height:1.62!important;box-shadow:inset 0 1px 0 ${p.sparkle}26,0 4px 16px #00000047!important;box-sizing:border-box!important;overflow:hidden!important;contain:style!important;}`,
        `${R} .agy-shell [data-testid="agent-response"] :is(h1,h2,h3){font-weight:650!important;letter-spacing:-.015em!important;color:${p.sparkle}!important;}`,
        `${R} .agy-shell [data-testid="agent-response"] :not(pre)>code{font-family:var(--font-mono)!important;background:${p.primary}1c!important;border:1px solid ${p.glow}36!important;border-radius:5px!important;padding:1px 5px!important;color:${p.sparkle}!important;font-size:.9em!important;}`,
        `${R} .agy-shell [data-testid="agent-response"] :is(.md-table-bleed,.md-table-host){width:100%!important;min-width:0!important;max-width:100%!important;margin-inline:0!important;left:auto!important;right:auto!important;transform:none!important;}`,
        `${R} .agy-shell [data-testid="agent-response"] :is(.md-table-scroll,.md-math-display,.katex-display){display:block!important;width:100%!important;min-width:0!important;max-width:100%!important;overflow-x:auto!important;overflow-y:hidden!important;}`,
        `${R}>body:not([data-has-browser-hole="true"]) .agy-shell [data-side-panel-body="true"]:not([data-has-browser-hole="true"]){background:${p.bgDeep}91!important;border-left:1px solid ${p.glow}3d!important;}`
      );
    }

    if (ui.doubleBubble !== false) {
      rules.push(
        `${R} .agy-shell .group\\/user-input-step{padding-top:16px!important;}`,
        `${R} .agy-shell .agy-user-bubble-frame{position:relative!important;overflow:visible!important;padding:1.5px!important;border-radius:14px!important;background:${FRAME_GRAD}!important;box-shadow:0 4px 14px #0000006e,0 0 10px ${p.primary}38!important;}`,
        `${R} .agy-shell .agy-user-bubble-frame::before{content:""!important;position:absolute!important;top:-14px!important;right:12px!important;width:88px!important;height:26px!important;background:url("${ornamentSvg}") center/contain no-repeat!important;pointer-events:none!important;z-index:25!important;}`,
        `${R} .agy-shell .agy-user-bubble-frame::after{content:""!important;position:absolute!important;top:3px!important;left:3px!important;width:15px!important;height:15px!important;background:url("${cornerSvg}") 0 0/contain no-repeat!important;pointer-events:none!important;opacity:.9!important;z-index:24!important;}`,
        `${R} .agy-shell :is([data-testid="user-message-bubble"],.agy-user-bubble){border-radius:12.5px!important;background:${BUBBLE_BG}!important;border:1px solid ${p.glow}33!important;box-shadow:inset 0 1px 0 ${p.sparkle}1a!important;color:${p.fgMain}!important;overflow:visible!important;}`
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

    // Dual Pets (Dock Composer Stage & In-App Roam Canvases) + 12-Theme Visual Studio Card
    rules.push(
      `.ag-sapphire-mascot-host{position:absolute;left:0;right:0;bottom:calc(100% - 4px);height:68px;pointer-events:none;overflow:visible;z-index:30;contain:layout style;}`,
      `.ag-sapphire-mascot-host canvas{width:100%;height:68px;display:block;pointer-events:auto;cursor:pointer;image-rendering:pixelated;}`,
      `.ag-sapphire-mascot-roam{position:fixed;left:0;top:0;width:112px;height:96px;z-index:48;pointer-events:auto;cursor:grab;user-select:none;image-rendering:pixelated;will-change:transform;touch-action:none;}`,
      `.ag-sapphire-mascot-roam[data-dragging="1"]{cursor:grabbing;z-index:60;}`,
      `#ag-sapphire-settings-card{display:flex;flex-direction:column;gap:10px;padding:13px 15px;margin-top:12px;border-radius:12px;border:1px solid ${p.glow}45;background:linear-gradient(155deg,${p.bgCard}ab,${p.bgDeep}bd);color:${p.fgMain};font-size:12px;box-shadow:inset 0 1px 0 ${p.sparkle}26,0 8px 24px #00000055;}`,
      `.ag-sp-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}`,
      `.ag-sp-group{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}`,
      `.ag-sp-title{font-weight:650;font-size:13px;color:${p.fgMain};}`,
      `.ag-sp-sub{font-size:11px;color:${p.fgMuted};}`,
      `.ag-sp-section-lbl{font-size:11px;font-weight:650;letter-spacing:.03em;text-transform:uppercase;color:${p.glow};margin-top:2px;}`,
      `.ag-sp-badge{display:inline-flex;align-items:center;padding:2px 8px;border-radius:999px;background:${p.primary}2b;border:1px solid ${p.glow}55;color:${p.sparkle};font-size:10.5px;font-weight:600;}`,
      `.ag-sp-theme-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;width:100%;}`,
      `.ag-sp-theme-card{position:relative;appearance:none;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;height:66px;padding:6px 7px;border-radius:9px;border:1px solid ${p.glow}42;background-color:${p.bgCard};background-size:cover;background-position:center;color:#f8fafc;cursor:pointer;overflow:hidden;text-align:left;transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease;}`,
      `.ag-sp-theme-card::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#0206141a 10%,#020614d9 92%);pointer-events:none;}`,
      `.ag-sp-theme-card:hover{transform:translateY(-2px) scale(1.02);border-color:${p.glow}ad;}`,
      `.ag-sp-theme-card[data-active="1"]{border:1.5px solid ${p.sparkle};box-shadow:0 0 0 1px ${p.glow}99,0 4px 14px ${p.primary}5c;}`,
      `.ag-sp-theme-meta{position:relative;z-index:1;display:flex;flex-direction:column;gap:2px;width:100%;}`,
      `.ag-sp-theme-name{font-size:10.8px;font-weight:650;line-height:1.15;color:#ffffff;text-shadow:0 1px 4px #000000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}`,
      `.ag-sp-theme-dots{display:flex;align-items:center;gap:3px;}`,
      `.ag-sp-theme-dot{width:7px;height:7px;border-radius:999px;border:1px solid #ffffff75;}`,
      `.ag-sp-btn{appearance:none;border:1px solid ${p.glow}42;background:${p.bgElevated}c7;color:${p.fgMain};border-radius:7px;padding:4px 10px;font-size:11.5px;cursor:pointer;transition:background-color .12s ease,border-color .12s ease;}`,
      `.ag-sp-btn:hover{background:${p.bgActive}d6;border-color:${p.glow}85;}`,
      `.ag-sp-btn[data-active="1"]{background:${p.bgActive}e0;border-color:${p.glow}b3;font-weight:600;box-shadow:0 0 8px ${p.primary}40;}`,
      `.ag-sp-swatch{display:inline-block;width:12px;height:12px;border-radius:999px;border:1px solid ${p.sparkle}80;vertical-align:middle;}`,
      `.ag-sp-av-prev{width:24px;height:24px;border:1.5px solid ${p.glow}80;background-size:cover;background-position:center;flex-shrink:0;}`,
      `.ag-sp-range{width:92px;accent-color:${p.primary};cursor:pointer;}`,
      `.ag-sp-color{width:28px;height:24px;padding:0;border:1px solid ${p.glow}66;border-radius:6px;background:transparent;cursor:pointer;}`
    );

    return rules.join('\n');
  }

  return { buildSapphireCss, buildCornerSvg, buildOrnamentSvg, FALLBACK_PALETTE };
});
