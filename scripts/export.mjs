// Writes every brand SVG to /assets from the single source, brandbook/marks.js.
// Usage: node scripts/export.mjs
// Text in lockups is live Raleway / IBM Plex Mono: outline it in Figma or Illustrator before sending to print.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { globalThis: {} };
ctx.globalThis = ctx;
vm.runInNewContext(readFileSync(join(root, 'brandbook/marks.js'), 'utf8'), ctx);
const B = ctx.BROAD, C = B.C;

const FONTS = `<style>@import url('https://fonts.googleapis.com/css2?family=Raleway:wght@400;600;700;800&amp;family=IBM+Plex+Mono&amp;display=swap');</style>`;
const xmlns = (s) => (s.includes('xmlns=') ? s : s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
const withFonts = (s) => (/<text/.test(s) ? s.replace(/(<svg[^>]*>)/, `$1${FONTS}`) : s);
let n = 0;
function out(rel, svg) {
  const p = join(root, 'assets', rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, `<?xml version="1.0" encoding="UTF-8"?>\n${withFonts(xmlns(svg))}\n`);
  n++;
}

/* logo */
const builds = {
  'ink-on-light': { front: C.ink, back: 'warm', slot: C.lagoon },
  'bone-on-dark': { front: C.paper, back: 'warm-dark', slot: C.lagoon },
  'harmattan': { front: C.harmattan, back: 'warm-dark', slot: C.lagoon },
};
for (const [k, o] of Object.entries(builds)) out(`logo/symbol-${k}.svg`, B.mark(o));
out('logo/symbol-mono-ink.svg', B.mark({ front: C.ink, mono: true }));
out('logo/symbol-mono-bone.svg', B.mark({ front: C.paper, mono: true }));
for (const kind of ['horizontal', 'stacked', 'masthead']) {
  out(`logo/lockup-${kind}-ink.svg`, B.lockup({ kind }));
  out(`logo/lockup-${kind}-bone.svg`, B.lockup({ kind, fill: C.paper }));
}
out('logo/lockup-studio.svg', B.lockup({ sub: 'Studio' }));
out('logo/endorsement.svg', B.endorse());
out('logo/endorsement-bone.svg', B.endorse({ fg: C.paper, line: C.paper }));
for (const bg of ['ink', 'harmattan', 'lagoon', 'paper']) {
  out(`logo/avatar-${bg}.svg`, B.avatar({ bg: C[bg], fg: bg === 'paper' || bg === 'harmattan' ? C.ink : C.paper }));
}

/* columns */
for (const col of B.COLUMNS) {
  out(`columns/${col.id}.svg`, B.columnLockup(col));
  out(`columns/${col.id}-dark.svg`, B.columnLockup(col, { dark: true }));
}

/* patterns: ink on bone, and bone on oxblood */
for (const id of Object.keys(B.PATTERN_INFO)) {
  out(`patterns/${id}-ink.svg`, B.pattern(id, { color: C.ink, bg: C.paper, w: 800, h: 480 }));
  out(`patterns/${id}-harmattan.svg`, B.pattern(id, { color: C.harmattan, bg: C.oxblood, w: 800, h: 480 }));
}

/* stickers + illustrations (each illustration also as a die-cut sticker) */
for (const id of Object.keys(B.STICKERS)) out(`stickers/${id}.svg`, B.sticker(id));
for (const id of Object.keys(B.ILLOS)) {
  out(`illustrations/${id}.svg`, B.illo(id));
  out(`stickers/illo-${id}.svg`, B.illo(id, { sticker: true }));
}

/* tokens */
mkdirSync(join(root, 'assets'), { recursive: true });
writeFileSync(join(root, 'assets/tokens.json'), JSON.stringify({
  color: C,
  font: { display: 'Raleway 800, lining-nums', text: 'Newsreader', mono: 'IBM Plex Mono' },
  ease: 'cubic-bezier(.2,.7,.1,1)', easeIn: 'cubic-bezier(.5,0,.75,0)',
}, null, 2));
console.log(`Wrote ${n} SVGs + tokens.json to assets/`);
