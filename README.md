# Nazumeki / design

> Personal aesthetic design collection — foundations, canonical W3C tokens, tactile surfaces, reusable UI patterns, environment themes, and visual craft.

[Satin Prism](#satin-prism--palette-showcase) · [Quick Start](#quick-start) · [Interactive Demo](palette/demo.html) · [Architecture](ARCHITECTURE.md)

---

## Satin Prism — Palette Showcase

[**Satin Prism**](palette/) is a universal dual-mode, 12-style OKLCH theme system built around two distinct atmospheric mediums rather than naive lightness inversion:

- **Macaron Light (`[data-theme="light"]`)** — Luminous pastel-confectionery anchors resting on warm Alabaster (`#F8F7F2`) with crisp dark ink (`#201E19`). Ramps progress monotonically from `50` (lightest) to `900` (deepest).
- **Morandi Dark (`[data-theme="dark"]`)** — Velvety, muted mineral chroma elevated on warm obsidian (`#12110F`) for zero halation and universal **WCAG AAA** readability (`7.4:1`–`11.4:1` across all chromatic anchors). Ramps progress monotonically from `50` (obsidian) to `900` (highlight).
- **Symmetric 12-Style Binding** — All 12 families are peer color styles rather than hardcoded status silos. Bind any container with `data-style="<slug>"` and switch the neutral canvas base between `alabaster`, `opal`, and `wisteria` via `data-base` — all in pure CSS with zero JavaScript.

### Macaron Light

![Satin Prism — Macaron Light 12-Style Palette](palette/palette-light.png)

### Morandi Dark

![Satin Prism — Morandi Dark 12-Style Palette](palette/palette-dark.png)

### Specimens & Assets

- **Interactive Playground**: Open [`palette/demo.html`](palette/demo.html) in any browser to switch Light / Dark / Auto modes, swap neutral canvas bases (`Alabaster`, `Opal`, `Wisteria`), toggle the satin drape overlay, preview live `data-style` bindings, and click any swatch to copy HEX, OKLCH, or CSS variables.
- **Combined Dual-Mode Sheet**: [`palette/palette.png`](palette/palette.png) · [`palette/palette.svg`](palette/palette.svg)
- **Lossless Vector Specimens**: [`palette/palette-light.svg`](palette/palette-light.svg) · [`palette/palette-dark.svg`](palette/palette-dark.svg)
- **Adaptive Banners**: [`visuals/banners/prism-banner-light.svg`](visuals/banners/prism-banner-light.svg) · [`visuals/banners/prism-banner-dark.svg`](visuals/banners/prism-banner-dark.svg)
- **Specification, Stylesheet & Tokens**: [`palette/README.md`](palette/README.md) · [`palette/themes.css`](palette/themes.css) · [`tokens/prism.tokens.json`](tokens/prism.tokens.json)

---

## Quick Start

### 1. Drop-In CSS (`palette/themes.css`)

Zero element resets, zero side effects, and zero JS required for `light`, `dark`, `auto`, `data-base`, `data-style`, and nested theme subtrees:

```html
<html data-theme="auto" data-base="alabaster" data-style="iris">
  <head>
    <link rel="stylesheet" href="palette/themes.css" />
  </head>
  <body>
    <section class="panel" data-style="mint">
      <h2>Botanical Mint</h2>
      <button class="cta">Explore</button>
    </section>
  </body>
</html>
```

```css
body {
  background: var(--color-canvas);
  color: var(--color-ink);
}

.panel {
  background: var(--style-soft);
  border: 1px solid var(--style-border);
  box-shadow: var(--shadow-sm);
}

.cta {
  background: var(--style-accent);
  color: var(--style-ink);
}

.cta:hover {
  background: rgb(var(--style-accent-rgb) / 0.88);
}
```

### 2. Canonical W3C Design Tokens & Audits

All 240 primitives, semantic surfaces, feedback roles, chart series, and WCAG 2.1 contrast ratios are exported to [`tokens/prism.tokens.json`](tokens/prism.tokens.json):

```bash
# Sync tokens/prism.tokens.json and palette/demo.html from palette/themes.css
node scripts/sync-tokens.mjs

# Verify sync and print full 12-style WCAG contrast audit
node scripts/sync-tokens.mjs --check --report
```

### 3. Live Interactive Playground

Open [`palette/demo.html`](palette/demo.html) directly in a browser (works offline via `file://` or via any static server such as `python -m http.server`).

---

## License

Released under the [MIT License](LICENSE).
