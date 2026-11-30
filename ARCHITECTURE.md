# Repository Architecture

This repository (`Nazumeki/design`) is a personal aesthetic design collection — a single, durable home for visual grammar, canonical design tokens, tactile materials, reusable web craft, environment themes, and taste references.

Rather than functioning as a rigid corporate component library, it is organized like a **studio flat-file cabinet**: flat, legible top-level domains grouped mentally into four layers, where every new artifact has an obvious home and shares one coherent sensory DNA.

---

## Design Pillars

Every addition to this repository should resonate with the aesthetic baseline established by **Satin Prism** (`palette/`):

1. **Perceptual Calibration** — Color, spacing, and contrast are tuned to human vision (OKLCH ramps, monotonic relative luminance, WCAG AAA anchor targets) rather than arbitrary hex picks.
2. **Dual-Mode Polarity** — Light and Dark are treated as distinct atmospheric mediums, not mathematical inversions: luminous confectionery clarity in Light (*Macaron Light*) paired with velvety, muted anti-halation chroma in Dark (*Morandi Dark*).
3. **Tactile Restraint** — Generous whitespace, quiet precision, crisp monospace metadata paired with airy neo-grotesk headings, and subtle material texture (satin folds, frosted glass, soft warm shadows).
4. **Cross-Medium Portability** — Foundations live in open, portable formats (CSS custom properties, W3C JSON tokens, standalone SVGs) so one aesthetic can flow effortlessly into websites, editors, terminals, note apps, and wallpapers.

---

## Layered Taxonomy

```mermaid
flowchart LR
  R["references/<br/>Taste &amp; Studies"] -. inspires .-> F

  subgraph F["1. Foundations"]
    direction TB
    P["palette/<br/>Color Systems"]
    TY["typography/<br/>Type &amp; Scales"]
    SU["surfaces/<br/>Materials &amp; Grid"]
    MO["motion/<br/>Easing &amp; Springs"]
  end

  subgraph T["2. Canonical Tokens"]
    TK["tokens/<br/>W3C DTCG JSON"]
  end

  subgraph A["3. Craft &amp; Applications"]
    direction TB
    CO["components/<br/>UI Patterns"]
    VI["visuals/<br/>Icons &amp; Wallpapers"]
    TH["themes/<br/>App &amp; Editor Ports"]
  end

  SC["scripts/<br/>Sync &amp; Audits"] -. validates &amp; builds .-> TK
  F --> TK
  TK --> A
```

### Complete Domain Map

| Layer | Directory | Status | What Belongs Here |
| :--- | :--- | :--- | :--- |
| **Foundations** | [`palette/`](palette/) | **Active** | Color systems, OKLCH ramps, light/dark specs, CSS variables, swatch sheets, interactive color demos. |
| **Foundations** | [`typography/`](typography/) | Ready | Latin + CJK + Mono font pairings, modular type scales, OpenType presets, line-height/tracking recipes, specimen sheets. |
| **Foundations** | [`surfaces/`](surfaces/) | Ready | Tactile textures & SVG filters (satin drape, grain, paper), frosted glass / acrylic recipes, shadows, borders, spacing & radii scales. |
| **Foundations** | [`motion/`](motion/) | Ready | Cubic-bezier curves, spring physics presets, duration scales, micro-interaction choreography, reduced-motion rules. |
| **Tokens** | [`tokens/`](tokens/) | **Active** | Canonical W3C Design Tokens (`.tokens.json`) and optional compiled targets (Tailwind v4 `@theme`, SCSS, Swift/Compose). |
| **Applications** | [`components/`](components/) | Ready | Framework-agnostic HTML/CSS UI atoms, editorial blocks, bento grids, code blocks, and starter layouts wired to `data-theme` & `data-style`. |
| **Applications** | [`visuals/`](visuals/) | **Active** | Personal monograms & emblems, favicons, custom SVG icons, dividers, desktop/mobile wallpapers, banners (`banners/`), OG templates, generative/shader art. |
| **Applications** | [`themes/`](themes/) | Ready | Ports for daily tools: VS Code, Neovim, Zed, Ghostty, WezTerm, Windows Terminal, Starship, Obsidian, Typora, Shiki, Highlight.js, browser startpages. |
| **Curation** | [`references/`](references/) | Ready | Aesthetic philosophy notes, color/material studies, curated bookmark indices, book/print/architecture citations, moodboard metadata. |
| **Tooling** | [`scripts/`](scripts/) | **Active** | Zero-bloat utilities: token extraction (`sync-tokens.mjs`), WCAG/APCA contrast checks, OKLCH ramp generators, SVG-to-PNG specimen renderers. |

---

## What Can Be Put In (Expansion Catalog)

Use this checklist whenever deciding where a new creative artifact belongs:

