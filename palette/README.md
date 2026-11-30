# Satin Prism — Color Palette Specification

**Satin Prism** is a dual-mode, 12-style OKLCH color system designed around two complementary visual moods:

- **Macaron Light (`data-theme="light"`)** — Luminous pastel-confectionery anchors resting on warm Alabaster (`#F8F7F2`) with crisp dark ink (`#201E19`).
- **Morandi Dark (`data-theme="dark"`)** — Velvety, muted mineral chroma elevated on warm obsidian (`#12110F`) for zero halation and universal WCAG AAA readability (`7.4:1`–`11.4:1` across all 9 chromatic anchors).

All 12 families are **symmetric color styles** rather than fixed semantic status roles. Any section, card, or workspace can bind to any style via `data-style="<slug>"`.

---

## Interactive & Static Specimens

| Artifact | Description |
| :--- | :--- |
| [`demo.html`](demo.html) | Interactive browser playground: switch Light/Dark/Auto, bind any of the 12 styles live across UI components, inspect contrast, and click to copy HEX/OKLCH/CSS variables. |
| [`themes.css`](themes.css) | Universal production CSS theme system (`240` explicit primitives + mode-adaptive ramps & per-family roles + complete semantic/surface/feedback/chart tokens + `3` switchable neutral bases + `12` symmetric `[data-style]` scopes + `prefers-contrast: more`). |
| [`palette-light.png`](palette-light.png) / [`.svg`](palette-light.svg) | Macaron Light 12-card satin-drape specimen sheet (`3484 × 1704`). |
| [`palette-dark.png`](palette-dark.png) / [`.svg`](palette-dark.svg) | Morandi Dark 12-card satin-drape specimen sheet (`3484 × 1704`). |
| [`palette.png`](palette.png) / [`.svg`](palette.svg) | Combined dual Light + Dark full sheet (`3484 × 3408`). |
| [`../tokens/prism.tokens.json`](../tokens/prism.tokens.json) | Canonical W3C DTCG JSON export synced via `node scripts/sync-tokens.mjs`. |

---

## Visual Preview

### Macaron Light (`[data-theme="light"]`)
![Satin Prism Light Palette](palette-light.png)

### Morandi Dark (`[data-theme="dark"]`)
![Satin Prism Dark Palette](palette-dark.png)

---

## 12-Style Anchor & Contrast Matrix

All contrast ratios are computed against `#FFFFFF` and `#141414` (WCAG 2.1). Every anchor reaches **WCAG AAA** (`≥ 7.0:1`).

| # | Style | Slug | Light Anchor | Light HEX | Light OKLCH | Light vs `#141414` | Dark Anchor | Dark HEX | Dark OKLCH | Dark Contrast |
| :-: | :--- | :--- | :-: | :--- | :--- | :-: | :-: | :--- | :--- | :-: |
| `01` | **Alabaster** *(Base)* | `alabaster` | `50` | `#F8F7F2` | `oklch(97.6% 0.007 97)` | `17.2` AAA | `50` | `#12110F` | `oklch(17.8% 0.004 85)` | `18.9` AAA *(vs `#FFF`)* |
| `02` | **Opal** | `opal` | `50` | `#F7F3FF` | `oklch(97.1% 0.016 301)` | `16.9` AAA | `50` | `#110E1B` | `oklch(17.5% 0.027 294)` | `19.0` AAA *(vs `#FFF`)* |
| `03` | **Wisteria** | `wisteria` | `200` | `#DDD5FF` | `oklch(89.3% 0.058 294)` | `13.2` AAA | `200` | `#26213D` | `oklch(26.8% 0.051 291)` | `15.4` AAA *(vs `#FFF`)* |
| `04` | **Iris** | `iris` | `300` | `#B4ACFF` | `oklch(78.2% 0.117 288)` | `9.0` AAA | `600` | `#A29FDB` | `oklch(72.7% 0.086 286)` | `7.5` AAA *(vs `#141414`)* |
| `05` | **Cornflower** | `cornflower` | `300` | `#8BBEFF` | `oklch(79.1% 0.108 255)` | `9.6` AAA | `600` | `#86AFDF` | `oklch(74.2% 0.083 253)` | `8.1` AAA *(vs `#141414`)* |
| `06` | **Aurora** | `aurora` | `300` | `#67DAFA` | `oklch(83.4% 0.113 219)` | `11.4` AAA | `600` | `#80C2D3` | `oklch(77.6% 0.071 216)` | `9.3` AAA *(vs `#141414`)* |
| `07` | **Mint** | `mint` | `300` | `#7CE3C1` | `oklch(84.4% 0.109 170)` | `11.9` AAA | `600` | `#8BC7B1` | `oklch(78.2% 0.070 170)` | `9.6` AAA *(vs `#141414`)* |
| `08` | **Matcha** | `matcha` | `300` | `#B5E0A3` | `oklch(86.1% 0.094 137)` | `12.4` AAA | `600` | `#A8C59C` | `oklch(79.1% 0.065 137)` | `9.8` AAA *(vs `#141414`)* |
| `09` | **Sunbeam** | `sunbeam` | `300` | `#FFE989` | `oklch(93.2% 0.119 97)` | `15.1` AAA | `600` | `#DACC91` | `oklch(84.3% 0.078 96)` | `11.4` AAA *(vs `#141414`)* |
| `10` | **Caramel** | `caramel` | `300` | `#F5B56C` | `oklch(81.8% 0.117 69)` | `10.3` AAA | `600` | `#D5A778` | `oklch(76.0% 0.083 67)` | `8.4` AAA *(vs `#141414`)* |
| `11` | **Vermilion** | `vermilion` | `300` | `#FF9D93` | `oklch(79.4% 0.119 26)` | `9.2` AAA | `600` | `#D5948C` | `oklch(72.8% 0.080 27)` | `7.4` AAA *(vs `#141414`)* |
| `12` | **Bubblegum** | `bubblegum` | `300` | `#FF99BF` | `oklch(79.9% 0.129 357)` | `9.3` AAA | `600` | `#D796AC` | `oklch(74.3% 0.083 357)` | `7.8` AAA *(vs `#141414`)* |

