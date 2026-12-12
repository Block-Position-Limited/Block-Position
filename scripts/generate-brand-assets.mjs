/**
 * Block Position: brand asset generator.
 *
 * Generates the logo concept files (SVG, outlined type) and the inline path
 * data used by the <Logo /> component. Re-run after any change to the mark
 * geometry or wordmark settings:
 *
 *   npm run brand:generate
 *
 * Source typeface: Space Grotesk (SIL Open Font License), in brand/source-fonts.
 * ALL LOGO CONCEPTS REQUIRE CLIENT APPROVAL BEFORE PRODUCTION USE.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import opentype from "opentype.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = (p) => path.join(root, p);

const COLORS = {
  graphite: "#16181D",
  iron: "#2A2E36",
  cobalt: "#1D4ED8",
  signal: "#5B8CFF",
  steel: "#A6ADB5",
  white: "#FFFFFF",
};

/* ------------------------------------------------------------------ */
/* Mark geometry: "The Positioned Block"                               */
/* A 48-unit square built from a stem and two bowls (reading as B / P) */
/* with one olive module locked into the top-right grid position.      */
/* ------------------------------------------------------------------ */
const MARK = {
  size: 48,
  body: [
    [0, 0, 12, 48], // stem
    [16, 0, 20, 20], // upper bowl
    [16, 24, 32, 24], // lower bowl
  ],
  accent: [40, 0, 8, 8], // the positioned block
};

const rect = ([x, y, w, h]) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const markBodyPath = MARK.body.map(rect).join("");
const markAccentPath = rect(MARK.accent);

/* ------------------------------------------------------------------ */
/* Wordmark: BLOCK POSITION, Space Grotesk 600, wide tracking          */
/* ------------------------------------------------------------------ */
function wordmarkPath(text, fontFile, size, tracking) {
  const font = opentype.parse(
    fs.readFileSync(out(`brand/source-fonts/${fontFile}`)).buffer,
  );
  let x = 0;
  const commands = [];
  const capHeight = (font.tables.os2.sCapHeight / font.unitsPerEm) * size;
  for (const ch of text) {
    const glyph = font.charToGlyph(ch);
    const p = glyph.getPath(x, capHeight, size);
    commands.push(p.toPathData(2));
    x += (glyph.advanceWidth / font.unitsPerEm) * size + tracking;
  }
  return { d: commands.join(""), width: x - tracking, height: capHeight };
}

const WM = wordmarkPath("BLOCK POSITION", "space-grotesk-latin-600-normal.woff", 20, 3.2);

/* Horizontal lockup: mark 48 high, wordmark vertically centred */
const gap = 18;
const wmScaleH = 1; // wordmark cap height 20*0.7 ≈ 14
const horiz = {
  width: Math.ceil(MARK.size + gap + WM.width),
  height: MARK.size,
  wmX: MARK.size + gap,
  wmY: (MARK.size - WM.height * wmScaleH) / 2,
};

/* Stacked lockup: mark centred above wordmark */
const stacked = {
  width: Math.ceil(WM.width),
  markX: (WM.width - MARK.size) / 2,
  wmY: MARK.size + 20,
};
stacked.height = Math.ceil(stacked.wmY + WM.height);

function svg({ w, h, body, title }) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 4}" height="${h * 4}" role="img" aria-labelledby="t">
<title id="t">${title}</title>
${body}
</svg>
`;
}

const variants = {
  dark: { fg: COLORS.white, accent: COLORS.signal, bg: COLORS.graphite, label: "for dark backgrounds" },
  light: { fg: COLORS.graphite, accent: COLORS.cobalt, bg: COLORS.white, label: "for light backgrounds" },
  mono: { fg: "#000000", accent: "#000000", bg: null, label: "single colour" },
};

fs.mkdirSync(out("public/brand"), { recursive: true });

for (const [name, v] of Object.entries(variants)) {
  const mark = `<path fill="${v.fg}" d="${markBodyPath}"/><path fill="${v.accent}" d="${markAccentPath}"/>`;
  // Primary: horizontal lockup
  fs.writeFileSync(
    out(`public/brand/block-position-primary-${name}.svg`),
    svg({
      w: horiz.width,
      h: horiz.height,
      title: `Block Position primary logo concept (${v.label})`,
      body: `${mark}<g transform="translate(${horiz.wmX} ${horiz.wmY.toFixed(2)})"><path fill="${v.fg}" d="${WM.d}"/></g>`,
    }),
  );
  // Secondary: stacked lockup
  fs.writeFileSync(
    out(`public/brand/block-position-secondary-${name}.svg`),
    svg({
      w: stacked.width,
      h: stacked.height,
      title: `Block Position secondary logo concept (${v.label})`,
      body: `<g transform="translate(${stacked.markX.toFixed(2)} 0)">${mark}</g><g transform="translate(0 ${stacked.wmY})"><path fill="${v.fg}" d="${WM.d}"/></g>`,
    }),
  );
  // Monogram
  fs.writeFileSync(
    out(`public/brand/block-position-monogram-${name}.svg`),
    svg({ w: 48, h: 48, title: `Block Position monogram (${v.label})`, body: mark }),
  );
}

/* Favicon / app icon: monogram on an obsidian tile */
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<rect width="64" height="64" rx="10" fill="${COLORS.graphite}"/>
<g transform="translate(14 14) scale(0.75)"><path fill="${COLORS.white}" d="${markBodyPath}"/><path fill="${COLORS.signal}" d="${markAccentPath}"/></g>
</svg>
`;
fs.writeFileSync(out("src/app/icon.svg"), icon);
fs.writeFileSync(out("public/brand/block-position-favicon.svg"), icon);

/* Inline path data for the React <Logo /> component */
const ts = `// AUTO-GENERATED by scripts/generate-brand-assets.mjs. Do not edit by hand.
// Logo concepts are subject to client approval before production use.
export const LOGO = {
  markSize: ${MARK.size},
  markBody: "${markBodyPath}",
  markAccent: "${markAccentPath}",
  wordmark: "${WM.d}",
  wordmarkWidth: ${WM.width.toFixed(2)},
  wordmarkHeight: ${WM.height.toFixed(2)},
  horizontal: { width: ${horiz.width}, height: ${horiz.height}, wmX: ${horiz.wmX}, wmY: ${horiz.wmY.toFixed(2)} },
} as const;
`;
fs.writeFileSync(out("src/components/brand/logo-data.ts"), ts);

console.log("Brand assets generated:", fs.readdirSync(out("public/brand")).join(", "));