- **Color & Palettes (`palette/`)**: New color series, seasonal accents, data-visualization categorical palettes, syntax-highlighting semantic mappings, print CMYK conversions.
  - *Scaling rule*: Satin Prism currently lives directly in `palette/`. When a second standalone palette series is added, place new series in `palette/<series-slug>/` (or promote Satin Prism into `palette/satin-prism/` alongside a root re-export).
- **Typography (`typography/`)**: Web font stacks (`Inter` + `JetBrains Mono` + CJK sans/serif companions), fluid `clamp()` scale stylesheets, prose styling (`prose.css`), tabular numeric rules, typographic posters.
- **Surfaces & Layout (`surfaces/`)**: Reusable SVG filter libraries (extracting the `satin-folds` and `satin-luster` filters from `palette/palette.svg`), glass/frosted-panel utilities, subtle noise overlays, Swiss/editorial CSS grid primitives, border-radius & elevation tokens.
- **Motion (`motion/`)**: CSS custom property easing curves, WAAPI / CSS `@keyframes` micro-interactions, view-transition presets, spring physics JSON specs.
- **UI Patterns (`components/`)**: Pure HTML/CSS specimens demonstrating `data-theme` + `data-style` across buttons, cards, navigation bars, command palettes, callouts, tables, and minimal personal-site templates.
- **Visual Identity & Art (`visuals/`)**:
  - `visuals/brand/` — personal monogram, avatar lockups, favicons, social headers
  - `visuals/icons/` — bespoke minimalist SVG icons and ornamental section dividers
  - `visuals/wallpapers/` — desktop (`3840x2160`), ultrawide, and mobile (`1290x2796`) wallpapers rendered in Satin Prism tones
  - `visuals/generative/` — SVG, Canvas, or GLSL/WebGPU procedural visual experiments
- **Environment Themes (`themes/`)**:
  - `themes/editors/` — VS Code, Zed, Neovim (`lua`)
  - `themes/terminals/` — Ghostty, WezTerm, Alacritty, Windows Terminal, iTerm2, Starship prompt
  - `themes/notes/` — Obsidian CSS snippets & theme, Typora, Markdown preview stylesheets
  - `themes/syntax/` — Shiki, Prism.js, Highlight.js, Tree-sitter highlight queries
  - `themes/web/` — Browser startpages, Stylus userstyles, personal blog skins
- **Future Optional Domains** *(create only when needed)*:
  - `sound/` — subtle UI foley, chimes, and tactile interaction audio specs
  - `print/` — resume/CV layouts, business cards, zine grids, bookplate SVGs
  - `showcase/` — unified GitHub Pages microsite aggregating every module's `demo.html`

---

## Standard Module Anatomy

Every populated domain follows the same repeatable four-part convention, modeled on `palette/`:

```text
<domain>/
├── README.md          # Design intent, visual preview, token table & usage snippets
├── <source>.*         # Authoritative source (CSS, JSON, SVG, theme config)
├── <specimen>.svg/png # Crisp static preview for GitHub & offline viewing
└── demo.html          # Optional zero-dependency interactive specimen
```

---

## Conventions & Hygiene

1. **Naming**: Use `kebab-case` for all filenames, folders, CSS custom properties, and token slugs (`--iris-light-300`, `satin-drape.svg`). Avoid spaces and uppercase paths (except conventional repo docs like `README.md`, `ARCHITECTURE.md`, `LICENSE`).
2. **GitHub-Safe Visual Previews**: GitHub sanitizes complex SVG filters (`feTurbulence`, `feDiffuseLighting`, `mix-blend-mode`) inside Markdown `<img>` tags. Always pair filter-heavy vector specimens (`.svg`) with high-resolution raster exports (`.png`) for Markdown embedding, and use `<picture>` with `prefers-color-scheme` when light/dark variants exist.
3. **Token Single Source of Truth**: Whenever `palette/themes.css` changes, run:
   ```bash
   node scripts/sync-tokens.mjs
   ```
   Verify sync and WCAG contrast invariants anytime with:
   ```bash
   node scripts/sync-tokens.mjs --check --report
   ```
4. **Accessibility Floor**: Body text meets at least WCAG AA (`4.5:1`); primary anchors and dark-mode highlights target WCAG AAA (`7.0:1+`) with zero halation.
5. **Licensing & Third-Party Assets**: This repository is licensed under MIT (`LICENSE`).
   - Do **not** commit proprietary commercial font binaries or copyrighted photography.
   - For open-licensed fonts (e.g., SIL OFL), include their original license notice beside the font or link via stylesheet/CDN.
   - In `references/`, prefer structured Markdown notes, color/layout analyses, and attributed source URLs over storing third-party image files.
6. **Binary Discipline**: Keep committed PNGs and assets crisp and appropriately sized; avoid committing raw multi-hundred-megabyte working files (`.psd`, `.ai`, `.blend`, uncompressed video).