---

## CSS Architecture & Usage

### 1. Import & Theme Switching

Default (`:root`) is **Light Mode**. Switch modes on `<html>` or any subtree:

```html
<link rel="stylesheet" href="palette/themes.css" />

<!-- Explicit Light (default) — also supports :root.light and .theme-light -->
<html data-theme="light">

<!-- Explicit Dark — also supports :root.dark and .theme-dark -->
<html data-theme="dark">

<!-- Follow OS prefers-color-scheme — also supports data-theme="system" and .theme-auto -->
<html data-theme="auto">

<!-- Optional neutral canvas base (default: alabaster) -->
<html data-theme="auto" data-base="opal" data-style="iris">
```

> **Zero-JS Mode, Base & Style Composition**: Because all per-family semantic tokens (`--<slug>-accent`, `--<slug>-solid`, `--<slug>-text`, `--<slug>-ink`, `--<slug>-accent-rgb`) adapt automatically inside Light, Dark, and `@media (prefers-color-scheme: dark)` blocks, `data-theme="auto"` / `"system"`, `data-base`, `data-style`, and arbitrarily nested light-inside-dark or dark-inside-light subtrees work seamlessly with pure CSS and zero JavaScript.

### 2. Symmetric Style Binding (`data-style`)

Bind any container to one of the 12 styles (`alabaster`, `opal`, `wisteria`, `iris`, `cornflower`, `aurora`, `mint`, `matcha`, `sunbeam`, `caramel`, `vermilion`, `bubblegum`) and style components purely with `--style-*`:

```html
<section class="panel" data-style="iris">
  <h2>Twilight Iris</h2>
  <button class="action">Inspect ramp</button>
</section>
```

```css
.panel {
  background: var(--style-soft);
  border: 1px solid var(--style-border);
  color: var(--color-ink);
}

.action {
  background: var(--style-accent);
  color: var(--style-ink);
}

.action:focus-visible {
  outline: 3px solid var(--color-ring);
}
```

### 3. Token Layers Inside `themes.css`

| Layer | Pattern | Example | Behavior |
| :--- | :--- | :--- | :--- |
| **Mode-pinned primitives** | `--<slug>-<light\|dark>-<step>` | `--mint-dark-600` | Static hex value, never changes with theme. |
| **RGB channels** | `--<slug>-<light\|dark>-*-rgb`, `--color-*-rgb`, `--style-accent-rgb` | `rgb(var(--style-accent-rgb) / 0.18)` | Space-separated `R G B` triplets for CSS Color 4 & Tailwind `<alpha-value>`. |
| **Mode-adaptive ramps & roles** | `--<slug>-<step>`, `--<slug>-accent`, `--<slug>-solid`, `--<slug>-text`, `--<slug>-ink` | `--mint-600`, `--mint-text` | Adapts automatically to Light (`50` lightest → `900` deepest) or Dark (`50` obsidian → `900` highlight). |
| **Base surfaces, ink & elevation** | `--neutral-*`, `--color-*`, `--shadow-*`, `--surface-sheen`, `--prism-gradient` | `--color-canvas`, `--color-surface-raised`, `--color-surface-glass`, `--color-ink`, `--shadow-ring` | Anchored to **Alabaster** by default; switchable via `data-base="alabaster" \| "opal" \| "wisteria"`. |
| **Feedback & chart tokens** | `--color-{info\|success\|warning\|danger}-*`, `--chart-1..9` | `--color-success-soft`, `--chart-1` | Overridable semantic status aliases and WCAG-verified categorical chart colors. |
| **Active style binding** | `--style-*` | `--style-accent`, `--style-solid`, `--style-soft`, `--style-tint`, `--style-border`, `--style-text`, `--style-ink`, `--style-ring` | Rebinds dynamically on any `[data-style="<slug>"]` container across Light, Dark, Auto, and nested themes. |
| **OKLCH anchors** | `--oklch-<slug>`, `--oklch-<slug>-<light\|dark>`, `--style-oklch` | `--oklch-aurora` | Native CSS `oklch(...)` string for the active or pinned mode's anchor step. |
| **High-contrast support** | `@media (prefers-contrast: more)` | `--color-border`, `--style-text`, `--color-ring` | Automatically tightens borders, muted ink, style text, and focus rings when OS high contrast is enabled. |

---

## Validation & Token Sync

Verify monotonic luminance across all 240 tokens and regenerate `tokens/prism.tokens.json`:

```bash
node scripts/sync-tokens.mjs --report
node scripts/sync-tokens.mjs --check
```
