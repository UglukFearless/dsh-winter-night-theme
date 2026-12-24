window.__ModuleLoader__.load({
  id: '@uglukfearless/dsh-winter-night-theme',
  factory(require) {
    const PLUGIN_ID = '@uglukfearless/dsh-winter-night-theme';
    const DARK_ATTR = 'data-ds-dark-theme';
    const STYLE_ID = 'winter-night-style';
    const HOST_ID = 'winter-night-backdrop';

    /**
     * Bump when an asset in assets/ changes. The host serves plugin assets with a one-year
     * immutable cache, so the query string is what makes a replaced SVG show up on reload.
     */
    const ART_VERSION = '18';
    const ACTIVE_CLEANUP_KEY = '__dshThemeWinterNightCleanup';

    /**
     * Palette lifted from concept C (docs/concepts/concept-c-gibrid-zimnyaya-noch.html).
     * Only --dsw-alias-* tokens go through ctx.theme.overrideTokens; everything else in the
     * interface keeps its own styling and just reads different values.
     */
    const PALETTE = {
      /* Sky. Light gets the concept's blue page; dark the night sky. */
      '--dsw-alias-bg-base': { light: '#e9f3f9', dark: '#0a1524' },
      '--dsw-alias-bg-layer-1': { light: '#ffffff', dark: '#0d1e31' },
      '--dsw-alias-bg-layer-2': { light: '#ffffff', dark: '#102438' },
      '--dsw-alias-bg-layer-3': { light: '#f4f9fd', dark: '#132b41' },
      '--dsw-alias-bg-overlay': { light: '#ffffff', dark: '#122639' },
      '--dsw-alias-bg-module-platform': { light: '#e2eef6', dark: '#12293d' },
      '--dsw-alias-bg-multi-select': { light: '#d8e8f4', dark: '#17324a' },

      /* Text: the concept's --text; grey only in the few places it belongs. */
      '--dsw-alias-label-primary': { light: '#152430', dark: '#f0f7fb' },
      '--dsw-alias-label-secondary': { light: '#4f6b7d', dark: '#c6dae6' },
      '--dsw-alias-label-tertiary': { light: '#47616f', dark: '#a8c2d2' },
      '--dsw-alias-label-caption': { light: '#4f6878', dark: '#93aebe' },
      '--dsw-alias-label-dimmed': { light: '#93a8b6', dark: '#5d7285' },

      /* Lines: the concept's --line / --line-2. */
      '--dsw-alias-border-l1': { light: 'rgba(21, 36, 48, 0.13)', dark: 'rgba(148, 190, 215, 0.20)' },
      '--dsw-alias-border-l2': { light: 'rgba(21, 36, 48, 0.13)', dark: 'rgba(148, 190, 215, 0.20)' },
      '--dsw-alias-border-l3': { light: 'rgba(21, 36, 48, 0.20)', dark: 'rgba(148, 190, 215, 0.28)' },
      '--dsw-alias-border-l4': { light: 'rgba(21, 36, 48, 0.26)', dark: 'rgba(148, 190, 215, 0.36)' },

      /* Hover and selection: accent aura; the selected row carries the gold. */
      '--dsw-alias-interactive-bg-hover': { light: 'rgba(60, 128, 166, 0.10)', dark: 'rgba(116, 184, 218, 0.12)' },
      '--dsw-alias-interactive-bg-active': { light: 'rgba(60, 128, 166, 0.16)', dark: 'rgba(116, 184, 218, 0.18)' },
      '--dsw-alias-interactive-bg-hover-accent': { light: 'rgba(60, 128, 166, 0.20)', dark: 'rgba(116, 184, 218, 0.24)' },
      '--dsw-alias-interactive-bg-hover-solid': { light: 'rgba(168, 129, 26, 0.14)', dark: 'rgba(240, 210, 129, 0.16)' },

      /* Accents: the concept's --accent, --link and --gold. */
      '--dsw-alias-state-business-primary': { light: '#3c80a6', dark: '#74b8da' },
      '--dsw-alias-state-business-tertiary': { light: 'rgba(60, 128, 166, 0.10)', dark: 'rgba(116, 184, 218, 0.16)' },
      '--dsw-alias-link': { light: '#3c80a6', dark: '#74b8da' },
      '--dsw-alias-brand-primary': { light: '#1d4a63', dark: '#a4d6ee' },
      '--dsw-alias-brand-text': { light: '#a8811a', dark: '#f0d281' },
      /* Not just markdown tags: the app also uses this token as the active tab background
         in the right sidebar. Keep it a quiet tint, not the gold accent. */
      '--dsw-alias-markdown-tag': { light: '#e3eef6', dark: '#16283a' },

      /* Markdown and code: the concept's --panel-2 over the sky, opaque. */
      '--dsw-alias-markdown-code-block': { light: '#f4f9fd', dark: '#0d1f31' },
      '--dsw-alias-markdown-code-block-banner': { light: '#e6f0f7', dark: '#122639' },
      '--dsw-alias-markdown-inline-code': { light: '#eef5fa', dark: '#132a3e' },
      '--dsw-alias-markdown-citation': { light: '#e3eef6', dark: '#16283a' },
      '--dsw-alias-markdown-code-segment-selected': { light: '#ffffff', dark: '#1a3448' },
      '--dsw-alias-markdown-code-segment-unselected': { light: '#f4f9fd', dark: '#0d1f31' },
      '--dsw-alias-turn-trigger-bg': { light: '#f4f9fd', dark: '#0f2436' },
      '--dsw-alias-turn-trigger-bg-hover': { light: '#e6f0f7', dark: '#17324a' },

      /* Raised surfaces: the concept's glass panels, opaque. */
      '--dsw-alias-button-elevated-fill': { light: '#ffffff', dark: '#16304a' },
      '--dsw-alias-button-floating-fill': { light: '#ffffff', dark: '#132a40' },
      '--dsw-alias-settings-card-fill': { light: '#ffffff', dark: '#102336' },
      '--dsw-alias-settings-card-stroke': { light: 'rgba(21, 36, 48, 0.13)', dark: 'rgba(148, 190, 215, 0.20)' },

      /* Popups stay opaque and dark so they read over any scene. */
      '--dsw-alias-tooltip-bg': { light: '#1b2b38', dark: '#0f2033' },
      '--dsw-alias-toast-bg': { light: '#1b2b38', dark: '#13293f' },

      /* Scrollbars: the concept's --snow-color and --snow-outline. */
      '--dsw-alias-scrollbar-bg-l1': { light: 'rgba(106, 146, 172, 0.24)', dark: 'rgba(207, 227, 238, 0.18)' },
      '--dsw-alias-scrollbar-bg-l2': { light: 'rgba(106, 146, 172, 0.34)', dark: 'rgba(207, 227, 238, 0.26)' },
      '--dsw-alias-scrollbar-hover-l1': { light: 'rgba(106, 146, 172, 0.44)', dark: 'rgba(207, 227, 238, 0.36)' },
      '--dsw-alias-scrollbar-hover-l2': { light: 'rgba(106, 146, 172, 0.54)', dark: 'rgba(207, 227, 238, 0.46)' },

      /* States: warning rides the concept gold; error keeps an honest red. */
      '--dsw-alias-state-warn-primary': { light: '#8a6a14', dark: '#e7c46b' },
      '--dsw-alias-state-warn-secondary': { light: '#d8b24a', dark: '#c9a441' },
      '--dsw-alias-state-warn-tertiary': { light: '#fbf6e6', dark: '#3a2f14' },
      '--dsw-alias-state-success-primary': { light: '#3d6159', dark: '#8fcbb2' },
      '--dsw-alias-state-success-secondary': { light: '#55806f', dark: '#5fa98b' },
      '--dsw-alias-state-success-tertiary': { light: '#eaf3f0', dark: '#16302a' },
      '--dsw-alias-state-error-primary': { light: '#a8323f', dark: '#f08a92' },
      '--dsw-alias-state-error-secondary': { light: '#c2545f', dark: '#d4737c' },

      /* Aliases the interface reads that the default sheet also defines. */
      '--dsw-alias-fill-tsp-secondary': { light: 'rgba(60, 128, 166, 0.10)', dark: 'rgba(116, 184, 218, 0.14)' },
      '--dsw-alias-separator-primary': { light: 'rgba(21, 36, 48, 0.13)', dark: 'rgba(148, 190, 215, 0.20)' },
    };

    /**
     * Harness surfaces the alias layer does not reach: the --dsw-specific-* family.
     * The theme runtime only writes --dsw-alias-* on body, so these are set here for the
     * active color scheme, repainted when the scheme flips, and removed on disposal.
     */
    const SURFACE_VARS = {
      /* Sidebar: white glass over the sky in light, blue glass in dark. */
      '--dsw-specific-sidebar-fill': { light: 'rgba(255, 255, 255, 0.72)', dark: 'rgba(13, 28, 42, 0.66)' },
      /* Selected row: the concept's gold wash; its gold rule is drawn by the stylesheet. */
      '--dsw-specific-sidebar-nav-item-active': { light: 'rgba(168, 129, 26, 0.14)', dark: 'rgba(240, 210, 129, 0.16)' },
      '--dsw-specific-sidebar-nav-item-active-accent': { light: '#a8811a', dark: '#f0d281' },
      /* Composer input: white plate in light, blue plate in dark. */
      '--dsw-specific-input-major': { light: '#ffffff', dark: '#12293c' },
      '--dsw-specific-selector': { light: '#eef5fa', dark: '#17324a' },
      /* User message bubble: the accent-tinted plate. */
      '--dsw-specific-bubble': { light: 'rgba(60, 128, 166, 0.12)', dark: 'rgba(116, 184, 218, 0.20)' },
      '--dsw-specific-bubble-highlight': { light: 'rgba(60, 128, 166, 0.20)', dark: 'rgba(116, 184, 218, 0.28)' },
      /* Send action: the concept's gold, with ink that reads on it. */
      '--dsw-specific-send-fill': { light: '#a8811a', dark: '#f0d281' },
      '--dsw-specific-send-label': { light: '#ffffff', dark: '#2a2310' },
      /* Account plate at the sidebar foot. */
      '--dsw-specific-plate-fill': { light: '#ffffff', dark: '#0f2436' },
      '--dsw-specific-plate-stroke': { light: 'rgba(21, 36, 48, 0.13)', dark: 'rgba(148, 190, 215, 0.20)' },
    };

    /**
     * The whole theme is this stylesheet plus one background layer. The rules below only:
     *   1. make the scene visible behind the shell (body/sky/frames transparent);
     *   2. let the sidebar glass read over the scene;
     *   3. style the few accents that have no token of their own.
     * Nothing here touches scrolling, tooltips, dialogs or the stacking order of app content.
     */
    const CSS = `
      body { position: relative; background: transparent !important; }

      body::before {
        content: '';
        position: fixed;
        inset: 0;
        z-index: -2;
        pointer-events: none;
        background:
          radial-gradient(120% 60% at var(--wn-moon-cx) var(--wn-moon-cy), rgba(240, 232, 216, 0.24) 0%, transparent 46%),
          linear-gradient(180deg, #0a1524 0%, #0d1e31 46%, #132b41 100%);
      }
      body:not([data-ds-dark-theme])::before {
        background:
          radial-gradient(120% 60% at var(--wn-moon-cx) var(--wn-moon-cy), rgba(255, 241, 216, 0.46) 0%, transparent 46%),
          linear-gradient(180deg, #dfeaf3 0%, #e9f3f9 46%, #d5e6f2 100%);
      }

      /* Scene variables. Light and dark differ here only; the markup is shared. */
      body {
        --wn-snow: rgba(106, 146, 172, 0.62);
        --wn-wire: rgba(21, 36, 48, 0.34);
        --wn-hills-h: 36vh;
        --wn-moon-size: clamp(72px, 6.5vw, 104px);
        --wn-moon-half: calc(var(--wn-moon-size) / 2);
        --wn-moon-cx: calc(100% - 4vw - var(--wn-moon-half));
        --wn-moon-cy: calc(4vh + var(--wn-moon-half));
        --wn-hill-far: #d2e4f2;
        --wn-hill-mid: #e0ecf6;
        --wn-hill-near: #ffffff;
        --wn-star: transparent;
        --wn-bulb-1: #d19a1f;
        --wn-bulb-2: #d0483d;
        --wn-bulb-3: #2f7fa8;
        --wn-bulb-4: #3a806a;
        --wn-glaze-fill: rgba(255, 255, 255, 0.50);
        --wn-glaze-blur: 14px;
        --wn-glaze-fade: 36px;
        --wn-glaze-top: 0px;
        --wn-glaze-width: 920px;
        --wn-glaze-left: calc(50% - 920px / 2);
      }
      body[data-ds-dark-theme] {
        --wn-snow: rgba(233, 243, 249, 0.82);
        --wn-wire: rgba(233, 243, 249, 0.38);
        --wn-hill-far: #243e58;
        --wn-hill-mid: #2b4964;
        --wn-hill-near: #375777;
        --wn-star: rgba(226, 242, 252, 0.85);
        --wn-bulb-1: #ffd76b;
        --wn-bulb-2: #ff7a6b;
        --wn-bulb-3: #7fdcff;
        --wn-bulb-4: #8ff0aa;
        --wn-glaze-fill: rgba(13, 28, 42, 0.55);
        --wn-glaze-blur: 12px;
      }

      /* The scene must be visible behind the shell: only the surfaces that paint the page
         base color are unstuck. Everything else stays native and opaque. */
      [class*="_frame"]:has(> [class*="_centerCol"]),
      [class*="_root"]:has([class*="_scrollBody"]) { background: transparent !important; }
      /* Desktop paints the center column with its own opaque base fill (Windows
         titlebar and macOS layouts), hiding the whole scene; the glass is the only
         surface that should cover the backdrop. Scope to Desktop so Web is untouched. */
      html[data-platform] [class*="_centerCol"],
      html[data-windows-titlebar] [class*="_centerCol"] { background: transparent !important; }
      /* The sidebar paints its fill twice (column + root); one layer is enough. */
      [data-slot="sidebar"] [class*="_root"] { background: transparent !important; }
      [class*="_sidebarCol"] {
        -webkit-backdrop-filter: blur(14px) saturate(1.1);
        backdrop-filter: blur(14px) saturate(1.1);
      }
      /* On the Windows titlebar the sidebar toggle is a position:fixed caption control
         (and the collapsed sidebar adds a second one for New Session). A backdrop-filter
         on the sidebar column itself would become their containing block, dropping the
         toggle into the brand row and clipping the controls when collapsed. Put the same
         blur on an empty pseudo-element (not an ancestor of the controls) instead, and
         move the scene host below it so the blur samples the scene. Web and macOS keep
         the original column filter. */
      html[data-windows-titlebar] #winter-night-backdrop { z-index: -2; }
      html[data-windows-titlebar] [class*="_sidebarCol"] {
        position: relative;
        -webkit-backdrop-filter: none;
        backdrop-filter: none;
      }
      html[data-windows-titlebar] [class*="_sidebarCol"]::before {
        content: '';
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        -webkit-backdrop-filter: blur(14px) saturate(1.1);
        backdrop-filter: blur(14px) saturate(1.1);
      }
      html[data-windows-titlebar] [data-sidebar-collapsed="true"] [class*="_sidebarCol"]::before {
        display: none;
      }
      [data-slot="sidebar"] [class$="_selected"] {
        background-color: var(--dsw-specific-sidebar-nav-item-active) !important;
        box-shadow: inset 2px 0 0 var(--dsw-specific-sidebar-nav-item-active-accent);
      }
      [data-slot="sidebar"] [class*="_footArea"] {
        background: var(--dsw-specific-plate-fill) !important;
        border-top: 1px solid var(--dsw-specific-plate-stroke);
        margin: 0 -8px -6px;
        padding: 6px 8px;
      }
      [data-slot="sidebar"] [class*="_footArea"] button { height: 34px; min-height: 34px; }
      [data-slot="conversation.composer.bar"] button[class*="_primary"] {
        background: var(--dsw-specific-send-fill) !important;
        color: var(--dsw-specific-send-label) !important;
      }
      /* Harness' stock seat gradient covered the whole lower part of the window and with it
         the bottom of the scene. The strip is measured from the usage dock in
         publishGeometry (--wn-seat-solid/--wn-seat-fade); the fallbacks are the measured
         32/50px for the default layout. The strip takes the near hill color so the plate
         under the usage line is the foreground snow (D-018). */
      [class*="_composerSeat"] {
        background: linear-gradient(to top, var(--wn-hill-near, var(--dsw-alias-bg-base)) 0, var(--wn-hill-near, var(--dsw-alias-bg-base)) var(--wn-seat-solid, 32px), rgba(0, 0, 0, 0) var(--wn-seat-fade, 50px)) !important;
      }
      /* Usage row on the composer plate: secondary ink locally in dark (D-037). The
         global --dsw-alias-label-tertiary token stays tertiary for everything else
         (timestamps, metadata); light theme keeps the stock contrast. */
      body[data-ds-dark-theme] [class*="_composerSeat"] [data-composer-dock="true"] button {
        color: #c6dae6 !important;
      }

      /* ---- background layer: scene, snow, glass pane -------------------------------- */
      #winter-night-backdrop {
        position: fixed;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        overflow: hidden;
      }
      .wn-scene { position: absolute; inset: 0; }

      /* Snow hills: background silhouettes in the lower third, sharp on the hero and blurred
         by .wn-glaze elsewhere. They are deliberately outside .wn-decor so the large-art
         mask never cuts them; the glass paints after .wn-scene and blurs them (D-018).
         Each mask is a file from assets/, written by JS into --wn-hill-mask via assetUrl. */
      .wn-hills {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: var(--wn-hills-h);
      }
      .wn-hill {
        position: absolute;
        left: 0;
        bottom: 0;
        width: 100%;
        background-color: var(--wn-hill-color);
        -webkit-mask-image: var(--wn-hill-mask);
        mask-image: var(--wn-hill-mask);
        -webkit-mask-size: 100% 100%;
        mask-size: 100% 100%;
        -webkit-mask-repeat: no-repeat;
        mask-repeat: no-repeat;
        -webkit-mask-position: center bottom;
        mask-position: center bottom;
        -webkit-mask-mode: alpha;
        mask-mode: alpha;
      }
      .wn-hill[data-layer=far] { height: 100%; --wn-hill-color: var(--wn-hill-far); }
      .wn-hill[data-layer=mid] { height: calc(82% + 5px); --wn-hill-color: var(--wn-hill-mid); }
      .wn-hill[data-layer=near] { height: calc(56% - 15px); --wn-hill-color: var(--wn-hill-near); }

      /* Four elka layers stand on the hills (D-029, D-038): very far trees behind every
         hill, far between far/mid, mid between mid/near, near after the near hill. Snowmen
         live in their layer's tree container and paint with that layer's trees (D-040,
         D-041). Their tops rise above .wn-hills, so neither .wn-hills nor .wn-trees clip
         them. JS sets height, width, left, bottom and paint order; CSS only supplies the
         base box and the compact hiding for wide-only trees. */
      .wn-trees { position: absolute; inset: 0; pointer-events: none; }
      .wn-tree,
      .wn-snowman {
        position: absolute;
        display: block;
        width: auto;
        height: auto;
        pointer-events: none;
        user-select: none;
      }
      @media (max-width: 1499px) {
        .wn-tree[data-compact="hide"] { display: none; }
      }

      .wn-decor { position: absolute; inset: 0; }
      .wn-art { position: absolute; display: block; height: auto; user-select: none; }
      .wn-art[data-object="moon"] { top: 4vh; right: 4vw; width: var(--wn-moon-size); }

      /* Falling stars (D-043) are the deepest canvas: before hills, decor and the main
         canvas in .wn-scene. Dark-only; reduced motion hides them entirely. */
      .wn-meteors {
        position: absolute;
        inset: 0;
        display: block;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      body:not([data-ds-dark-theme]) .wn-meteors { display: none; }
      @media (prefers-reduced-motion: reduce) {
        .wn-meteors { display: none; }
      }

      /* Sky stars (D-044): the farthest canvas, before the meteor layer and before the
         hills, moon and main canvas. Dark-only; reduced-motion keeps the static star
         field. */
      .wn-stars {
        position: absolute;
        inset: 0;
        display: block;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      body:not([data-ds-dark-theme]) .wn-stars { display: none; }

      /* Large decor never shows under the glass: text wins. The mask keeps the art outside
         the active glass rectangle, or above its top edge (there is no glass behind the
         header). On the hero the glass is hidden and the mask is off, so the full scene
         shows. The garland, stars and snow are outside .wn-decor and still pass under glass.
         The hills are outside .wn-decor too, but as background they do pass under the glass
         (D-018). */
      #winter-night-backdrop:not(.wn-no-pane) .wn-decor {
        -webkit-mask-image:
          linear-gradient(to right, #000 0, #000 calc(var(--wn-glaze-left) - var(--wn-glaze-fade)), rgba(0, 0, 0, 0) calc(var(--wn-glaze-left) - var(--wn-glaze-fade)), rgba(0, 0, 0, 0) calc(var(--wn-glaze-left) + var(--wn-glaze-width) + var(--wn-glaze-fade)), #000 calc(var(--wn-glaze-left) + var(--wn-glaze-width) + var(--wn-glaze-fade)), #000 100%),
          linear-gradient(to bottom, #000 0, #000 var(--wn-glaze-top), rgba(0, 0, 0, 0) var(--wn-glaze-top), rgba(0, 0, 0, 0) 100%);
        -webkit-mask-composite: source-over;
        mask-image:
          linear-gradient(to right, #000 0, #000 calc(var(--wn-glaze-left) - var(--wn-glaze-fade)), rgba(0, 0, 0, 0) calc(var(--wn-glaze-left) - var(--wn-glaze-fade)), rgba(0, 0, 0, 0) calc(var(--wn-glaze-left) + var(--wn-glaze-width) + var(--wn-glaze-fade)), #000 calc(var(--wn-glaze-left) + var(--wn-glaze-width) + var(--wn-glaze-fade)), #000 100%),
          linear-gradient(to bottom, #000 0, #000 var(--wn-glaze-top), rgba(0, 0, 0, 0) var(--wn-glaze-top), rgba(0, 0, 0, 0) 100%);
        mask-composite: add;
      }

      /* The main canvas draws the garland bulbs and snow; stars have their own far canvas
  (D-044). A single
         layer is far cheaper than dozens of animated SVG groups and DOM flakes, and the
         glass still blurs it because the canvas sits below the pane. */
      .wn-canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }

      /* The glass is part of the background composition, not of the app's scroll box.
         It has two modes, both driven by the measured variables:
           - conversation: starts at the bottom edge of the conversation header
             (--wn-glaze-top) and spans the chat column;
           - any other full-page section: starts at the top and spans the main content
             column (the center column).
         There is no top fade in either mode; only the sides and the bottom fade out.
         The interface is painted above the glass and is never blurred or masked. */
      .wn-glaze {
        position: absolute;
        top: var(--wn-glaze-top);
        height: calc(100vh - var(--wn-glaze-top));
        left: calc(var(--wn-glaze-left) - var(--wn-glaze-fade));
        width: calc(var(--wn-glaze-width) + 2 * var(--wn-glaze-fade));
        background: var(--wn-glaze-fill);
        -webkit-backdrop-filter: blur(var(--wn-glaze-blur)) saturate(1.06);
        backdrop-filter: blur(var(--wn-glaze-blur)) saturate(1.06);
        -webkit-mask-image:
          linear-gradient(to right, rgba(0, 0, 0, 0) 0, #000 var(--wn-glaze-fade), #000 calc(100% - var(--wn-glaze-fade)), rgba(0, 0, 0, 0) 100%),
          linear-gradient(to bottom, #000 0, #000 calc(100% - var(--wn-glaze-fade)), rgba(0, 0, 0, 0) 100%);
        -webkit-mask-composite: source-in;
        mask-image:
          linear-gradient(to right, rgba(0, 0, 0, 0) 0, #000 var(--wn-glaze-fade), #000 calc(100% - var(--wn-glaze-fade)), rgba(0, 0, 0, 0) 100%),
          linear-gradient(to bottom, #000 0, #000 calc(100% - var(--wn-glaze-fade)), rgba(0, 0, 0, 0) 100%);
        mask-composite: intersect;
      }
      #winter-night-backdrop.wn-no-pane .wn-glaze { display: none; }

      /* Snow and the garland live on .wn-canvas (see createAnimation); stars use .wn-stars. */
    `;

    const isDark = () => document.body.hasAttribute(DARK_ATTR);

    /** Write the --dsw-specific-* values for the active color scheme onto body. */
    function paintSurfaces() {
      const mode = isDark() ? 'dark' : 'light';
      const style = document.body.style;
      for (const [name, pair] of Object.entries(SURFACE_VARS)) style.setProperty(name, pair[mode]);
    }

    /** Swap the baked tree and snowman files on a color-scheme flip; one file per layer and
     *  scheme (D-023, D-038, D-040, D-041). data-layer picks elka-{mode}-{layer}.svg or
     *  snegovik-{mode}-{layer}.svg; data-depth is the numeric buried fraction used only by
     *  geometry. */
    function paintTrees() {
      const mode = isDark() ? 'dark' : 'light';
      for (const tree of document.querySelectorAll('.wn-tree, .wn-snowman')) {
        const isSnowman = tree.dataset.kind === 'snowman';
        const layer = tree.dataset.layer || 'far';
        const next = assetUrl(isSnowman ? `snegovik-${mode}-${layer}.svg` : `elka-${mode}-${layer}.svg`);
        if (tree.getAttribute('src') !== next) tree.setAttribute('src', next);
      }
    }

    /** Theme-dependent scene art (D-041): the moon has separate day/night files. The old
     *  luna.svg stays in assets unused. */
    function paintArt() {
      const mode = isDark() ? 'dark' : 'light';
      for (const { object, light, dark } of SCENE_ART) {
        const image = document.querySelector(`.wn-art[data-object="${object}"]`);
        if (!image) continue;
        const next = assetUrl(mode === 'dark' ? dark : light);
        if (image.getAttribute('src') !== next) image.setAttribute('src', next);
      }
    }

    /** Small deterministic PRNG, so the sky does not reshuffle on every reload. */
    function rng(seed) {
      let a = seed >>> 0;
      return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function assetUrl(name) {
      const reference = `plugins/${PLUGIN_ID}/assets/${name}`;
      const base = typeof require.asset === 'function' ? require.asset(reference) : reference;
      return `${base}?v=${ART_VERSION}`;
    }

    /** Snow hills: three background layers under the glass, masked by files in assets/ (D-018). */
    const HILLS_ART = [
      ['far', 'hill-far.svg'],
      ['mid', 'hill-mid.svg'],
      ['near', 'hill-near.svg'],
    ];

    /** Very far elkas (D-038): 11 trees from the corrected winter-night-trees-2 export (shade 4).
     *  Export x/y are the base centre in a 1920x1080 field, size is height. Coordinates are
     *  converted so the base at 1920x1080 matches the export: side/anchor keep x,
     *  depth = (y - ridgeViewportY) / size relative to the far ridge (there is no veryfar
     *  hill; these trees paint behind every hill). Deep bases (depth > 1) are intentional:
     *  bury is no longer clamped. Compact: all veryfar/far/mid stay visible at 1280/900;
     *  only the three deepest near trees are hidden there (compact:false) so their bases
     *  clear the bottom plate (D-038). */
    const VERYFAR_TREES = [
      { side: 'left', anchor: 333, size: 69, depth: 0.33148, compact: true },
      { side: 'right', anchor: 606, size: 43.7, depth: 0.63335, compact: true },
      { side: 'right', anchor: 438, size: 59.6, depth: 0.20141, compact: true },
      { side: 'right', anchor: 563, size: 55.7, depth: 0.60458, compact: true },
      { side: 'left', anchor: 504, size: 54.1, depth: 0.62392, compact: true },
      { side: 'right', anchor: 859, size: 44.1, depth: 0.30288, compact: true },
      { side: 'right', anchor: 742, size: 89.6, depth: 0.41756, compact: true },
      { side: 'right', anchor: 78, size: 68.7, depth: 0.23222, compact: true },
      { side: 'left', anchor: 90, size: 54.1, depth: 0.32047, compact: true },
      { side: 'right', anchor: 292, size: 55.7, depth: 0.11778, compact: true },
      { side: 'left', anchor: 868, size: 75.4, depth: 0.26484, compact: true },
    ];
    /** Far elkas (D-038): 43 trees from the export (shade 3), replacing the D-036 checker
     *  list. Same x/y/size conversion; depth is relative to the far ridge and may exceed 1
     *  (deep bases behind the mid hill are intentional; no clamp). */
    const FAR_TREES = [
      { side: 'left', anchor: 382, size: 74.1, depth: 0.00901, compact: true },
      { side: 'right', anchor: 670, size: 104.5, depth: 0.09048, compact: true },
      { side: 'left', anchor: 208, size: 67.2, depth: 0.0591, compact: true },
      { side: 'left', anchor: 283, size: 67.2, depth: 0.20458, compact: true },
      { side: 'left', anchor: 149, size: 64.7, depth: 0.1333, compact: true },
      { side: 'left', anchor: 556, size: 81.1, depth: 0.23444, compact: true },
      { side: 'right', anchor: 702, size: 66.3, depth: 0.48403, compact: true },
      { side: 'left', anchor: 434, size: 67.2, depth: 0.53849, compact: true },
      { side: 'right', anchor: 541, size: 61.7, depth: 0.5777, compact: true },
      { side: 'right', anchor: 634, size: 73.1, depth: 0.55674, compact: true },
      { side: 'left', anchor: 38, size: 86.1, depth: 0.09761, compact: true },
      { side: 'right', anchor: 921, size: 55.4, depth: 0.06097, compact: true },
      { side: 'right', anchor: 147, size: 74.7, depth: 0.12941, compact: true },
      { side: 'right', anchor: 500, size: 61.7, depth: 0.66498, compact: true },
      { side: 'right', anchor: 342, size: 74.7, depth: 0.14487, compact: true },
      { side: 'left', anchor: 327, size: 67.2, depth: 0.73661, compact: true },
      { side: 'right', anchor: 30, size: 100, depth: 0.27115, compact: true },
      { side: 'right', anchor: 218, size: 64.1, depth: 0.22096, compact: true },
      { side: 'right', anchor: 374, size: 55.7, depth: 0.48452, compact: true },
      { side: 'left', anchor: 185, size: 74.4, depth: 0.58615, compact: true },
      { side: 'left', anchor: 678, size: 76.6, depth: 0.33308, compact: true },
      { side: 'left', anchor: 929, size: 75.4, depth: 0.22858, compact: true },
      { side: 'left', anchor: 116, size: 75.5, depth: 0.60593, compact: true },
      { side: 'right', anchor: 110, size: 64.5, depth: 0.61044, compact: true },
      { side: 'left', anchor: 9, size: 71.9, depth: 0.56791, compact: true },
      { side: 'left', anchor: 610, size: 94, depth: 0.54736, compact: true },
      { side: 'left', anchor: 806, size: 76.6, depth: 0.31118, compact: true },
      { side: 'right', anchor: 184, size: 64.5, depth: 0.51576, compact: true },
      { side: 'right', anchor: 825, size: 74.3, depth: 0.7738, compact: true },
      { side: 'right', anchor: 514, size: 61.7, depth: 1.25129, compact: true },
      { side: 'left', anchor: 489, size: 81.1, depth: 1.02849, compact: true },
      { side: 'left', anchor: 64, size: 64.7, depth: 0.88957, compact: true },
      { side: 'left', anchor: 737, size: 75.4, depth: 0.56988, compact: true },
      { side: 'right', anchor: 251, size: 64.5, depth: 0.71125, compact: true },
      { side: 'right', anchor: 745, size: 73.1, depth: 1.21734, compact: true },
      { side: 'right', anchor: 601, size: 68.3, depth: 1.44324, compact: true },
      { side: 'left', anchor: 248, size: 85.8, depth: 1.10238, compact: true },
      { side: 'left', anchor: 397, size: 85.8, depth: 1.30299, compact: true },
      { side: 'left', anchor: 658, size: 53.5, depth: 1.67178, compact: true },
      { side: 'right', anchor: 64, size: 74.7, depth: 1.2926, compact: true },
      { side: 'right', anchor: 672, size: 79.7, depth: 1.57268, compact: true },
      { side: 'left', anchor: 570, size: 94.6, depth: 1.34739, compact: true },
      { side: 'right', anchor: 802, size: 73.1, depth: 1.88994, compact: true },
    ];
    /** Mid elkas (D-038): 26 trees from the export (shade 2), replacing the D-036 checker
     *  list. Depth is relative to the mid ridge (same dxM/sM mapping as the hill); deep
     *  bases behind the near hill are intentional (no clamp). */
    const MID_TREES = [
      { side: 'left', anchor: 352, size: 80, depth: 0.26375, compact: true },
      { side: 'right', anchor: 452, size: 79, depth: 0.21432, compact: true },
      { side: 'left', anchor: 225, size: 80, depth: 0.41039, compact: true },
      { side: 'right', anchor: 914, size: 92.2, depth: 0.26952, compact: true },
      { side: 'left', anchor: 296, size: 90.2, depth: 0.61825, compact: true },
      { side: 'right', anchor: 295, size: 96.2, depth: 0.46383, compact: true },
      { side: 'left', anchor: 124, size: 99.4, depth: 0.44459, compact: true },
      { side: 'right', anchor: 169, size: 92.2, depth: 0.54007, compact: true },
      { side: 'left', anchor: 449, size: 92.2, depth: 0.51687, compact: true },
      { side: 'left', anchor: 846, size: 92.2, depth: 0.65115, compact: true },
      { side: 'left', anchor: 317, size: 80, depth: 1.10968, compact: true },
      { side: 'right', anchor: 73, size: 92.2, depth: 0.60956, compact: true },
      { side: 'right', anchor: 384, size: 87.2, depth: 1.06042, compact: true },
      { side: 'left', anchor: 196, size: 99.4, depth: 0.99945, compact: true },
      { side: 'left', anchor: 37, size: 109.6, depth: 0.67196, compact: true },
      { side: 'right', anchor: 828, size: 79, depth: 0.87499, compact: true },
      { side: 'left', anchor: 753, size: 92.2, depth: 0.73082, compact: true },
      { side: 'left', anchor: 926, size: 92.2, depth: 1.16449, compact: true },
      { side: 'right', anchor: 127, size: 79, depth: 1.1764, compact: true },
      { side: 'left', anchor: 353, size: 92.2, depth: 1.35476, compact: true },
      { side: 'right', anchor: 558, size: 96.2, depth: 1.11777, compact: true },
      { side: 'left', anchor: 267, size: 108.8, depth: 1.51047, compact: true },
      { side: 'left', anchor: 109, size: 94, depth: 1.4969, compact: true },
      { side: 'right', anchor: 4, size: 96.2, depth: 1.31281, compact: true },
      { side: 'left', anchor: 645, size: 92.2, depth: 1.09218, compact: true },
      { side: 'right', anchor: 914, size: 96.2, depth: 1.85914, compact: true },
    ];
    /** Near elkas (D-038): 10 trees from the corrected winter-night-trees-2 export
     *  (shade 1). The user raised the near rows so their trunks do not slip under the
     *  bottom plate; those y values are kept exactly at 1920. Depth is relative to the
     *  near ridge; the near container paints after the near hill. The three deepest
     *  (right 77, left 121, right 570) are compact:false — hidden below 1500px so their
     *  scaled bases stay above the bottom plate; the other seven near trees remain. */
    const NEAR_TREES = [
      { side: 'left', anchor: 462, size: 66.4, depth: 0.62842, compact: true },
      { side: 'left', anchor: 588, size: 122.9, depth: 0.46053, compact: true },
      { side: 'right', anchor: 705, size: 100.2, depth: 0.44202, compact: true },
      { side: 'left', anchor: 205, size: 122.9, depth: 0.45458, compact: true },
      { side: 'right', anchor: 446, size: 125.1, depth: 0.51585, compact: true },
      { side: 'left', anchor: 321, size: 122.9, depth: 0.73169, compact: true },
      { side: 'left', anchor: 32, size: 122.9, depth: 0.64212, compact: true },
      { side: 'right', anchor: 77, size: 119.1, depth: 0.73691, compact: false },
      { side: 'left', anchor: 121, size: 122.9, depth: 0.86733, compact: false },
      { side: 'right', anchor: 570, size: 125.1, depth: 1.02627, compact: false },
    ];
    /** Snowmen (D-040, D-041). Each entry carries the editor layer 1–4 (1 near, 2 mid,
     *  3 far, 4 very far); SNOWMAN_LAYERS maps it to the tree container and asset suffix.
     *  The current data is the single near snowman from trees-3:
     *  { x: 487, y: 1011, size: 120.1, layer: 1 }. The 90 trees there are unchanged from
     *  trees-2 (D-038). x/y are the base centre at 1920×1080, size is the height (square
     *  viewBox); anchor = x, depth is measured from the layer's ridge. Snowmen live in
     *  their layer's tree container, use snegovik-{theme}-{layer}.svg and sort with that
     *  layer's trees by baseY, so layer 1–4 work the same way when more are added. */
    const SNOWMAN_LAYERS = { 1: 'near', 2: 'mid', 3: 'far', 4: 'veryfar' };
    const SNOWMEN = [
      { layer: 1, side: 'left', anchor: 487, size: 120.1, depth: 1.11204 },
    ];
    const TREE_COMPACT_WIDTH = 1500; // below this width sizes scale and wide-only trees would hide
    const SNOWMAN_PLATE_CLEARANCE = 50; // px kept between the snowman base and the viewport bottom

    /** Ridge lines of hill-far.svg / hill-mid.svg / hill-near.svg, same cubic segments as
     *  the assets. */
    const FAR_RIDGE_SEGMENTS = [
      [[0, 34], [168, 34], [232, 0], [400, 0]],
      [[400, 0], [589, 0], [661, 55], [850, 55]],
      [[850, 55], [1039, 55], [1111, 0], [1300, 0]],
      [[1300, 0], [1459.6, 0], [1520.4, 47], [1680, 47]],
      [[1680, 47], [1780.8, 47], [1819.2, 25], [1920, 25]],
    ];
    const MID_RIDGE_SEGMENTS = [
      [[0, 42], [126, 42], [174, 0], [300, 0]],
      [[300, 0], [434.4, 0], [485.6, 76], [620, 76]],
      [[620, 76], [754.4, 76], [805.6, 16], [940, 16]],
      [[940, 16], [1066, 16], [1114, 74], [1240, 74]],
      [[1240, 74], [1366, 74], [1414, 8], [1540, 8]],
      [[1540, 8], [1699.6, 8], [1760.4, 46], [1920, 46]],
    ];
    const NEAR_RIDGE_SEGMENTS = [
      [[0, 20], [193.2, 20], [266.8, 0], [460, 0]],
      [[460, 0], [678.4, 0], [761.6, 33], [980, 33]],
      [[980, 33], [1173.2, 33], [1246.8, 3], [1440, 3]],
      [[1440, 3], [1641.6, 3], [1718.4, 23], [1920, 23]],
    ];

    function cubicAt(p0, p1, p2, p3, t) {
      const u = 1 - t;
      return u ** 3 * p0 + 3 * u ** 2 * t * p1 + 3 * u * t ** 2 * p2 + t ** 3 * p3;
    }

    /** Ridge height (in the mask's viewBox units) at u = 0…1920. */
    function ridgeAt(segments, u) {
      const x = Math.max(0, Math.min(1920, u));
      for (const [p0, p1, p2, p3] of segments) {
        if (x >= p0[0] && x <= p3[0]) {
          let lo = 0;
          let hi = 1;
          for (let i = 0; i < 60; i += 1) {
            const t = (lo + hi) / 2;
            if (cubicAt(p0[0], p1[0], p2[0], p3[0], t) < x) lo = t;
            else hi = t;
          }
          const t = (lo + hi) / 2;
          return cubicAt(p0[1], p1[1], p2[1], p3[1], t);
        }
      }
      return 0;
    }

    function farRidge(u) {
      return ridgeAt(FAR_RIDGE_SEGMENTS, u);
    }

    function midRidge(u) {
      return ridgeAt(MID_RIDGE_SEGMENTS, u);
    }

    function nearRidge(u) {
      return ridgeAt(NEAR_RIDGE_SEGMENTS, u);
    }

    /** Art is plain files under assets/: one <img> per object, positioned by CSS. Only the
     *  moon is here in .wn-decor; snegovik.svg/luna.svg and elka.svg stay in assets out of
     *  the scene, while the four tree layers and snowmen are added explicitly in
     *  createScene (D-018, D-038, D-040, D-041). The moon switches day/night with the theme. */
    const SCENE_ART = [
      { object: 'moon', light: 'luna-day.svg', dark: 'luna-night.svg' },
    ];

    function createScene() {
      const scene = document.createElement('div');
      scene.className = 'wn-scene';
      // The star canvas is the very first child (the farthest layer), then the meteor
      // canvas; both stay behind .wn-hills, .wn-decor (moon) and the main .wn-canvas.
      // Stars are therefore below falling meteors and below all scenery (D-043, D-044).
      const starCanvas = document.createElement('canvas');
      starCanvas.className = 'wn-stars';
      const meteorCanvas = document.createElement('canvas');
      meteorCanvas.className = 'wn-meteors';
      const hills = document.createElement('div');
      hills.className = 'wn-hills';
      const treeMode = isDark() ? 'dark' : 'light';
      const addTrees = (layer, list) => {
        const container = document.createElement('div');
        container.className = 'wn-trees';
        container.dataset.layer = layer;
        container.setAttribute('aria-hidden', 'true');
        for (const { side, anchor, size, depth, compact } of list) {
          const tree = document.createElement('img');
          tree.className = 'wn-tree';
          tree.dataset.layer = layer;
          tree.dataset.depth = String(depth);
          tree.dataset.side = side;
          tree.dataset.anchor = String(anchor);
          tree.dataset.size = String(size);
          if (!compact) tree.dataset.compact = 'hide';
          tree.alt = '';
          tree.draggable = false;
          tree.src = assetUrl(`elka-${treeMode}-${layer}.svg`);
          container.append(tree);
        }
        return container;
      };
      const veryfarTrees = addTrees('veryfar', VERYFAR_TREES);
      const farTrees = addTrees('far', FAR_TREES);
      const midTrees = addTrees('mid', MID_TREES);
      const nearTrees = addTrees('near', NEAR_TREES);
      const treeContainers = { veryfar: veryfarTrees, far: farTrees, mid: midTrees, near: nearTrees };
      for (const data of SNOWMEN) {
        const layer = SNOWMAN_LAYERS[data.layer];
        const container = treeContainers[layer];
        if (!container) continue;
        const snowman = document.createElement('img');
        snowman.className = 'wn-snowman';
        snowman.dataset.layer = layer;
        snowman.dataset.kind = 'snowman';
        snowman.dataset.side = data.side;
        snowman.dataset.anchor = String(data.anchor);
        snowman.dataset.size = String(data.size);
        snowman.dataset.depth = String(data.depth);
        snowman.alt = '';
        snowman.draggable = false;
        snowman.src = assetUrl(`snegovik-${treeMode}-${layer}.svg`);
        container.append(snowman);
      }
      // Paint order (back → front) matches the user's editor/export: very far trees → far
      // hill → far trees → mid hill → mid trees → near hill → near trees; snowmen join
      // their layer's tree container and share its baseY sort (D-038, D-040, D-041).
      hills.append(veryfarTrees);
      for (const [layer, file] of HILLS_ART) {
        const hill = document.createElement('div');
        hill.className = 'wn-hill';
        hill.dataset.layer = layer;
        hill.style.setProperty('--wn-hill-mask', `url("${assetUrl(file)}")`);
        hills.append(hill);
        if (layer === 'far') hills.append(farTrees);
        else if (layer === 'mid') hills.append(midTrees);
        else if (layer === 'near') hills.append(nearTrees);
      }
      const decor = document.createElement('div');
      decor.className = 'wn-decor';
      for (const { object, light, dark } of SCENE_ART) {
        const image = document.createElement('img');
        image.className = 'wn-art';
        image.dataset.object = object;
        image.alt = '';
        image.draggable = false;
        image.src = assetUrl(treeMode === 'dark' ? dark : light);
        decor.append(image);
      }
      const canvas = document.createElement('canvas');
      canvas.className = 'wn-canvas';
      // Paint order: stars (deepest), meteors, hills (background under the glass),
      // decor (moon, masked against the active glass rectangle), canvas (garland and snow
      // keep passing under the glass). The hills sit outside .wn-decor on purpose
      // (D-018); stars and meteors sit outside it too (D-043, D-044).
      scene.append(starCanvas, meteorCanvas, hills, decor, canvas);
      return { scene, canvas, meteorCanvas, starCanvas };
    }

    /* Exactly four colors, no visual repeats: green, red, blue, yellow. Indices point at
       BULB_VARS (yellow, red, blue, green). */
    const BULB_COLORS = [3, 1, 2, 0];
    const BULB_VARS = ['--wn-bulb-1', '--wn-bulb-2', '--wn-bulb-3', '--wn-bulb-4'];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* Snow dynamics (D-042). A stage alternates between a full snowfall and a lull; the
       target density (0.12–1.0) is reached with a smoothstep ramp. The active flake count
       grows by spawning and falls only when flakes leave the bottom — nothing is removed
       in mid-air. The wind is global and varies slowly with gusts; every flake has its own
       depth, inertia, wind factor and sway. */
    const SNOW_DENSITY = { calm: [0.12, 0.24], full: [0.82, 1] };
    const SNOW_STAGE_SECONDS = [60, 180];
    const SNOW_RAMP_SECONDS = [10, 20];
    const SNOW_COUNT = { min: 176, max: 360, divisor: 6 };
    const SNOW_FADE_IN = [0.6, 1.5];
    const SNOW_WIND = { slowA: 14, slowB: 6, gust: 24 };

    /* Falling stars (D-043). The next event arrives after 10–240 s, uniform, average
       125 s. The first one arrives 1–2.5 s after start. An event occasionally
       launches a pair, so the sky shows 1–2 meteors at once. Angles are from vertical;
       lengths are fractions of min(width, height). Hold/fade are the post-flight linger;
       the flash is shorter. */
    const METEOR_SPAWN_SECONDS = [10, 240];
    const METEOR_FIRST_SPAWN_SECONDS = [1, 2.5];
    const METEOR_PAIR_CHANCE = 0.4;
    const METEOR_MAX_ACTIVE = 2;
    const METEOR_PAIR_START_SPREAD = [30, 50]; // px perpendicular to the sector direction
    const METEOR_PAIR_ANGLE_SEPARATION = [9, 17]; // full angle between the pair, degrees
    const METEOR_PAIR_SPEED_SPREAD = [0.92, 1.08]; // length factor; sector flight time is shared
    const METEOR_PAIR_ATTEMPTS = 8;
    const METEOR_FLIGHT_SECONDS = [0.233, 0.467]; // 1.5× faster than 0.35–0.7
    const METEOR_ANGLE_DEG = [28, 58];
    const METEOR_LENGTH_FACTOR = [0.28, 0.55];
    const METEOR_HOLD_SECONDS = [0.15, 0.267]; // trail linger /3 (D-043)
    const METEOR_FADE_SECONDS = [0.267, 0.433]; // tail-to-nose fade /3 (D-043)
    const METEOR_FLASH_SECONDS = [0.2, 0.4];
    const METEOR_HEAD_GLOW = [8, 12];
    const METEOR_FLASH_RADIUS = [16, 22];
    const METEOR_POINT_STEP = 7;
    const METEOR_RGB = '226, 242, 252';

    /* Sky stars (D-044). Regular stars get four faint rays, each with its own slow
       4–9 s breath. The main star is fixed on screen and has a small halo plus long
       rays with four shorter diagonals. Everything is dark-only and pauses in
       prefers-reduced-motion via the shared star branch. */
    const STAR_RAY_SECONDS = [4, 9];
    const STAR_MAIN = {
      x: 0.36,
      y: 0.27,
      ray: 0.072,
      halo: 0.03,
      duration: 7,
      offset: 0.18,
    };
    const STAR_MAIN_RGB = '232, 243, 255';

    /* Winter constellations (D-045): recognizable shapes on the far star canvas, with
       no labels. Their connecting lines are deliberately almost off. Coordinates are
       fractions of a local box; x/y in the box are 0..1, the box is centred on (cx, cy)
       in the viewport and sized by fractions of min(width, height). */
    const STAR_CONSTELLATIONS = [
      {
        name: 'Cassiopeia',
        phase: 0,
        cx: 0.22,
        cy: 0.18,
        w: 0.16,
        h: 0.08,
        stars: [
          [0.04, 0.20, 1.00],
          [0.25, 0.86, 1.25],
          [0.49, 0.30, 1.05],
          [0.74, 0.86, 1.10],
          [0.97, 0.22, 0.95],
        ],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4]],
      },
      {
        name: 'Orion',
        phase: 5.862068965517242,
        cx: 0.64,
        cy: 0.25,
        w: 0.16,
        h: 0.20,
        stars: [
          [0.20, 0.22, 1.35], // Betelgeuse
          [0.82, 0.12, 1.15], // Bellatrix
          [0.40, 0.48, 1.05], // Alnitak, belt left
          [0.50, 0.52, 1.00], // Alnilam, belt centre
          [0.60, 0.56, 1.00], // Mintaka, belt right
          [0.22, 0.92, 1.15], // Saiph
          [0.84, 0.86, 1.35], // Rigel
          [0.52, 0.01, 0.85], // Meissa, head
        ],
        edges: [[0, 1], [7, 0], [7, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6]],
      },
      {
        name: 'Taurus',
        phase: 11.724137931034484,
        cx: 0.22,
        cy: 0.29,
        w: 0.14,
        h: 0.10,
        stars: [
          [0.10, 0.58, 1.35], // Aldebaran
          [0.28, 0.47, 0.95], // Hyades, upper arm
          [0.48, 0.37, 1.00], // Hyades, upper arm tip
          [0.27, 0.69, 0.95], // Hyades, lower arm
          [0.48, 0.79, 1.00], // Hyades, lower arm tip
          [0.94, 0.08, 1.20], // Elnath
          [0.80, 0.20, 1.05], // Zeta Tauri
        ],
        edges: [[0, 1], [1, 2], [0, 3], [3, 4], [2, 5], [2, 6]],
      },
    ];
    const STAR_CONSTELLATION_LINE_WIDTH = 0.6;
    const STAR_CONSTELLATION_LINE_ALPHA = 0.05;
    const STAR_CONSTELLATION_TWINKLE_SECONDS = [4, 9];
    /* Line pulse (D-045): the 8.7 s cycle scaled by 30 / 8.7 to exactly 30 s:
       smooth rise 5.517 s, hold at maximum 1.724 s, smooth fade 5.517 s, then
       exactly 0 for 17.241 s. Phases in the data are cycle (rise) start offsets. */
    const STAR_CONSTELLATION_RISE_SECONDS = 5.517241379310345;
    const STAR_CONSTELLATION_PEAK_SECONDS = 1.724137931034483;
    const STAR_CONSTELLATION_FADE_SECONDS = 5.517241379310345;
    const STAR_CONSTELLATION_OFF_SECONDS = 17.24137931034483;
    const STAR_CONSTELLATION_CYCLE_SECONDS = STAR_CONSTELLATION_RISE_SECONDS
      + STAR_CONSTELLATION_PEAK_SECONDS
      + STAR_CONSTELLATION_FADE_SECONDS
      + STAR_CONSTELLATION_OFF_SECONDS;

    /**
     * The main canvas draws the garland wire and its bulbs and the snowfall; the sky
     * stars sit on their own .wn-stars canvas (D-044). The glass above still blurs the
     * whole canvas (backdrop-filter), so the look stays the same while one layer replaces
     * ~100 animated DOM/SVG nodes.
     */
    function createAnimation(canvas) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return { destroy() {} };
      let width = 0;
      let height = 0;
      let bulbs = [];
      let snow = [];
      let wire = null;
      let colors = null;
      let dark = null;
      let raf = 0;
      let resizeRaf = 0;
      let lastDraw = 0;
      let running = false;
      let snowClock = 0;
      const snowStage = {
        name: 'snow',
        density: 1,
        from: 1,
        target: 1,
        elapsed: 0,
        ramp: 0,
        duration: SNOW_STAGE_SECONDS[0] + Math.random() * (SNOW_STAGE_SECONDS[1] - SNOW_STAGE_SECONDS[0]),
      };

      function readColors() {
        const style = getComputedStyle(document.body);
        colors = {
          snow: style.getPropertyValue('--wn-snow').trim(),
          wire: style.getPropertyValue('--wn-wire').trim(),
          bulbs: BULB_VARS.map((name) => style.getPropertyValue(name).trim()),
        };
      }

      function layoutGarland() {
        const rand = rng(31);
        wire = {
          x0: -40,
          x1: width + 40,
          y0: -12,
          y1: -12,
          cx: width / 2,
          // Sags under the glass pane: deep enough to be blurred, high enough that the
          // bulbs still read as colour through the pane.
          cy: Math.max(180, Math.min(300, height * 0.29)),
        };
        const steps = 600;
        const points = [];
        let length = 0;
        for (let i = 0; i <= steps; i += 1) {
          const t = i / steps;
          const u = 1 - t;
          const x = u * u * wire.x0 + 2 * u * t * wire.cx + t * t * wire.x1;
          const y = u * u * wire.y0 + 2 * u * t * wire.cy + t * t * wire.y1;
          if (i > 0) length += Math.hypot(x - points[i - 1].x, y - points[i - 1].y);
          points.push({ x, y, len: length });
        }
        bulbs = [];
        const spacing = 74;
        let next = 24;
        let bulbIndex = 0;
        for (let i = 1; i < points.length; i += 1) {
          while (points[i].len >= next && next < length - 12) {
            const p = points[i];
            bulbs.push({
              x: p.x,
              y: p.y,
              color: BULB_COLORS[bulbIndex % BULB_COLORS.length],
              duration: 1.6 + rand() * 1.4,
              offset: rand(),
            });
            bulbIndex += 1;
            next += spacing + (rand() - 0.5) * 16;
          }
        }
      }

      function layout() {
        const oldWidth = width;
        const oldHeight = height;
        width = Math.max(320, Math.round(window.innerWidth));
        height = Math.max(240, Math.round(window.innerHeight));
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (oldWidth > 0 && oldHeight > 0 && snow.length) {
          const scaleX = width / oldWidth;
          const scaleY = height / oldHeight;
          for (const flake of snow) {
            flake.x *= scaleX;
            flake.y *= scaleY;
          }
        }
        layoutGarland();
      }

      const snowCapacity = () => Math.min(
        SNOW_COUNT.max,
        Math.max(SNOW_COUNT.min, Math.round(width / SNOW_COUNT.divisor)),
      );

      function snowWind(t) {
        const slow = SNOW_WIND.slowA * Math.sin(t * 0.065 + 0.4) + SNOW_WIND.slowB * Math.sin(t * 0.17 + 1.9);
        const gust = SNOW_WIND.gust * Math.pow(Math.max(0, Math.sin(t * 0.49 + 0.7)), 4);
        return slow + gust;
      }

      function newSnowflake(seeded, index) {
        const far = seeded ? index % 3 === 0 : Math.random() < 1 / 3;
        const size = far ? 1.2 + Math.random() * 1.4 : 2 + Math.random() * 2.8;
        const depth = far ? 0.3 + Math.random() * 0.35 : 0.55 + Math.random() * 0.45;
        const flake = {
          x: Math.random() * width,
          y: seeded ? -size + Math.random() * (height + 2 * size) : -size,
          size,
          alpha: far ? 0.22 + Math.random() * 0.3 : 0.4 + Math.random() * 0.45,
          // The shortest durations keep the previous maximum vy; sqrt() biases the draw
          // toward longer durations, lowering the average fall speed (D-042).
          duration: far ? 20 + 28 * Math.sqrt(Math.random()) : 10 + 18 * Math.sqrt(Math.random()),
          depth,
          inertia: 1 + depth * 3.2,
          windFactor: 0.35 + depth * 0.8,
          swayAmp: far ? 4 + Math.random() * 6 : 3 + Math.random() * 6,
          swayRate: 0.5 + Math.random() * 1.0,
          swayPhase: Math.random() * Math.PI * 2,
          vx: 0,
          age: 0,
          fade: seeded ? 1 : 0,
          fadeInRate: 1 / (SNOW_FADE_IN[0] + Math.random() * (SNOW_FADE_IN[1] - SNOW_FADE_IN[0])),
        };
        flake.vx = snowWind(snowClock) * flake.windFactor;
        return flake;
      }

      function seedSnow() {
        snow = [];
        const capacity = snowCapacity();
        for (let i = 0; i < capacity; i += 1) snow.push(newSnowflake(true, i));
      }

      function beginSnowStage(name) {
        const range = SNOW_DENSITY[name] || SNOW_DENSITY.full;
        snowStage.name = name;
        snowStage.from = snowStage.density;
        snowStage.target = range[0] + Math.random() * (range[1] - range[0]);
        snowStage.elapsed = 0;
        snowStage.ramp = SNOW_RAMP_SECONDS[0] + Math.random() * (SNOW_RAMP_SECONDS[1] - SNOW_RAMP_SECONDS[0]);
        snowStage.duration = SNOW_STAGE_SECONDS[0] + Math.random() * (SNOW_STAGE_SECONDS[1] - SNOW_STAGE_SECONDS[0]);
      }

      function updateSnowStage(dt) {
        snowStage.elapsed += dt;
        if (snowStage.elapsed >= snowStage.duration) {
          beginSnowStage(snowStage.name === 'snow' ? 'calm' : 'snow');
        }
        const u = snowStage.ramp > 0 ? Math.min(1, snowStage.elapsed / snowStage.ramp) : 1;
        const eased = u * u * (3 - 2 * u);
        snowStage.density = snowStage.from + (snowStage.target - snowStage.from) * eased;
      }

      function updateSnow(dt) {
        snowClock += dt;
        const previousDensity = snowStage.density;
        updateSnowStage(dt);
        const wind = snowWind(snowClock);
        const capacity = snowCapacity();
        const target = Math.max(1, Math.round(capacity * snowStage.density));
        const densityDropping = snowStage.density < previousDensity - 1e-9;
        // Lull: stop spawning while the target falls; every existing flake finishes its
        // fall (the only removal is at the bottom). Fade-in stays for new arrivals.
        if (!densityDropping && snow.length < target) {
          snow.push(newSnowflake(false, 0));
        }
        const next = [];
        for (const flake of snow) {
          if (flake.fade < 1) flake.fade = Math.min(1, flake.fade + dt * flake.fadeInRate);
          flake.age += dt;
          const vy = (height + 2 * flake.size) / flake.duration;
          const sway = Math.sin(flake.age * flake.swayRate + flake.swayPhase) * flake.swayAmp;
          const targetVx = wind * flake.windFactor + sway;
          flake.vx += (targetVx - flake.vx) * (1 - Math.exp(-dt / flake.inertia));
          flake.x += flake.vx * dt;
          flake.y += vy * dt;
          if (flake.y > height) continue;
          if (flake.x < -flake.size) flake.x += width + 2 * flake.size;
          else if (flake.x > width + flake.size) flake.x -= width + 2 * flake.size;
          next.push(flake);
        }
        snow = next;
      }

      function draw(t, dt = 0) {
        const now = t / 1000;
        const reduce = reduceMotion.matches;
        ctx.clearRect(0, 0, width, height);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = colors.wire;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(wire.x0, wire.y0);
        ctx.quadraticCurveTo(wire.cx, wire.cy, wire.x1, wire.y1);
        ctx.stroke();

        for (const bulb of bulbs) {
          let alpha = 1;
          if (!reduce) {
            const phase = (now / bulb.duration + bulb.offset) % 1;
            alpha = 0.28 + 0.72 * (0.5 - 0.5 * Math.cos(phase * Math.PI * 2));
          }
          ctx.fillStyle = colors.bulbs[bulb.color];
          ctx.globalAlpha = 0.38 * alpha;
          ctx.beginPath();
          ctx.arc(bulb.x, bulb.y, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(bulb.x, bulb.y, 3.4, 0, Math.PI * 2);
          ctx.fill();
        }

        if (!reduce) {
          if (dt > 0) updateSnow(dt);
          ctx.fillStyle = colors.snow;
          for (const flake of snow) {
            ctx.globalAlpha = flake.alpha * flake.fade;
            ctx.beginPath();
            ctx.arc(flake.x, flake.y, flake.size / 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      }

      function frame(t) {
        if (!running) return;
        // Snow motion is drawn at up to 60fps; the real delta time keeps wind and intensity
        // time-based. The 1 ms slack absorbs rAF timestamp jitter: the bare 1000/60
        // threshold delivered only ~42 fps on a 60 Hz headless display, while this keeps
        // every 60 Hz tick without turning 120 Hz into 120 fps. The clamp only absorbs
        // long pauses (hidden tab, resume).
        if (t - lastDraw >= 1000 / 60 - 1) {
          const dt = Math.min(0.1, lastDraw ? (t - lastDraw) / 1000 : 1 / 60);
          draw(t, dt);
          lastDraw = t;
        }
        raf = requestAnimationFrame(frame);
      }

      function start() {
        if (running) return;
        if (reduceMotion.matches) {
          draw(performance.now());
          return;
        }
        if (document.hidden) return;
        running = true;
        raf = requestAnimationFrame(frame);
      }

      function stop() {
        running = false;
        cancelAnimationFrame(raf);
      }

      const darkObserver = new MutationObserver(() => {
        const next = isDark();
        if (next !== dark) {
          dark = next;
          readColors();
          if (!running) draw(performance.now());
        }
      });

      const onResize = () => {
        cancelAnimationFrame(resizeRaf);
        resizeRaf = requestAnimationFrame(() => {
          layout();
          if (!running) draw(performance.now());
        });
      };
      const onVisibility = () => {
        if (document.hidden) stop();
        else start();
      };
      const onReduceChange = () => {
        if (reduceMotion.matches) {
          stop();
          draw(performance.now());
        } else {
          start();
        }
      };

      readColors();
      dark = isDark();
      layout();
      seedSnow();
      start();
      darkObserver.observe(document.body, { attributes: true, attributeFilter: [DARK_ATTR] });
      window.addEventListener('resize', onResize);
      document.addEventListener('visibilitychange', onVisibility);
      reduceMotion.addEventListener('change', onReduceChange);

      return {
        destroy() {
          stop();
          cancelAnimationFrame(resizeRaf);
          darkObserver.disconnect();
          window.removeEventListener('resize', onResize);
          document.removeEventListener('visibilitychange', onVisibility);
          reduceMotion.removeEventListener('change', onReduceChange);
        },
      };
    }

    /**
     * Sky stars (D-044). The farthest dark-only canvas, before the meteor layer and
     * before .wn-hills/.wn-decor, so every dot, ray and halo sits behind falling meteors,
     * hills, trees, the moon and the main snow/garland canvas. In reduced-motion the
     * field is drawn once and left static; in light it is cleared (and hidden by CSS).
     */
    function createStars(canvas) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return { destroy() {} };
      let width = 0;
      let height = 0;
      let stars = [];
      let constellations = [];
      let mainStar = null;
      let color = '';
      let raf = 0;
      let lastDraw = 0;
      let running = false;
      let resizeRaf = 0;

      function readColor() {
        color = getComputedStyle(document.body).getPropertyValue('--wn-star').trim();
      }

      function layoutStars() {
        const rand = rng(7);
        const count = Math.round((width * height) / 42000);
        const minSide = Math.min(width, height);
        stars = [];
        for (let i = 0; i < count; i += 1) {
          const r = 0.7 + rand() * 1.3;
          // Small stars keep their old rays. Larger stars get shorter rays relative to
          // their radius, so the cross never overwhelms the dot (D-044).
          const large = Math.min(1, Math.max(0, (r - 1) / 1));
          const rayCompression = 1 - 0.68 * large;
          stars.push({
            x: rand() * width,
            y: rand() * height * 0.6,
            r,
            duration: 3 + rand() * 5,
            offset: rand(),
            rayDuration: STAR_RAY_SECONDS[0] + rand() * (STAR_RAY_SECONDS[1] - STAR_RAY_SECONDS[0]),
            rayOffset: rand(),
            rayLength: r * (2.4 + rand() * 2.2) * (0.72 + rand() * 0.56) * rayCompression,
            rayStrength: 0.34 + (r - 0.7) * 0.1,
          });
        }
        mainStar = {
          x: width * STAR_MAIN.x,
          y: height * STAR_MAIN.y,
          core: 2.6,
          rayLength: Math.min(84, Math.max(30, minSide * STAR_MAIN.ray)),
          haloRadius: Math.min(34, Math.max(20, minSide * STAR_MAIN.halo)),
          duration: STAR_MAIN.duration,
          offset: STAR_MAIN.offset,
        };
        // Keep the halo area of the main star free of random dots so it stays readable.
        stars = stars.filter(
          (star) => Math.hypot(star.x - mainStar.x, star.y - mainStar.y) > mainStar.haloRadius * 1.2,
        );
        layoutConstellations();
      }

      function layoutConstellations() {
        const rand = rng(43);
        const minSide = Math.min(width, height);
        constellations = STAR_CONSTELLATIONS.map((constellation) => {
          const boxWidth = constellation.w * minSide;
          const boxHeight = constellation.h * minSide;
          const centerX = width * constellation.cx;
          const centerY = height * constellation.cy;
          return {
            phase: constellation.phase,
            stars: constellation.stars.map(([x, y, r]) => ({
              x: centerX + (x - 0.5) * boxWidth,
              y: centerY + (y - 0.5) * boxHeight,
              r,
              duration: STAR_CONSTELLATION_TWINKLE_SECONDS[0]
                + rand() * (STAR_CONSTELLATION_TWINKLE_SECONDS[1] - STAR_CONSTELLATION_TWINKLE_SECONDS[0]),
              offset: rand(),
            })),
            edges: constellation.edges,
          };
        });
      }

      function layout() {
        width = Math.max(320, Math.round(window.innerWidth));
        height = Math.max(240, Math.round(window.innerHeight));
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        layoutStars();
      }

      function clear() {
        if (width > 0 && height > 0) ctx.clearRect(0, 0, width, height);
      }

      function drawStarRay(ux, uy, length, lineWidth) {
        const x1 = mainStar.x - ux * length;
        const y1 = mainStar.y - uy * length;
        const x2 = mainStar.x + ux * length;
        const y2 = mainStar.y + uy * length;
        const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
        gradient.addColorStop(0, `rgba(${STAR_MAIN_RGB}, 0)`);
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.92)');
        gradient.addColorStop(1, `rgba(${STAR_MAIN_RGB}, 0)`);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = lineWidth;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      function drawMainStar(now, reduce) {
        const pulse = reduce
          ? 1
          : 0.5 - 0.5 * Math.cos(((now / mainStar.duration + mainStar.offset) % 1) * Math.PI * 2);
        const strength = 0.55 + 0.45 * pulse;
        ctx.globalAlpha = strength;
        const halo = ctx.createRadialGradient(
          mainStar.x, mainStar.y, 0, mainStar.x, mainStar.y, mainStar.haloRadius,
        );
        halo.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
        halo.addColorStop(0.28, `rgba(${STAR_MAIN_RGB}, 0.24)`);
        halo.addColorStop(1, `rgba(${STAR_MAIN_RGB}, 0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(mainStar.x, mainStar.y, mainStar.haloRadius, 0, Math.PI * 2);
        ctx.fill();

        const ray = mainStar.rayLength * (0.82 + 0.18 * pulse);
        drawStarRay(0, 1, ray, 1.15);
        drawStarRay(1, 0, ray, 1.15);
        const diag = ray * 0.43;
        drawStarRay(Math.SQRT1_2, Math.SQRT1_2, diag, 0.72);
        drawStarRay(Math.SQRT1_2, -Math.SQRT1_2, diag, 0.72);

        ctx.globalAlpha = 0.82 + 0.18 * pulse;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.98)';
        ctx.beginPath();
        ctx.arc(mainStar.x, mainStar.y, mainStar.core, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      function drawConstellations(now, reduce) {
        if (!constellations.length) return;
        ctx.strokeStyle = color;
        ctx.lineWidth = STAR_CONSTELLATION_LINE_WIDTH;
        for (const constellation of constellations) {
          let intensity = 1;
          if (!reduce) {
            let cycleTime = (now - constellation.phase) % STAR_CONSTELLATION_CYCLE_SECONDS;
            if (cycleTime < 0) cycleTime += STAR_CONSTELLATION_CYCLE_SECONDS;
            if (cycleTime < STAR_CONSTELLATION_RISE_SECONDS) {
              const rise = cycleTime / STAR_CONSTELLATION_RISE_SECONDS;
              intensity = rise * rise * (3 - 2 * rise);
            } else if (cycleTime < STAR_CONSTELLATION_RISE_SECONDS + STAR_CONSTELLATION_PEAK_SECONDS) {
              intensity = 1;
            } else if (
              cycleTime
              < STAR_CONSTELLATION_RISE_SECONDS + STAR_CONSTELLATION_PEAK_SECONDS
                + STAR_CONSTELLATION_FADE_SECONDS
            ) {
              const fade = (
                cycleTime - STAR_CONSTELLATION_RISE_SECONDS - STAR_CONSTELLATION_PEAK_SECONDS
              ) / STAR_CONSTELLATION_FADE_SECONDS;
              intensity = 1 - fade * fade * (3 - 2 * fade);
            } else {
              intensity = 0;
            }
          }
          ctx.globalAlpha = STAR_CONSTELLATION_LINE_ALPHA * intensity;
          ctx.beginPath();
          for (const [from, to] of constellation.edges) {
            const a = constellation.stars[from];
            const b = constellation.stars[to];
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
          ctx.stroke();
        }

        ctx.fillStyle = color;
        for (const constellation of constellations) {
          for (const star of constellation.stars) {
            let alpha = 1;
            if (!reduce) {
              const phase = (now / star.duration + star.offset) % 1;
              alpha = 0.3 + 0.5 * (0.5 - 0.5 * Math.cos(phase * Math.PI * 2));
            }
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      }

      function draw(t) {
        const now = t / 1000;
        const reduce = reduceMotion.matches;
        clear();
        if (!isDark()) return;
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        drawConstellations(now, reduce);
        for (const star of stars) {
          let alpha = 1;
          if (!reduce) {
            const phase = (now / star.duration + star.offset) % 1;
            alpha = 0.25 + 0.7 * (0.5 - 0.5 * Math.cos(phase * Math.PI * 2));
          }
          let rayPulse = 1;
          if (!reduce) {
            const rayPhase = (now / star.rayDuration + star.rayOffset) % 1;
            rayPulse = 0.5 - 0.5 * Math.cos(rayPhase * Math.PI * 2);
          }
          const rayLen = star.rayLength
            * (0.78 + 0.22 * rayPulse)
            * (0.8 + 0.2 * alpha);
          if (rayLen > 0.45) {
            ctx.globalAlpha = alpha * star.rayStrength * (0.55 + 0.45 * rayPulse);
            ctx.lineWidth = 0.55 + star.r * 0.16;
            ctx.beginPath();
            ctx.moveTo(star.x - rayLen, star.y);
            ctx.lineTo(star.x + rayLen, star.y);
            ctx.moveTo(star.x, star.y - rayLen);
            ctx.lineTo(star.x, star.y + rayLen);
            ctx.stroke();
          }
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
          ctx.fill();
        }
        drawMainStar(now, reduce);
        ctx.globalAlpha = 1;
      }

      function frame(t) {
        if (!running) return;
        if (t - lastDraw >= 1000 / 60 - 1) {
          draw(t);
          lastDraw = t;
        }
        raf = requestAnimationFrame(frame);
      }

      function stop() {
        running = false;
        cancelAnimationFrame(raf);
        raf = 0;
      }

      function sync() {
        if (!isDark()) {
          stop();
          clear();
          return;
        }
        readColor();
        if (document.hidden) {
          stop();
          return;
        }
        if (reduceMotion.matches) {
          stop();
          draw(performance.now());
          return;
        }
        if (!running) {
          running = true;
          lastDraw = 0;
          raf = requestAnimationFrame(frame);
        }
      }

      const darkObserver = new MutationObserver(() => sync());
      const onResize = () => {
        cancelAnimationFrame(resizeRaf);
        resizeRaf = requestAnimationFrame(() => {
          layout();
          if (!running) {
            if (isDark()) draw(performance.now());
            else clear();
          }
        });
      };
      const onVisibility = () => sync();
      const onReduceChange = () => sync();

      readColor();
      layout();
      sync();
      darkObserver.observe(document.body, { attributes: true, attributeFilter: [DARK_ATTR] });
      window.addEventListener('resize', onResize);
      document.addEventListener('visibilitychange', onVisibility);
      reduceMotion.addEventListener('change', onReduceChange);

      return {
        destroy() {
          stop();
          cancelAnimationFrame(resizeRaf);
          darkObserver.disconnect();
          window.removeEventListener('resize', onResize);
          document.removeEventListener('visibilitychange', onVisibility);
          reduceMotion.removeEventListener('change', onReduceChange);
        },
      };
    }

    /**
     * Falling stars (D-043). Their own canvas is the very first child of .wn-scene, so it
     * sits behind the hills, the moon/decor and the main snow canvas. The layer is
     * dark-only (also hidden by CSS) and disabled for prefers-reduced-motion. Each meteor
     * draws its line as it flies, holds the frozen trail, then removes old history points
     * from the tail toward the nose, while a small cold-white flash expands and fades at
     * the end point. One or two meteors can share the sky.
     */
    function createMeteors(canvas) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return { destroy() {} };
      const TAU = Math.PI * 2;
      const rand = (range) => range[0] + Math.random() * (range[1] - range[0]);
      let width = 0;
      let height = 0;
      let running = false;
      let raf = 0;
      let lastDraw = 0;
      let clock = 0;
      let nextSpawnAt = 0;
      let meteors = [];
      let hasDrawn = false;

      function clear() {
        ctx.clearRect(0, 0, width, height);
        hasDrawn = false;
      }

      function resize() {
        width = Math.max(1, Math.round(window.innerWidth));
        height = Math.max(1, Math.round(window.innerHeight));
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        clear();
        meteors = [];
      }

      function makeSector(pair) {
        const flight = rand(METEOR_FLIGHT_SECONDS);
        const length = Math.min(width, height) * rand(METEOR_LENGTH_FACTOR);
        const angle = (rand(METEOR_ANGLE_DEG) * Math.PI) / 180;
        const dir = Math.random() < 0.5 ? -1 : 1;
        const dx = Math.sin(angle) * dir;
        const dy = Math.cos(angle);
        const spanX = length * Math.abs(dx);
        const margin = pair ? 60 : 0;
        const left = width * 0.08 + margin;
        const right = width * 0.9 - margin;
        let startX;
        if (dx > 0) {
          startX = rand([left, Math.max(left, right - spanX)]);
        } else {
          startX = rand([Math.min(right, left + spanX), width * 0.92 - margin]);
        }
        const startY = rand([height * 0.05, height * 0.28]);
        return { flight, length, angle, dir, dx, dy, startX, startY };
      }

      function buildMeteor(sector, options) {
        const opts = options || {};
        const angle = sector.angle + (opts.angleDelta || 0);
        const dx = Math.sin(angle) * sector.dir;
        const dy = Math.cos(angle);
        const offset = opts.offset || 0;
        // Offsets are perpendicular to the sector direction; the two stars of a pair
        // are placed on opposite sides of the same start zone.
        const startX = Math.min(width - 8, Math.max(8, sector.startX + sector.dy * offset));
        const startY = Math.min(height * 0.45, Math.max(8, sector.startY - sector.dx * offset));
        const length = sector.length * (opts.speedFactor || 1);
        return {
          startX,
          startY,
          dx,
          dy,
          length,
          flight: sector.flight,
          step: METEOR_POINT_STEP,
          points: [{ x: startX, y: startY }],
          elapsed: 0,
          headX: startX,
          headY: startY,
          hold: rand(METEOR_HOLD_SECONDS),
          fade: rand(METEOR_FADE_SECONDS),
          flashDuration: rand(METEOR_FLASH_SECONDS),
          flashRadius: rand(METEOR_FLASH_RADIUS),
          glow: rand(METEOR_HEAD_GLOW),
          core: rand([1.2, 1.8]),
          lineWidth: rand([1.1, 1.8]),
          tailIndex: 0,
        };
      }

      function segmentsCross(a, b, c, d) {
        const orient = (p, q, r) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
        const o1 = orient(a, b, c);
        const o2 = orient(a, b, d);
        const o3 = orient(c, d, a);
        const o4 = orient(c, d, b);
        return ((o1 > 0 && o2 < 0) || (o1 < 0 && o2 > 0))
          && ((o3 > 0 && o4 < 0) || (o3 < 0 && o4 > 0));
      }

      function pairOffsets(side) {
        return {
          offset: side * rand(METEOR_PAIR_START_SPREAD),
          speedFactor: rand(METEOR_PAIR_SPEED_SPREAD),
        };
      }

      function makePair() {
        const sector = makeSector(true);
        for (let attempt = 0; attempt < METEOR_PAIR_ATTEMPTS; attempt += 1) {
          // Half of the full 9–17° fan, symmetric around the sector heading. The star
          // on the negative-perpendicular side gets the shallower heading, so the two
          // trajectories open outward instead of converging.
          const half = (rand(METEOR_PAIR_ANGLE_SEPARATION) * Math.PI) / 360;
          const a = {
            ...pairOffsets(-1),
            angleDelta: -sector.dir * half,
          };
          const b = {
            ...pairOffsets(1),
            angleDelta: sector.dir * half,
          };
          const starA = buildMeteor(sector, a);
          const starB = buildMeteor(sector, b);
          const aEnd = {
            x: starA.startX + starA.dx * starA.length,
            y: starA.startY + starA.dy * starA.length,
          };
          const bEnd = {
            x: starB.startX + starB.dx * starB.length,
            y: starB.startY + starB.dy * starB.length,
          };
          if (!segmentsCross(
            { x: starA.startX, y: starA.startY }, aEnd,
            { x: starB.startX, y: starB.startY }, bEnd,
          )) {
            return [starA, starB];
          }
        }
        return null;
      }

      function updateMeteor(meteor, dt) {
        meteor.elapsed += dt;
        if (meteor.elapsed < meteor.flight) {
          const travel = meteor.length * (meteor.elapsed / meteor.flight);
          while (meteor.points.length * meteor.step <= travel) {
            const distance = meteor.points.length * meteor.step;
            meteor.points.push({
              x: meteor.startX + meteor.dx * distance,
              y: meteor.startY + meteor.dy * distance,
            });
          }
          meteor.headX = meteor.startX + meteor.dx * travel;
          meteor.headY = meteor.startY + meteor.dy * travel;
        } else {
          meteor.headX = meteor.startX + meteor.dx * meteor.length;
          meteor.headY = meteor.startY + meteor.dy * meteor.length;
          const fade = (meteor.elapsed - meteor.flight - meteor.hold) / meteor.fade;
          if (fade > 0) {
            meteor.tailIndex = Math.min(
              meteor.points.length,
              Math.floor(Math.min(1, fade) * meteor.points.length),
            );
          }
        }
      }

      function update(dt) {
        clock += dt;
        // Never start a new event while a trail/flash is still visible: the next
        // single/pair waits for the sky to clear instead of flying across the old sector.
        if (clock >= nextSpawnAt && meteors.length === 0) {
          const pair = Math.random() < METEOR_PAIR_CHANCE ? makePair() : null;
          const wave = pair || [buildMeteor(makeSector(false))];
          for (const meteor of wave) {
            if (meteors.length >= METEOR_MAX_ACTIVE) break;
            meteors.push(meteor);
          }
          nextSpawnAt = clock + rand(METEOR_SPAWN_SECONDS);
        }
        for (const meteor of meteors) updateMeteor(meteor, dt);
        meteors = meteors.filter(
          (meteor) => meteor.elapsed < meteor.flight + meteor.hold + meteor.fade,
        );
      }

      function drawMeteor(meteor) {
        const flying = meteor.elapsed < meteor.flight;
        const fade = Math.max(
          0,
          (meteor.elapsed - meteor.flight - meteor.hold) / meteor.fade,
        );
        const tailIndex = flying
          ? 0
          : Math.min(
            meteor.points.length,
            Math.floor(Math.min(1, fade) * meteor.points.length),
          );
        if (tailIndex < meteor.points.length) {
          const first = meteor.points[tailIndex];
          ctx.beginPath();
          ctx.moveTo(first.x, first.y);
          for (let i = tailIndex + 1; i < meteor.points.length; i += 1) {
            ctx.lineTo(meteor.points[i].x, meteor.points[i].y);
          }
          ctx.lineTo(meteor.headX, meteor.headY);
          const gradient = ctx.createLinearGradient(
            first.x, first.y, meteor.headX, meteor.headY,
          );
          gradient.addColorStop(0, `rgba(${METEOR_RGB}, 0.08)`);
          gradient.addColorStop(0.55, `rgba(${METEOR_RGB}, 0.36)`);
          gradient.addColorStop(1, `rgba(${METEOR_RGB}, 0.92)`);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = meteor.lineWidth;
          ctx.stroke();
        }
        if (flying) {
          const glow = ctx.createRadialGradient(
            meteor.headX, meteor.headY, 0, meteor.headX, meteor.headY, meteor.glow,
          );
          glow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
          glow.addColorStop(0.3, `rgba(${METEOR_RGB}, 0.55)`);
          glow.addColorStop(1, `rgba(${METEOR_RGB}, 0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(meteor.headX, meteor.headY, meteor.glow, 0, TAU);
          ctx.fill();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
          ctx.beginPath();
          ctx.arc(meteor.headX, meteor.headY, meteor.core, 0, TAU);
          ctx.fill();
        } else {
          const age = meteor.elapsed - meteor.flight;
          if (age >= 0 && age < meteor.flashDuration) {
            const u = age / meteor.flashDuration;
            const radius = meteor.flashRadius * (0.18 + 0.82 * u);
            const alpha = (1 - u) * (1 - u);
            const glow = ctx.createRadialGradient(
              meteor.headX, meteor.headY, 0, meteor.headX, meteor.headY, radius,
            );
            glow.addColorStop(0, `rgba(255, 255, 255, ${0.95 * alpha})`);
            glow.addColorStop(0.35, `rgba(${METEOR_RGB}, ${0.55 * alpha})`);
            glow.addColorStop(1, `rgba(${METEOR_RGB}, 0)`);
            ctx.fillStyle = glow;
            ctx.fillRect(
              meteor.headX - radius, meteor.headY - radius, radius * 2, radius * 2,
            );
          }
        }
      }

      function draw() {
        ctx.clearRect(0, 0, width, height);
        for (const meteor of meteors) drawMeteor(meteor);
        hasDrawn = true;
      }

      function frame(t) {
        if (!running) return;
        if (t - lastDraw >= 1000 / 60 - 1) {
          const dt = Math.min(0.1, lastDraw ? (t - lastDraw) / 1000 : 1 / 60);
          update(dt);
          if (meteors.length > 0) draw();
          else if (hasDrawn) clear();
          lastDraw = t;
        }
        raf = requestAnimationFrame(frame);
      }

      function start() {
        if (running || !isDark() || reduceMotion.matches || document.hidden) return;
        running = true;
        clock = 0;
        lastDraw = 0;
        meteors = [];
        nextSpawnAt = rand(METEOR_FIRST_SPAWN_SECONDS);
        clear();
        raf = requestAnimationFrame(frame);
      }

      function stop() {
        running = false;
        cancelAnimationFrame(raf);
        meteors = [];
        clear();
      }

      const sync = () => {
        if (isDark() && !reduceMotion.matches && !document.hidden) start();
        else stop();
      };
      const darkObserver = new MutationObserver(sync);

      resize();
      sync();
      darkObserver.observe(document.body, { attributes: true, attributeFilter: [DARK_ATTR] });
      window.addEventListener('resize', resize);
      document.addEventListener('visibilitychange', sync);
      reduceMotion.addEventListener('change', sync);

      return {
        destroy() {
          running = false;
          cancelAnimationFrame(raf);
          darkObserver.disconnect();
          window.removeEventListener('resize', resize);
          document.removeEventListener('visibilitychange', sync);
          reduceMotion.removeEventListener('change', sync);
        },
      };
    }

    /**
     * Publish the geometry the theme needs: the active glass rectangle (the conversation
     * column under its header, or the main content column on full-page sections), whether a
     * transcript exists, and the usage strip height. Host variables die with the host; the
     * two seat variables go on the root and are removed on disposal. Nothing is measured
     * inside the app's own stacking context.
     */
    function publishGeometry(host) {
      const COLUMN = '[data-slot="main.conversation"] [class*="_column"]';
      const HEADER = '[data-slot="conversation.header"] > *';
      const CENTER = '[class*="_centerCol"]';
      const SEAT = '[class*="_composerSeat"]';
      let column = null;
      let viewport = null;
      let header = null;
      let center = null;
      let seat = null;
      const sizes = new ResizeObserver(() => publish());

      const setHostVar = (name, value) => {
        if (host.style.getPropertyValue(name) !== value) host.style.setProperty(name, value);
      };
      const setRootVar = (name, value) => {
        const root = document.documentElement.style;
        if (root.getPropertyValue(name) !== value) root.setProperty(name, value);
      };
      const clearRootVar = (name) => {
        if (document.documentElement.style.getPropertyValue(name)) {
          document.documentElement.style.removeProperty(name);
        }
      };

      function hideStrip() {
        if (seat && seat.isConnected) {
          // A composer without a usage dock (the centered hero) needs no opaque strip:
          // a zero-height gradient switches the seat backing off without touching the
          // app's layout.
          setRootVar('--wn-seat-solid', '0px');
          setRootVar('--wn-seat-fade', '0px');
        } else {
          clearRootVar('--wn-seat-solid');
          clearRootVar('--wn-seat-fade');
        }
      }

      function publishSeat() {
        const dock = seat && seat.isConnected ? seat.querySelector('[class*="_dock"]') : null;
        if (!dock) {
          hideStrip();
          return;
        }
        const seatRect = seat.getBoundingClientRect();
        const dockRect = dock.getBoundingClientRect();
        if (seatRect.height <= 0 || dockRect.height <= 0) {
          hideStrip();
          return;
        }
        const solid = Math.round(seatRect.bottom - dockRect.top) + 2;
        setRootVar('--wn-seat-solid', `${solid}px`);
        setRootVar('--wn-seat-fade', `${solid + 18}px`);
      }

      /** Plant the four export layers (D-038). Lists come from the corrected
       *  winter-night-trees-2 export: veryfar 11, far 43, mid 26 (unchanged), near 10 (the
       *  user raised their y so trunks clear the bottom plate). Export x/y are the base centre in a 1920×1080
       *  field; the lists carry side/anchor/size and depth, where depth = (y −
       *  ridgeViewportY)/h from that layer's ridge. Very far has no hill of its own, so its
       *  depth is measured from the far ridge. Unlike the earlier clamped model, bury is not
       *  limited by the next hill: bases may sit behind mid/near exactly as in the editor.
       *  At 1920×1080: compact = W < 1500, h = size·(compact ? min(1, W/1280) : 1), w = h,
       *  unit = W/1920, cx = side==='left' ? anchor·unit : W − anchor·unit,
       *  left = cx − w/2, hh = 0.36·vh. Far/veryfar: sF = max(W/1920, hh/389),
       *  dxF = (W − 1920·sF)/2, Rfar(uF); mid: sM = max(W/1920, (0.82·hh + 5)/319),
       *  dxM = (W − 1920·sM)/2, Rmid(uM); near: sN = max(W/1920, (0.56·hh − 15)/218),
       *  dxN = (W − 1920·sN)/2, Rnear(uN). bury = depth·h, baseY = ridgeY + bury,
       *  bottom = hh − baseY. Visible trees in each container are painted in ascending baseY
       *  order (higher/farther first, lower/nearer on top); hidden wide-only trees go last.
       *  Snowmen (D-040, D-041) use the same ridge formula for their layer, sort with that
       *  container's trees, and their base is clamped to at least SNOWMAN_PLATE_CLEARANCE
       *  px above the bottom. Compact: 87 of 90 trees visible (the three deepest near trees
       *  hide below 1500px so their bases clear the bottom plate).
       *  DOM order is rewritten only when it differs, so the mutation observer settles. No
       *  timers; called from publish(). */
      function publishTrees() {
        const containers = [...host.querySelectorAll('.wn-trees')];
        if (!containers.length) return;
        const width = window.innerWidth;
        const compact = width < TREE_COMPACT_WIDTH;
        const sizeScale = compact ? Math.min(1, width / 1280) : 1;
        const unit = width / 1920;
        const hh = 0.36 * window.innerHeight;
        const sF = Math.max(width / 1920, hh / 389);
        const dxF = (width - 1920 * sF) / 2;
        const midH = 0.82 * hh + 5;
        const midTop = hh - midH;
        const sM = Math.max(width / 1920, midH / 319);
        const dxM = (width - 1920 * sM) / 2;
        const nearH = 0.56 * hh - 15;
        const nearTop = hh - nearH;
        const sN = Math.max(width / 1920, nearH / 218);
        const dxN = (width - 1920 * sN) / 2;
        for (const container of containers) {
          const layer = container.dataset.layer || 'far';
          const placed = [];
          for (const tree of container.querySelectorAll('.wn-tree, .wn-snowman')) {
            if (tree.dataset.layer !== layer) continue;
            const h = Number(tree.dataset.size) * sizeScale;
            const anchor = Number(tree.dataset.anchor) * unit;
            const cx = tree.dataset.side === 'left' ? anchor : width - anchor;
            const left = cx - h / 2;
            const depth = Number(tree.dataset.depth);
            let ridgeY;
            if (layer === 'mid') {
              const uM = Math.max(0, Math.min(1920, (cx - dxM) / sM));
              ridgeY = midTop + sM * midRidge(uM);
            } else if (layer === 'near') {
              const uN = Math.max(0, Math.min(1920, (cx - dxN) / sN));
              ridgeY = nearTop + sN * nearRidge(uN);
            } else {
              // Far and veryfar share the far ridge; veryfar has no hill of its own.
              const uF = Math.max(0, Math.min(1920, (cx - dxF) / sF));
              ridgeY = sF * farRidge(uF);
            }
            const bury = depth * h;
            let baseY = ridgeY + bury;
            if (tree.dataset.kind === 'snowman') {
              // Keep snowmen above the bottom plate at narrow viewports; at 1920×1080 the
              // current near snowman's exported base (1011, 69px above the bottom) is not
              // changed.
              baseY = Math.min(baseY, hh - SNOWMAN_PLATE_CLEARANCE);
            }
            tree.style.left = `${left}px`;
            tree.style.width = `${h}px`;
            tree.style.height = `${h}px`;
            tree.style.bottom = `${hh - baseY}px`;
            placed.push({ tree, baseY, hidden: compact && tree.dataset.compact === 'hide' });
          }
          const visible = placed.filter((item) => !item.hidden).sort((a, b) => a.baseY - b.baseY);
          const hidden = placed.filter((item) => item.hidden);
          const desired = visible.concat(hidden).map((item) => item.tree);
          const current = [...container.children];
          if (desired.length === current.length && desired.every((tree, index) => current[index] === tree)) continue;
          for (const tree of desired) container.appendChild(tree);
        }
      }

      function publish() {
        publishSeat();
        publishTrees();

        // The new-session hero keeps the sharp scene even if the conversation column or
        // the right panel is still in the layout around it. Its composer is the specific
        // marker; the hero.frame slot itself persists in conversations, so it cannot be
        // checked before the column branch (D-014, D-028).
        const hero = document.querySelector('[class*="_composerHero"]');
        if (hero && hero.getBoundingClientRect().width > 0) {
          host.classList.add('wn-no-pane');
          return;
        }

        // Conversation (or its empty hero): the glass follows the chat column and starts
        // at the bottom edge of the header.
        const colRect = column && column.isConnected ? column.getBoundingClientRect() : null;
        if (colRect && colRect.width > 0) {
          setHostVar('--wn-glaze-left', `${Math.round(colRect.left)}px`);
          setHostVar('--wn-glaze-width', `${Math.round(colRect.width)}px`);
          let transcript = false;
          if (viewport && viewport.isConnected) {
            const v = viewport.getBoundingClientRect();
            if (v.height > 0) {
              transcript = v.height >= 200;
              if (header && header.isConnected) {
                const headerRect = header.getBoundingClientRect();
                if (headerRect.height > 0) {
                  setHostVar('--wn-glaze-top', `${Math.round(headerRect.bottom)}px`);
                }
              }
            }
          }
          host.classList.toggle('wn-no-pane', !transcript);
          return;
        }

        // The new-session hero is a full page without a chat column; it has no transcript
        // to shield, so it keeps the sharp scene (same as the empty conversation hero).
        if (document.querySelector('[data-slot="conversation.hero.frame"]')) {
          host.classList.add('wn-no-pane');
          return;
        }

        // Any other full-page section: the glass covers the main content column from the top.
        if (center && center.isConnected) {
          const centerRect = center.getBoundingClientRect();
          if (centerRect.width > 0) {
            setHostVar('--wn-glaze-left', `${Math.round(centerRect.left)}px`);
            setHostVar('--wn-glaze-width', `${Math.round(centerRect.width)}px`);
            setHostVar('--wn-glaze-top', '0px');
            host.classList.remove('wn-no-pane');
            return;
          }
        }

        host.classList.add('wn-no-pane');
      }

      function attach() {
        const nextColumn = document.querySelector(COLUMN);
        const nextViewport = nextColumn ? nextColumn.closest('[class*="_scrollBody"]') : null;
        const nextHeader = document.querySelector(HEADER);
        const nextCenter = document.querySelector(CENTER);
        const nextSeat = document.querySelector(SEAT);
        if (nextColumn !== column || nextViewport !== viewport) {
          if (column) sizes.unobserve(column);
          if (viewport) sizes.unobserve(viewport);
          column = nextColumn;
          viewport = nextViewport;
          if (column) sizes.observe(column);
          if (viewport) sizes.observe(viewport);
        }
        if (nextHeader !== header) {
          if (header) sizes.unobserve(header);
          header = nextHeader;
          if (header) sizes.observe(header);
        }
        if (nextCenter !== center) {
          if (center) sizes.unobserve(center);
          center = nextCenter;
          if (center) sizes.observe(center);
        }
        if (nextSeat !== seat) {
          if (seat) sizes.unobserve(seat);
          seat = nextSeat;
          if (seat) sizes.observe(seat);
        }
        publish();
      }

      function touchesDock(record) {
        for (const node of [...record.addedNodes, ...record.removedNodes]) {
          if (!(node instanceof Element)) continue;
          if (node.matches('[class*="_dock"]') || node.querySelector('[class*="_dock"]')) return true;
        }
        return false;
      }

      function shouldIgnore(record) {
        const target = record.target;
        if (!(target instanceof Element)) return false;
        // Messages streaming into the transcript do not change the glass geometry.
        if (column && column.contains(target)) return true;
        // The usage strip only matters when the dock appears or disappears; its text
        // updates (tokens, cache, speed) are not geometry.
        if (target.closest(SEAT)) return !touchesDock(record);
        return false;
      }

      let pending = 0;
      const schedule = () => {
        if (pending) return;
        pending = requestAnimationFrame(() => {
          pending = 0;
          attach();
          publish();
        });
      };
      const mutations = new MutationObserver((records) => {
        if (records.some((record) => !shouldIgnore(record))) schedule();
      });

      attach();
      // Sessions, pages and the sidebar swap nodes without a resize event. React to DOM
      // mutations (coalesced into one frame) instead of polling on a timer.
      mutations.observe(document.body, { childList: true, subtree: true });
      // Geometry must be published once at install time: the default CSS state has a
      // visible 920px glass and no wn-no-pane, so waiting for the first observer callback
      // can leave that default pane on a quiet hero (D-028).
      publish();
      const onResize = () => {
        attach();
        publish();
      };
      window.addEventListener('resize', onResize);

      return () => {
        cancelAnimationFrame(pending);
        mutations.disconnect();
        window.removeEventListener('resize', onResize);
        sizes.disconnect();
        clearRootVar('--wn-seat-solid');
        clearRootVar('--wn-seat-fade');
      };
    }

    /** Install the stylesheet, the background layer and everything that animates in it. */
    function installTheme() {
      // Only one copy of the theme may exist: a hot reload or a second apply otherwise
      // leaves an older host with its own glass behind (a stale host with the default
      // 920px pane was the visible "glass" on the hero, D-028). Dispose the previous
      // instance registered on window and sweep any remaining host/style nodes.
      const previous = globalThis[ACTIVE_CLEANUP_KEY];
      if (typeof previous === 'function') {
        try { previous(); } catch {}
      }
      document.querySelectorAll(`#${STYLE_ID}, #${HOST_ID}`).forEach((node) => node.remove());

      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = CSS;
      document.head.append(style);

      const host = document.createElement('div');
      host.id = HOST_ID;
      host.setAttribute('aria-hidden', 'true');
      // No glass until publishGeometry() has measured the active screen; this also
      // prevents the default 920px pane from flashing on the hero (D-028).
      host.classList.add('wn-no-pane');

      const { scene, canvas, meteorCanvas, starCanvas } = createScene();
      const glaze = document.createElement('div');
      glaze.className = 'wn-glaze';
      // Paint order inside the host: sharp scene (decor + animated canvas) -> glass. The
      // glass blurs the canvas, the garland and the snowfall; the interface is above.
      host.append(scene, glaze);
      document.body.append(host);

      const animation = createAnimation(canvas);
      const meteors = createMeteors(meteorCanvas);
      const stars = createStars(starCanvas);
      const geometry = publishGeometry(host);

      let disposed = false;
      const cleanup = () => {
        if (disposed) return;
        disposed = true;
        animation.destroy();
        meteors.destroy();
        stars.destroy();
        geometry();
        style.remove();
        host.remove();
        if (globalThis[ACTIVE_CLEANUP_KEY] === cleanup) delete globalThis[ACTIVE_CLEANUP_KEY];
      };
      globalThis[ACTIVE_CLEANUP_KEY] = cleanup;
      return cleanup;
    }

    function apply(ctx) {
      // Official alias-token layer: disposal restores the stock palette.
      ctx.effect(() => ctx.theme.overrideTokens(PLUGIN_ID, PALETTE));

      // --dsw-specific-* values and baked tree files, repainted on theme flips and removed
      // on disposal.
      ctx.effect(() => {
        paintSurfaces();
        paintTrees();
        paintArt();
        const observer = new MutationObserver(() => {
          paintSurfaces();
          paintTrees();
          paintArt();
        });
        observer.observe(document.body, { attributes: true, attributeFilter: [DARK_ATTR] });
        return () => {
          observer.disconnect();
          for (const name of Object.keys(SURFACE_VARS)) document.body.style.removeProperty(name);
        };
      });

      // Stylesheet + background layer: scene, animated canvas, glass.
      ctx.effect(() => installTheme());
    }

    return { inject: ['theme'], apply };
  },
});
