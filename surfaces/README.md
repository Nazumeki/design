# Surfaces

> **Status**: Ready for curation

Tactile materials, light-response recipes, elevation shadows, borders, and spatial layout grids.

## Seeds Already in This Collection

Two signature surface languages are already encoded in [`palette/`](../palette/):

- **Satin Drape (Procedural SVG Filters)** — `feTurbulence` + `feDisplacementMap` + `feDiffuseLighting` / `feSpecularLighting` blended via `soft-light` & `screen` (see [`palette/palette.svg`](../palette/palette.svg))
- **Frosted Glass & Warm Elevation** — `--color-surface-glass`, `--color-surface-glass-strong`, `--surface-sheen`, and `--shadow-xs` through `--shadow-xl` in [`palette/themes.css`](../palette/themes.css)

## What Can Go Here

- **Textures & SVG filters** — reusable `satin.svg`, fine film grain, linen/paper noise overlays, subtle mesh gradients
- **Glass & translucent layers** — `backdrop-filter` frosted glass, acrylic, and obsidian-glass recipes calibrated for both Macaron Light and Morandi Dark
- **Elevation & hairlines** — shadow scales, inner light-catch borders, divider rules
- **Spatial grids & radii** — spacing rhythm (`4px`/`8px`), Swiss editorial column grids, and consistent corner-radius tokens
