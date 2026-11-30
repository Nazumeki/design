# Typography

> **Status**: Ready for curation

Type systems, pairings, modular scales, and optical styling rules aligned with the calm, editorial aesthetic of this collection.

## Baseline Pairing (Established in Satin Prism Specimens)

The Satin Prism specimen sheets already establish a clean two-family technical-editorial voice:

- **Display & UI Sans**: `'Inter', 'SF Pro Display', 'Segoe UI', system-ui, sans-serif` — light-to-regular display weights (`350`–`400`) with tight display tracking (`-0.025em`)
- **Technical Metadata & Code**: `'JetBrains Mono', 'SF Mono', 'Cascadia Mono', 'Consolas', monospace` — tabular figures and crisp precision for token identifiers, HEX/OKLCH specs, and code

## What Can Go Here

- `typography.css` — CSS custom properties for font stacks, fluid `clamp()` scales, leading, tracking, and OpenType features (`tnum`, `ss01`, `cv01`)
- **Latin + CJK pairings** — harmonious Japanese / Chinese serif & sans companions matched by x-height and optical weight
- **Editorial prose styles** — `prose.css` tuned for long-form essays, footnotes, and code snippets
- **Type specimens** — static `.svg` / `.png` specimen posters and an interactive `demo.html`

> **License note**: Prefer system stacks, CDN links, or SIL OFL fonts (with upstream license notice) rather than committing proprietary commercial font binaries.
