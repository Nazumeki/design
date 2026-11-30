# Scripts

Zero-dependency Node.js utilities for validating, auditing, and syncing design artifacts across the repository.

## Available Scripts

| Script | Purpose | Usage |
| :--- | :--- | :--- |
| [`sync-tokens.mjs`](sync-tokens.mjs) | Parses `palette/themes.css`, validates ramp luminance monotonicity & token completeness (240 primitives), audits WCAG 2.1 contrast ratios, and syncs `tokens/prism.tokens.json`. | `node scripts/sync-tokens.mjs [--check] [--report]` |

## Planned Utilities

- **Theme generators** — compile `tokens/prism.tokens.json` into VS Code, Neovim, Ghostty, Obsidian, and Shiki themes under `themes/`
- **OKLCH ramp lab** — generate or tweak perceptually uniform 50–900 scales from anchor coordinates
- **Specimen rasterizer** — export deterministic high-DPI `.png` previews from `.svg` specimens
