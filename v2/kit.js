/* The Broad v2: marks and surfaces in the client's system (pen loop, Sceptre/Soil/Java/Cerulean, Raleway).
   The folded B is softened: corners and folds carry a very slight round, as Excel asked. */
(() => {
const K = { bone: '#F7F1EA', harm: '#EF6A24', lat: '#C2380F', haze: '#F4B48A', sceptre: '#490B0C', cer: '#A4BCD4', soil: '#462E24', java: '#1D120E', yellow: '#F3E5C2', linen: '#CBC5BA', grey: '#9C9A97', black: '#111111' };
const RAL = 'Raleway, sans-serif';
let uid = 0;
const BODY = 'M14 14H60L72 26V40L62 50H68L80 62V74L68 86H14Z M32 28H58V36H32Z M32 64H66V72H32Z';
const FOLDS = ['M60 14L72 26H60Z', 'M72 40L62 50V40Z', 'M68 50L80 62H68Z', 'M80 74L68 86V74Z'];
const FOLDC = { grey: ['#F2EFEA', '#B9B4AE', '#76716B'], linen: ['#FBF4E4', '#D9CFBE', '#9A9083'], warm: ['#F4B48A', '#D9693A', '#8E2A10'] };
const WLOOP = 'M78 58 C118 22 232 24 258 70 C284 116 214 156 150 158 C84 160 34 132 44 94 C52 62 104 44 168 42';
const BLOOP = 'M52 50 C82 20 150 24 158 78 C166 130 118 162 84 156 C44 150 20 120 28 86 C34 58 70 38 116 38';

/* the folded B, softened. (x, y) = top-left of the letter, h = letter height */
function softB(x, y, h, { fill = K.black, slot = K.yellow, fold = 'grey', round = 1.4 } = {}) {
  const s = h / 72, id = 'fb' + (uid++), c = FOLDC[fold];
  return `<g transform="translate(${x - 14 * s} ${y - 14 * s}) scale(${s})"><defs><linearGradient id="${id}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient></defs>
    <path d="${BODY}" fill-rule="evenodd" fill="${fill}" stroke="${fill}" stroke-width="${round}" stroke-linejoin="round"/>
    ${FOLDS.map((d) => `<path d="${d}" fill="url(#${id})" stroke="url(#${id})" stroke-width="${round}" stroke-linejoin="round"/>`).join('')}
    <rect x="${32 + round / 2}" y="${64 + round / 2}" width="${34 - round}" height="${8 - round}" rx="${round + .6}" fill="${slot}"/></g>`;
}
/* glass stroke, as in the client's glass builds */
const glassDef = (id, tint = K.cer) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".3" stop-color="#fff" stop-opacity=".2"/><stop offset=".55" stop-color="#fff" stop-opacity=".85"/><stop offset=".8" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity=".65"/></linearGradient>`;
function loopStroke(d, { color = K.black, w = 3, glass = false, tint = K.cer } = {}) {
  if (!glass) return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  const id = 'gl' + (uid++);
  return `<defs>${glassDef(id)}</defs><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="${w * 4}" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="${tint}" stroke-opacity=".5" stroke-width="${w * .55}" stroke-linecap="round" transform="translate(1.4 1.6)"/>
    <path d="${d}" fill="none" stroke="url(#${id})" stroke-width="${w}" stroke-linecap="round"/>`;
}
/* the B in its loop. (x, y) top-left of a square of side `size` */
function loopB(x, y, size, { fill = K.black, slot = K.yellow, fold = 'grey', loop = K.black, glass = false, lw = 3 } = {}) {
  const s = size / 180;
  return `<g transform="translate(${x} ${y}) scale(${s})">${loopStroke(BLOOP, { color: loop, w: lw, glass })}${softB(62.3, 59.1, 64.8, { fill, slot, fold })}</g>`;
}
/* the wordmark in its loop. box 300×180 scaled to width w */
function wordmark(x, y, w, { fill = K.black, loop = K.black, glass = false, lw = 2 } = {}) {
  const s = w / 300;
  return `<g transform="translate(${x} ${y}) scale(${s})">${loopStroke(WLOOP, { color: loop, w: lw, glass })}<text x="158" y="110" text-anchor="middle" font-family="${RAL}" font-weight="700" font-size="38" letter-spacing="-.6" fill="${fill}">The Broad</text></g>`;
}
/* grain: fine film grain, overlay-blended */
const grainDef = (id, amt = .5, freq = .85) => `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="${amt}"/></feComponentTransfer></filter>`;
const grain = (w, h, amt = .5, freq = .85) => { const id = 'gr' + (uid++); return `<defs>${grainDef(id, amt, freq)}</defs><rect width="${w}" height="${h}" filter="url(#${id})" style="mix-blend-mode:overlay"/>`; };
/* fields: soft light, no sun. Each is a base sweep plus two blooms */
const FIELDS = {
  dusk: [[K.lat, K.harm, K.haze], [[.18, .12, K.haze, .55], [.9, .95, K.sceptre, .55]]],
  noon: [[K.haze, '#F8D3B2', K.bone], [[.85, .1, '#FFFFFF', .5], [.1, .9, K.harm, .18]]],
  night: [[K.java, '#2E1512', K.sceptre], [[.85, .15, K.lat, .3], [.15, .9, '#000000', .45]]],
  ember: [[K.sceptre, K.lat, K.harm], [[.78, .2, K.haze, .45], [.1, .95, K.java, .5]]],
  cer: [['#7E99B6', K.cer, '#DCE4EC'], [[.85, .1, '#FFFFFF', .45], [.1, .95, K.soil, .25]]]
};
function field(name, x, y, w, h, { angle = 1 } = {}) {
  const [st, blooms] = FIELDS[name], id = 'fd' + (uid++);
  return `<defs><linearGradient id="${id}" x1="0" y1="${angle ? 1 : 0}" x2="1" y2="0">${st.map((c, i) => `<stop offset="${i / (st.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>
    ${blooms.map(([cx, cy, c, o], i) => `<radialGradient id="${id}b${i}" cx="${cx}" cy="${cy}" r=".75"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}</defs>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>${blooms.map((_, i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}b${i})"/>`).join('')}`;
}
/* a card with the client's folded corner, softened: rounded corners, the fold eased */
function card(x, y, w, h, { r = 16, e = 60, clip = null, fold = 'warm' } = {}) {
  const d = `M${x + r} ${y}H${x + w - e}L${x + w} ${y + e}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
  const id = 'ef' + (uid++), c = FOLDC[fold];
  const ear = `<defs><linearGradient id="${id}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".6" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient></defs>
    <path d="M${x + w - e} ${y}L${x + w} ${y + e}H${x + w - e + 6}Q${x + w - e} ${y + e} ${x + w - e} ${y + e - 6}Z" fill="url(#${id})" stroke="url(#${id})" stroke-width="2" stroke-linejoin="round"/>`;
  return { d, ear };
}
/* after render: draw a pen loop around every element marked data-loop (one key word per headline) */
function drawLoops(root) {
  root.querySelectorAll('svg').forEach((svg) => {
    const ctm = svg.getScreenCTM(); if (!ctm) return;
    const inv = ctm.inverse();
    svg.querySelectorAll('[data-loop]').forEach((el) => {
      const r = el.getBoundingClientRect();
      const p1 = new DOMPoint(r.left, r.top).matrixTransform(inv), p2 = new DOMPoint(r.right, r.bottom).matrixTransform(inv);
      const [color, w] = el.dataset.loop.split(',');
      const cx = (p1.x + p2.x) / 2, cy = (p1.y + p2.y) / 2 - (p2.y - p1.y) * .03, bw = (p2.x - p1.x) * 1.24, bh = (p2.y - p1.y) * 1.12;
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('transform', `translate(${cx} ${cy}) scale(${bw / 250} ${bh / 138}) translate(-160 -92)`);
      g.innerHTML = color === 'glass' ? loopStroke(WLOOP, { w: 2, glass: true }).replace(/stroke-width="([\d.]+)"/g, (m, v) => `stroke-width="${v}" vector-effect="non-scaling-stroke"`).replace(/stroke-width="([\d.]+)" vector/g, (m, v) => `stroke-width="${v * (+w || 6) / 2}" vector`)
        : `<path d="${WLOOP}" fill="none" stroke="${color}" stroke-width="${+w || 6}" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
      el.closest('text').after(g);
    });
  });
}
window.BV2 = { K, RAL, softB, loopB, wordmark, grain, field, card, loopStroke, drawLoops, WLOOP, BLOOP };
})();
