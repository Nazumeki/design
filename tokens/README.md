# Tokens

Canonical, machine-readable design tokens following the **W3C Design Tokens Community Group (DTCG)** JSON structure.

## Current Artifacts

| File | Source | Contents |
| :--- | :--- | :--- |
| [`prism.tokens.json`](prism.tokens.json) | [`palette/themes.css`](../palette/themes.css) | All 240 Satin Prism primitives (12 styles × 10 steps × Light & Dark), semantic base tokens, feedback & chart tokens, symmetric style bindings, OKLCH values, RGB tuples, and computed WCAG 2.1 contrast ratios. |

## Regenerating & Checking

`tokens/prism.tokens.json` is generated from `palette/themes.css` so values never drift:

```bash
# Regenerate tokens from palette/themes.css
node scripts/sync-tokens.mjs

# Verify tokens are in sync and print WCAG contrast audit
node scripts/sync-tokens.mjs --check --report
```

## Planned Additions

- `typography.tokens.json` — font families, fluid type scales, line heights, letter spacing
- `surfaces.tokens.json` — elevation shadows, glass translucency, radii, spacing rhythm
- `motion.tokens.json` — easing cubic-beziers, spring presets, durations
- Optional generated target exports (e.g. `dist/tailwind-theme.css`, SCSS maps) once multiple foundation domains are populated
