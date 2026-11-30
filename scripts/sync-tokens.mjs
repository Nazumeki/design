#!/usr/bin/env node
/**
 * Syncs canonical W3C Design Tokens (tokens/prism.tokens.json) from palette/themes.css
 * and audits ramp monotonicity and WCAG 2.1 contrast ratios.
 *
 * Usage:
 *   node scripts/sync-tokens.mjs           # Generate/update tokens/prism.tokens.json
 *   node scripts/sync-tokens.mjs --check   # Verify tokens/prism.tokens.json is in sync
 *   node scripts/sync-tokens.mjs --report  # Print full 12-style contrast & anchor report
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CSS_PATH = path.join(ROOT, "palette", "themes.css");
const OUT_PATH = path.join(ROOT, "tokens", "prism.tokens.json");
const DEMO_PATH = path.join(ROOT, "palette", "demo.html");

const STEPS = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900"];

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex)
    .map((v) => v / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA, hexB) {
  const lA = relativeLuminance(hexA);
  const lB = relativeLuminance(hexB);
  return (Math.max(lA, lB) + 0.05) / (Math.min(lA, lB) + 0.05);
}

function wcagGrade(ratio) {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "AA-Large";
  return "Fail";
}

function extractVars(blockText) {
  const vars = {};
  if (!blockText) return vars;
  for (const m of blockText.matchAll(/--([a-z0-9_-]+):\s*([^;]+);/g)) {
    vars[m[1]] = m[2].trim();
  }
  return vars;
}

function parsePaletteCss(css) {
  const anchorRegex =
    /\/\*\s*(\d{2})\/12\s+([A-Za-z]+)\s+(Light|Dark)\s+—\s+anchor:\s*(\d+)\s*\*\//g;
  const order = [];
  const meta = {};

  let match;
  while ((match = anchorRegex.exec(css)) !== null) {
    const [, index, name, modeRaw, step] = match;
    const slug = name.toLowerCase();
    const mode = modeRaw.toLowerCase();
    if (!meta[slug]) {
      order.push(slug);
      meta[slug] = { index: Number(index), name, slug, anchors: {} };
    }
    meta[slug].anchors[mode] = step;
  }

  const primRegex =
    /--([a-z]+)-(light|dark)-(\d+):\s*(#[0-9A-Fa-f]{6});\s*\/\*\s*(oklch\([^)]+\))\s*\*\//g;
  const primitives = { light: {}, dark: {} };
  let totalPrimitives = 0;

  while ((match = primRegex.exec(css)) !== null) {
    const [, slug, mode, step, hex, oklch] = match;
    primitives[mode][slug] ??= {};
    primitives[mode][slug][step] = {
      hex: hex.toUpperCase(),
      rgb: hexToRgb(hex),
      oklch,
    };
    totalPrimitives += 1;
  }

  const rootBlock = css.match(/:root\s*\{([\s\S]*?)\}/);
  const lightBlock = css.match(/:root,\s*\[data-theme="light"\][^{]*\{([\s\S]*?)\}/);
  const darkBlock = css.match(/\[data-theme="dark"\][^{]*\{([\s\S]*?)\}/);

  const rootVars = extractVars(rootBlock?.[1]);
  const modeVars = {
    light: extractVars(lightBlock?.[1]),
    dark: extractVars(darkBlock?.[1]),
  };

  const resolveVar = (val, mode, depth = 0) => {
    if (!val || depth > 8) return val;
    return val.replace(/var\(--([a-z0-9_-]+)\)/g, (_, name) => {
      const next = modeVars[mode][name] ?? rootVars[name];
      return next ? resolveVar(next, mode, depth + 1) : `var(--${name})`;
    });
  };

  const toDtcgRef = (val, mode) => {
    if (!val) return undefined;
    const pinned = val.match(/^var\(--([a-z]+)-(light|dark)-(\d+)\)$/);
    if (pinned) return `{color.${pinned[2]}.${pinned[1]}.${pinned[3]}}`;
    const active = val.match(/^var\(--([a-z]+)-(\d+)\)$/);
    if (active) return `{color.${mode}.${active[1]}.${active[2]}}`;
    const role = val.match(/^var\(--([a-z0-9_-]+)\)$/);
    if (role) {
      const next = modeVars[mode][role[1]] ?? rootVars[role[1]];
      if (next && next !== val) return toDtcgRef(next, mode);
    }
    return resolveVar(val, mode);
  };

  const styleBindings = { light: {}, dark: {} };
  for (const mode of ["light", "dark"]) {
    const ringAlpha = modeVars[mode]["_sp-ring-alpha"];
    for (const slug of order) {
      const mv = modeVars[mode];
      const accentRgb = resolveVar(mv[`${slug}-accent-rgb`], mode);
      styleBindings[mode][slug] = {
        accent: toDtcgRef(mv[`${slug}-accent`], mode),
        accentHover: toDtcgRef(mv[`${slug}-accent-hover`], mode),
        accentActive: toDtcgRef(mv[`${slug}-accent-active`], mode),
        solid: toDtcgRef(mv[`${slug}-solid`], mode),
        solidHover: toDtcgRef(mv[`${slug}-solid-hover`], mode),
        solidActive: toDtcgRef(mv[`${slug}-solid-active`], mode),
        soft: `{color.${mode}.${slug}.100}`,
        softHover: `{color.${mode}.${slug}.200}`,
        softActive: `{color.${mode}.${slug}.300}`,
        borderSubtle: `{color.${mode}.${slug}.200}`,
        border: `{color.${mode}.${slug}.300}`,
        borderStrong: `{color.${mode}.${slug}.400}`,
        text: toDtcgRef(mv[`${slug}-text`], mode),
        textStrong: toDtcgRef(mv[`${slug}-text-strong`], mode),
        ink: toDtcgRef(mv[`${slug}-ink`], mode),
        onSolid: toDtcgRef(mv[`${slug}-on-solid`], mode),
        ring: `rgb(${accentRgb} / ${ringAlpha})`,
      };
    }
  }

  return { order, meta, primitives, styleBindings, modeVars, toDtcgRef, resolveVar, totalPrimitives };
}

function validatePalette({ order, meta, primitives, totalPrimitives }) {
  const errors = [];
  if (order.length !== 12) {
    errors.push(`Expected 12 styles, found ${order.length}`);
  }
  if (totalPrimitives !== 240) {
    errors.push(`Expected 240 primitive tokens, found ${totalPrimitives}`);
  }

  for (const mode of ["light", "dark"]) {
    for (const slug of order) {
      const ramp = primitives[mode][slug];
      if (!ramp) {
        errors.push(`Missing ${mode} ramp for ${slug}`);
        continue;
      }
      let prevLum = null;
      for (const step of STEPS) {
        const entry = ramp[step];
        if (!entry) {
          errors.push(`Missing token --${slug}-${mode}-${step}`);
          continue;
        }
        const lum = relativeLuminance(entry.hex);
        if (prevLum !== null) {
          if (mode === "light" && lum >= prevLum) {
            errors.push(
              `Non-monotonic light luminance for ${slug}-${step} (${lum.toFixed(4)} >= ${prevLum.toFixed(4)})`
            );
          }
          if (mode === "dark" && lum <= prevLum) {
            errors.push(
              `Non-monotonic dark luminance for ${slug}-${step} (${lum.toFixed(4)} <= ${prevLum.toFixed(4)})`
            );
          }
        }
        prevLum = lum;
      }
      if (!meta[slug].anchors[mode]) {
        errors.push(`Missing anchor metadata for ${slug} (${mode})`);
      }
    }
  }
  return errors;
}

function buildDtcgTokens({ order, meta, primitives, styleBindings, modeVars, toDtcgRef, resolveVar }) {
  const buildSemantic = (mode) => {
    const mv = modeVars[mode];
    const ref = (name) => ({ $value: toDtcgRef(`var(--${name})`, mode) });
    const raw = (name) => ({ $value: resolveVar(mv[name], mode) });
    return {
      $type: "color",
      canvas: ref("color-canvas"),
      surface: ref("color-surface"),
      elevated: ref("color-elevated"),
      surfaceRaised: ref("color-surface-raised"),
      surfaceSunken: ref("color-surface-sunken"),
      surfaceInverse: ref("color-surface-inverse"),
      surfaceGlass: raw("color-surface-glass"),
      surfaceGlassStrong: raw("color-surface-glass-strong"),
      scrim: raw("color-scrim"),
      borderSubtle: raw("color-border-subtle"),
      border: ref("color-border"),
      borderStrong: ref("color-border-strong"),
      borderFocus: ref("color-border-focus"),
      muted: ref("color-muted"),
      inkSecondary: ref("color-ink-secondary"),
      inkSubtle: ref("color-ink-subtle"),
      inkInverse: ref("color-ink-inverse"),
      ink: ref("color-ink"),
      link: ref("color-link"),
      linkHover: ref("color-link-hover"),
      ring: raw("color-ring"),
      feedback: {
        info: {
          accent: ref("color-info"),
          solid: ref("color-info-solid"),
          soft: ref("color-info-soft"),
          border: ref("color-info-border"),
          text: ref("color-info-text"),
          ink: ref("color-info-ink"),
          onSolid: ref("color-info-on-solid"),
        },
        success: {
          accent: ref("color-success"),
          solid: ref("color-success-solid"),
          soft: ref("color-success-soft"),
          border: ref("color-success-border"),
          text: ref("color-success-text"),
          ink: ref("color-success-ink"),
          onSolid: ref("color-success-on-solid"),
        },
        warning: {
          accent: ref("color-warning"),
          solid: ref("color-warning-solid"),
          soft: ref("color-warning-soft"),
          border: ref("color-warning-border"),
          text: ref("color-warning-text"),
          ink: ref("color-warning-ink"),
          onSolid: ref("color-warning-on-solid"),
        },
        danger: {
          accent: ref("color-danger"),
          solid: ref("color-danger-solid"),
          soft: ref("color-danger-soft"),
          border: ref("color-danger-border"),
          text: ref("color-danger-text"),
          ink: ref("color-danger-ink"),
          onSolid: ref("color-danger-on-solid"),
        },
      },
      chart: Object.fromEntries(
        Array.from({ length: 9 }, (_, i) => [String(i + 1), ref(`chart-${i + 1}`)])
      ),
    };
  };

  const out = {
    $description:
      "Satin Prism — Dual Light (Macaron) & Dark (Morandi) 12-Style OKLCH Design Tokens. Auto-synced from palette/themes.css.",
    $extensions: {
      "nazumeki.prism": {
        name: "Satin Prism",
        source: "palette/themes.css",
        defaultBase: "alabaster",
        bases: ["alabaster", "opal", "wisteria"],
        styles: order.map((slug) => ({
          index: meta[slug].index,
          name: meta[slug].name,
          slug,
          lightAnchor: meta[slug].anchors.light,
          darkAnchor: meta[slug].anchors.dark,
        })),
      },
    },
    color: {
      light: { $type: "color" },
      dark: { $type: "color" },
    },
    semantic: {
      light: buildSemantic("light"),
      dark: buildSemantic("dark"),
    },
    styles: {
      light: {},
      dark: {},
    },
  };

  for (const mode of ["light", "dark"]) {
    const canvasHex = primitives[mode].alabaster["50"].hex;
    for (const slug of order) {
      out.color[mode][slug] = {};
      const anchorStep = meta[slug].anchors[mode];
      for (const step of STEPS) {
        const entry = primitives[mode][slug][step];
        const vsWhite = Number(contrastRatio(entry.hex, "#FFFFFF").toFixed(2));
        const vsObsidian = Number(contrastRatio(entry.hex, "#141414").toFixed(2));
        const vsCanvas = Number(contrastRatio(entry.hex, canvasHex).toFixed(2));
        const token = {
          $value: entry.hex,
          $extensions: {
            "nazumeki.prism": {
              oklch: entry.oklch,
              rgb: entry.rgb,
              cssVar: `--${slug}-${mode}-${step}`,
              ...(step === anchorStep ? { anchor: true } : {}),
              contrast: {
                vsWhite,
                vsObsidian,
                vsCanvas,
              },
            },
          },
        };
        out.color[mode][slug][step] = token;
      }

      const b = styleBindings[mode][slug];
      out.styles[mode][slug] = {
        $type: "color",
        accent: { $value: b.accent },
        accentHover: { $value: b.accentHover },
        accentActive: { $value: b.accentActive },
        solid: { $value: b.solid },
        solidHover: { $value: b.solidHover },
        solidActive: { $value: b.solidActive },
        soft: { $value: b.soft },
        softHover: { $value: b.softHover },
        softActive: { $value: b.softActive },
        borderSubtle: { $value: b.borderSubtle },
        border: { $value: b.border },
        borderStrong: { $value: b.borderStrong },
        text: { $value: b.text },
        textStrong: { $value: b.textStrong },
        ink: { $value: b.ink },
        onSolid: { $value: b.onSolid },
        ring: { $value: b.ring },
      };
    }
  }

  return out;
}

function printReport({ order, meta, primitives }) {
  console.log("\nSatin Prism — Verified Anchor & WCAG Contrast Audit\n");
  for (const mode of ["light", "dark"]) {
    const label = mode === "light" ? "LIGHT MODE (Macaron Light)" : "DARK MODE (Morandi Dark)";
    console.log(label);
    console.log("─".repeat(92));
    console.log(
      "Idx   Style        Step  HEX      RGB           OKLCH                      #FFF   #141414"
    );
    for (const slug of order) {
      const m = meta[slug];
      const step = m.anchors[mode];
      const e = primitives[mode][slug][step];
      const cW = contrastRatio(e.hex, "#FFFFFF");
      const cD = contrastRatio(e.hex, "#141414");
      const rgbStr = e.rgb.map((v) => String(v).padStart(3)).join(" ");
      console.log(
        `${String(m.index).padStart(2, "0")}/12 ${m.name.padEnd(11)}  ${step.padEnd(4)}  ${e.hex}  ${rgbStr}   ${e.oklch.padEnd(25)}  ${cW.toFixed(1).padStart(4)}   ${cD.toFixed(1).padStart(4)} (${wcagGrade(Math.max(cW, cD))})`
      );
    }
    console.log("");
  }
}

function buildOklchMap({ order, primitives }) {
  const map = { light: {}, dark: {} };
  for (const mode of ["light", "dark"]) {
    for (const slug of order) {
      map[mode][slug] = {};
      for (const step of STEPS) {
        map[mode][slug][step] = primitives[mode][slug][step].oklch;
      }
    }
  }
  return map;
}

function renderDemoWithOklch(demoText, oklchMap) {
  const blockRe =
    /(\/\*\s*prism:oklch:start\s*\*\/)[\s\S]*?(\/\*\s*prism:oklch:end\s*\*\/)/;
  if (!blockRe.test(demoText)) return null;
  return demoText.replace(
    blockRe,
    `$1\n    const OKLCH_MAP = ${JSON.stringify(oklchMap)};\n    $2`
  );
}

const args = new Set(process.argv.slice(2));
const css = fs.readFileSync(CSS_PATH, "utf8");
const parsed = parsePaletteCss(css);
const errors = validatePalette(parsed);

if (errors.length > 0) {
  console.error("Palette validation failed:");
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

const tokens = buildDtcgTokens(parsed);
const serialized = JSON.stringify(tokens, null, 2) + "\n";
const oklchMap = buildOklchMap(parsed);

if (args.has("--report")) {
  printReport(parsed);
}

if (args.has("--check")) {
  if (!fs.existsSync(OUT_PATH)) {
    console.error(`Missing ${path.relative(ROOT, OUT_PATH)}. Run: node scripts/sync-tokens.mjs`);
    process.exit(1);
  }
  const existing = fs.readFileSync(OUT_PATH, "utf8").replace(/\r\n/g, "\n");
  if (existing !== serialized) {
    console.error(`Out of sync: ${path.relative(ROOT, OUT_PATH)} differs from palette/themes.css`);
    process.exit(1);
  }
  if (fs.existsSync(DEMO_PATH)) {
    const existingDemo = fs.readFileSync(DEMO_PATH, "utf8").replace(/\r\n/g, "\n");
    const expectedDemo = renderDemoWithOklch(existingDemo, oklchMap);
    if (expectedDemo !== null && expectedDemo !== existingDemo) {
      console.error(`Out of sync: ${path.relative(ROOT, DEMO_PATH)} OKLCH data differs from palette/themes.css`);
      process.exit(1);
    }
  }
  console.log(`OK: 240 primitive tokens validated; ${path.relative(ROOT, OUT_PATH)} and demo OKLCH data are in sync.`);
  process.exit(0);
}

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, serialized, "utf8");

if (fs.existsSync(DEMO_PATH)) {
  const existingDemo = fs.readFileSync(DEMO_PATH, "utf8").replace(/\r\n/g, "\n");
  const updatedDemo = renderDemoWithOklch(existingDemo, oklchMap);
  if (updatedDemo !== null && updatedDemo !== existingDemo) {
    fs.writeFileSync(DEMO_PATH, updatedDemo, "utf8");
  }
}

console.log(
  `Synced ${parsed.totalPrimitives} primitive tokens (12 styles x 10 steps x 2 modes) -> ${path.relative(ROOT, OUT_PATH)}`
);
