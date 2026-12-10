{
const B = window.BROAD, C = B.C;
/* v2: big pattern fills become his textures and fields; the chevron tape becomes a plain band */
(function () {
  const raw = B.pattern, V = window.BV2;
  const tex = (f, w, h, tint) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="../tex/${f}.jpg" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>${tint ? `<rect width="${w}" height="${h}" fill="${tint}" opacity=".18"/>` : ''}</svg>`;
  const fld = (k, w, h) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${V.field(k, 0, 0, w, h)}${V.grain(w, h, .5, 1)}</svg>`;
  /* his six colourways: every motif is drawn in one of these pairs */
  const WAYS = [['#1D120E', '#F3E5C2'], ['#1D120E', '#A4BCD4'], ['#111111', '#9C9A97'], ['#CBC5BA', '#462E24'], ['#F3E5C2', '#1D120E'], ['#F3E5C2', '#490B0C']];
  const rgb = (h) => { h = h.replace('#', '').slice(0, 6); return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)); };
  const dist = (a, b) => { const x = rgb(a), y = rgb(b); return (x[0] - y[0]) ** 2 + (x[1] - y[1]) ** 2 + (x[2] - y[2]) ** 2; };
  const lum = (h) => { const [r, g, b] = rgb(h); return .3 * r + .59 * g + .11 * b; };
  const way = (o) => {
    const c = o.color || '#1D120E', a = c.length > 7 ? c.slice(7) : '';
    if (o.bg && o.bg !== 'none' && /^#/.test(o.bg)) { const w = WAYS.reduce((m, p) => dist(p[1], o.bg) < dist(m[1], o.bg) ? p : m); return { ...o, color: w[0], bg: w[1] }; }
    return o; /* no ground: a tonal overlay on a field, keep its colour */
  };
  B.WAYS = WAYS;
  B.pattern = (id, o0 = {}) => {
    const o = o0.keep ? o0 : way(o0);
    const w = o.w || 400, h = o.h || 240, big = !o.raw && w * h > 50000;
    if (id === 'chevron' && !o.raw) return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><rect width="${w}" height="${h}" fill="${o.bg && o.bg !== 'none' ? o.bg : o.color || C.ink}"/></svg>`;
    if (id === 'weave' && big) return fld((o.color || '').toUpperCase() === '#3B140A' ? 'night' : 'ember', w, h);
    if (id === 'tollgate' && big) return tex('crumpled-sceptre', w, h);
    if (id === 'weekly' && big) return tex('newsprint-linen', w, h);
    if (id === 'salt' && big) return tex('stone-yellow', w, h);
    if (id === 'rant' && big) return tex('concrete-java', w, h);
    return raw(id, o);
  };
})();
const $ = (id) => document.getElementById(id);
const set = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mono = (front, cut) => B.mark({ front, mono: true, cut });
const solid = (front) => B.mark({ front, mono: true });

/* The fold-in: a horizon draws across (a broad view), the sheet folds itself into the B,
   and the horizon comes to rest in the lower slot. */
function foldMark({ front = C.paper, back = 'warm-dark', slot = C.lagoon, horizon = true } = {}) {
  return `<svg class="fold" viewBox="-3 0 100 100" role="img" aria-label="The Broad" style="overflow:visible">
    ${horizon ? `<rect class="hz" x="-400" y="66.5" width="900" height="3" fill="${slot}"/>` : ''}
    ${B.glyph({ front, back, slot, anim: true })}</svg>`;
}

/* halftone silhouette: the subject slot in thumbnails (Kalshi-style dot portrait) */
let fid = 0;
function figure(variant = 0, { dot = C.paper, light = .95 } = {}) {
  const id = 'f' + (fid++);
  const heads = [[210, 128, 62], [190, 120, 58], [225, 132, 66], [200, 118, 60]];
  const [cx, cy, r] = heads[variant % 4];
  return `<svg viewBox="0 0 400 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
  <pattern id="${id}p" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="2.5" fill="${dot}"/></pattern>
  <radialGradient id="${id}g" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity="${light}"/><stop offset=".55" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></radialGradient>
  <mask id="${id}m"><g fill="url(#${id}g)"><ellipse cx="${cx}" cy="${cy}" rx="${r * .86}" ry="${r}"/><path d="M${cx - 150} 360C${cx - 140} ${cy + 120} ${cx - 70} ${cy + 78} ${cx} ${cy + 76}C${cx + 70} ${cy + 78} ${cx + 140} ${cy + 120} ${cx + 160} 360Z"/><rect x="${cx - 24}" y="${cy + 40}" width="48" height="50"/></g></mask></defs>
  <rect width="400" height="360" fill="url(#${id}p)" mask="url(#${id}m)"/></svg>`;
}

/* hairline grid with slot marks where rules cross */
function grid(el, xs = [8, 34, 66, 92], ys = [22, 78], cross = [[34, 22], [92, 22], [8, 78], [66, 78]]) {
  if (!el) return;
  let h = '';
  xs.forEach((x, i) => h += `<i class="v" style="left:${x}%;animation-delay:${i * 90}ms"></i>`);
  ys.forEach((y, i) => h += `<i class="h" style="top:${y}%;animation-delay:${200 + i * 120}ms"></i>`);
  cross.forEach(([x, y], i) => h += `<b style="left:${x}%;top:${y}%;animation-delay:${1300 + i * 120}ms"></b>`);
  el.innerHTML = h;
}
function roller(ul) {
  if (!ul) return;
  const li = [...ul.children]; let i = 0;
  const step = () => { li.forEach((l, k) => l.classList.toggle('on', k === i)); ul.style.transform = `translateY(${(1 - i) * 1.2}em)`; i = (i + 1) % li.length; };
  step(); if (!reduce) setInterval(step, 2200);
}
const replay = (el) => el && el.querySelectorAll('*').forEach((n) => { n.style.animation = 'none'; void n.getBoundingClientRect(); n.style.animation = ''; });

const PH = (id) => `img/pexels-${id}.jpg`;
const CREDIT = { 10476512: 'Muhammad-Taha Ibrahim', 11572516: 'Kayode Balogun', 29292086: 'Darkshade Photos', 36859767: 'ELEVATEDSHOT', 29922683: 'Pezzy', 36037285: 'Ademola Adeola', 36602313: 'FERA', 36743658: 'FERA', 37405043: 'Fawaz Onakoya', 37567064: 'Edris Ibraheem', 38784178: 'Aminu Fahd', 39097156: 'Godspower Eshiobumhe Paul', 39332490: 'Achor David', 40785826: 'Umar Aliyu', 5409303: 'Richard Badejo' };
const at = (svg, x, y, w, h) => svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
const photoEl = (id, filter, pos = 'center') => `<img class="photo" src="${PH(id)}" alt="" loading="lazy" style="filter:url(#${filter});object-position:${pos}">`;

/* ── HERO ── */
set('navmark', B.mark({ front: C.paper, back: 'warm-dark', slot: C.lagoon }));
set('footmark', B.mark({ front: C.paper, back: 'warm-dark', slot: C.lagoon }));
set('sting', foldMark({ front: C.ink, back: 'warm' }));
if ($('title')) { let i = 0; $('title').innerHTML = 'The Broad'.split(' ').map((w) => `<span class="w" aria-hidden="true">${[...w].map((ch) => `<span style="--i:${i++}">${ch}</span>`).join('')}</span>`).join(' '); }
grid($('grid'));
roller($('roll'));

/* ── IDEA: construction ── */
const P = B.PIECES;
set('anatomy', `<svg viewBox="-3 -4 100 108" role="img" aria-label="Construction of the mark: one strip folded four times">
  ${Array.from({ length: 11 }, (_, i) => `<path d="M${i * 10} -4V104M-3 ${i * 10}H97" stroke="${C.ink}" stroke-opacity=".08" stroke-width=".3"/>`).join('')}
  ${B.glyph({ front: C.ink, back: 'warm', slot: C.lagoon })}
  <path d="M23 84V21H65V43H39M39 57H73V79H23" fill="none" stroke="${C.paper}" stroke-width=".6" stroke-dasharray="1.4 1.2" opacity=".8"/>
  ${B.CREASES.map((c) => `<path d="${c}" fill="none" stroke="${C.lagoon}" stroke-width=".5" stroke-dasharray="1 .8"/>`).join('')}
  <path d="M83 36V64" stroke="${C.lagoon}" stroke-width=".5"/><path d="M81.5 36H84.5M81.5 64H84.5" stroke="${C.lagoon}" stroke-width=".5"/>
  <text x="85.5" y="51" font-family="Raleway" font-weight="600" font-size="2.8" fill="${C.lagoon}">the fold</text>
  <text x="14" y="10" font-family="Raleway" font-weight="600" font-size="2.8" fill="${C.lead}">one strip, 14 wide</text>
  <text x="70" y="12" font-family="Raleway" font-weight="600" font-size="2.8" fill="${C.lead}">corner folded 45°</text>
  <text x="33" y="99" font-family="Raleway" font-weight="600" font-size="2.8" fill="${C.lead}">lower bowl +6: a broader base</text></svg>`);

/* ── SYSTEM ── */
set('arch-media', B.lockup({ fill: C.paper, sub: 'Media' }));
set('arch-broad', B.lockup({ fill: C.paper }));
set('arch-studio', B.lockup({ fill: C.paper, sub: 'Studio' }));
set('arch-cols', B.COLUMNS.slice(0, 4).map((c) => `<div>${B.columnLockup(c, { dark: true })}</div>`).join(''));
set('endorse', B.endorse({}));

/* ── LOGO ── */
set('l-symbol', B.avatar({ bg: C.oxblood }));
set('l-horiz', B.lockup({}));
set('l-stack', B.lockup({ kind: 'stacked' }));
set('l-mast', B.lockup({ kind: 'masthead' }));
/* pattern ground: a tonal motif behind a lockup, so a flat field still carries the system */
const patbg = (id, color, bg = 'none', scale = 1) => `<div class="patbg">${B.pattern(id, { color, bg, w: 400, h: 400, scale, raw: 1 })}</div>`;
const grounds = [
  ['t-ink', { fill: C.paper }, 'Soil', 'Bone sheet, linen fold', ''],
  ['t-paper', { fill: C.ink }, 'Bone', 'Ink sheet, harmattan reverse', ''],
  ['surface', { fill: C.paper }, 'Dusk', 'The field, with grain', `<div class="tape">${B.pattern('chevron', { color: C.oxblood, bg: C.haze, w: 400, h: 26 })}</div>`],
  ['t-harm', { fill: C.ink, back: 'warm-dark', slot: C.lagoon }, 'Harmattan', 'Java on a tonal fold weave', patbg('weave', '#E8631F', 'none', 1.3)],
  ['t-lagoon', { fill: C.ink, slot: C.paper }, 'Cerulean', 'Java on Cerulean, tonal blueprint', patbg('ideas', '#93AECA', 'none', 1.2)]
];
set('grounds', grounds.map(([cls, o, n, d, extra]) => `<div><div class="tile sq ${cls}">${extra}<div class="lk">${B.lockup({ kind: 'stacked', ...o })}</div></div><div class="cap"><span>${n}</span><span>${d}</span></div></div>`).join(''));
set('clear', B.lockup({}));
set('sizes', [64, 40, 24, 16].map((s) => `<div style="display:grid;justify-items:center;gap:8px"><div style="width:${s}px">${s < 32 ? solid(C.ink) : B.mark({ slot: C.lagoon })}</div><span class="mono">${s}px</span></div>`).join(''));
set('monos', [[C.ink, C.paper, 't-paper', 'One colour, ink'], [C.paper, C.oxblood, 't-ink', 'One colour, reversed'], [C.ink, C.harmattan, 't-harm', 'Stamp, emboss, foil']].map(([f, cut, cls, n]) => `<div><div class="tile ${cls}">${mono(f, cut)}</div><div class="cap"><span>${n}</span><span>Creases cut in the ground colour</span></div></div>`).join(''));
const donts = [
  ['Don’t stretch the sheet', `<div style="transform:scaleX(1.5);width:40%">${B.mark({ slot: C.lagoon })}</div>`],
  ['Don’t light both slots', `<div style="width:40%">${B.mark({ slot: C.lagoon, slotTop: C.lagoon })}</div>`],
  ['Don’t print the reverse in ink', `<div style="width:40%">${B.mark({ back: C.ink })}</div>`],
  ['Don’t put it on rainbow gradients', `<div style="width:40%;padding:10px;background:linear-gradient(90deg,#a3e635,#22d3ee,#e879f9)">${B.mark({ slot: C.lagoon })}</div>`]
];
set('donts', donts.map(([t, h]) => `<div><div class="tile t-white dont">${h}</div><div class="cap"><span>${t}</span><span></span></div></div>`).join(''));

/* ── COLUMNS ── */
set('colrows', B.COLUMNS.map((c) => `<div class="colrow"><div>${B.columnLockup(c, { dark: true })}</div>
  <div class="pat">${B.pattern(c.id, { color: '#F4B48A88', w: 600, h: 110, raw: 1 })}</div>
  <div><h3>${c.motif}</h3><p class="small" style="margin:6px 0 0">${B.PATTERN_INFO[c.id][1]}</p></div></div>`).join(''));

/* ── COLOUR ── */
const sw = [
  ['Java', '#1D120E', '29 18 14', 'Text, dark grounds. A warm black', C.paper],
  ['Soil', '#462E24', '70 46 36', 'Earth ground. Lightboxes, the book', C.paper],
  ['Sceptre', '#490B0C', '73 11 12', 'The deep red. Posters, column bands', C.paper],
  ['Laterite', '#C2380F', '194 56 15', 'Red earth. Links, tags, field base', C.paper],
  ['Harmattan', '#EF6A24', '239 106 36', 'The energy. Fields, merch, covers', C.ink],
  ['Haze', '#F4B48A', '244 180 138', 'Dust light. Field highlights', C.ink],
  ['Transparent Yellow', '#F3E5C2', '243 229 194', 'Type on dark, the B on dark', C.ink],
  ['Bone', '#F7F1EA', '247 241 234', 'Reading pages, cards', C.ink],
  ['Linen', '#CBC5BA', '203 197 186', 'Captions on dark, the fold', C.ink],
  ['Soli Grey', '#9C9A97', '156 154 151', 'The fold on light, hairlines', C.ink],
  ['Cerulean', '#A4BCD4', '164 188 212', 'The one cool note. The slot', C.ink],
  ['Black', '#111111', '17 17 17', 'Print only. One-colour stamps', C.paper]
];
set('swatches', sw.map(([n, hx, rgb, use, fg]) => `<div class="sw" style="background:${hx};color:${fg};min-height:170px"><b>${n}</b>${hx}<br>RGB ${rgb}<br>${use}</div>`).join(''));
set('ratio', [['#F7F1EA', 30], ['#1D120E', 22], ['#EF6A24', 16], ['#490B0C', 12], ['#462E24', 8], ['#F4B48A', 6], ['#CBC5BA', 4], ['#A4BCD4', 2]].map(([c, w]) => `<span style="background:${c};width:${w}%;outline:1px solid #1d120e14"></span>`).join(''));
set('gradients', [
  ['surface', 'Dusk', 'Laterite to Harmattan to Haze. The default for video, covers and billboards.'],
  ['surface light', 'Noon', 'Haze into Bone. For essays, light covers and The Weekly.'],
  ['surface warm', 'Ember', 'Sceptre up through Laterite. For Toll Gate and posters.'],
  ['surface night', 'Night', 'Java into Sceptre, barely lit. For The Rant, Studio and late films.']
].map(([cls, n, d]) => `<div><div class="tile ${cls}" style="aspect-ratio:4/3"></div><div class="cap"><span>${n}</span><span></span></div><p class="small" style="margin:6px 0 0">${d}</p></div>`).join(''));
set('pairs', [['Java on Bone', C.paper, C.ink, '16.4 : 1 · AAA'], ['Yellow on Sceptre', '#490B0C', '#F3E5C2', '12.6 : 1 · AAA'], ['Java on Harmattan', C.harmattan, C.ink, '5.9 : 1 · AA'], ['Java on Cerulean', '#A4BCD4', C.ink, '9.4 : 1 · AAA']]
  .map(([t, bg, fg, r]) => `<div style="background:${bg};color:${fg};border:1px solid #170e0a1a">${t}<small>${r}</small></div>`).join(''));

/* ── PATTERNS ── */
const pids = ['weave', 'chevron', 'rule', 'weekly', 'tollgate', 'ideas', 'salt', 'rant'];
const pcol = [[C.ink, C.harmattan], [C.harmattan, C.oxblood], [C.ink, C.paper], [C.ink, C.haze], [C.paper, C.oxblood], [C.lagoon, C.paper], [C.ink, C.paper], [C.paper, C.lagoon]];
set('patterns', pids.map((id, i) => `<div><div class="pt">${B.pattern(id, { color: pcol[i][0], bg: pcol[i][1], w: 400, h: 240, raw: 1 })}</div><div class="cap"><span>${B.PATTERN_INFO[id][0]}</span><span></span></div><p class="small" style="margin:6px 0 0">${B.PATTERN_INFO[id][1]}</p></div>`).join(''));
set('ways', B.WAYS.map(([fg, bg], i) => { const n = ['Java on Yellow', 'Java on Cerulean', 'Black on Soli Grey', 'Linen on Soil', 'Yellow on Java', 'Yellow on Sceptre'][i];
  return `<div><div class="pt">${B.pattern(['weave', 'ideas', 'chevron', 'salt', 'tollgate', 'rant'][i], { color: fg, bg, w: 400, h: 240, raw: 1, keep: 1 })}</div><div class="cap"><span>${n}</span><span>${fg} / ${bg}</span></div></div>`; }).join(''));
if ($('gridfx')) $('gridfx').innerHTML = `<div class="gridlines" style="position:relative;width:100%;height:100%" id="gfx"></div>`;
grid($('gfx'), [20, 50, 80], [33, 66], [[20, 33], [80, 33], [50, 66]]);

/* ── IMAGERY ── */
set('img-photo', photoEl(11572516, 'warm-grade', '40% 30%') + `<span class="chip">SALT · 03</span>`);
set('img-collage', `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><clipPath id="cTorn"><path d="M30 40H330L322 60L334 84L326 110L336 140L328 170L338 200L330 230H30Z"/></clipPath><clipPath id="cCirc"><circle cx="292" cy="320" r="84"/></clipPath></defs>
  <rect width="400" height="500" fill="${C.haze}"/>
  <g transform="rotate(-3 200 140)"><rect x="24" y="34" width="316" height="202" fill="${C.paper}"/><image href="${PH(29922683)}" x="30" y="40" width="306" height="196" preserveAspectRatio="xMidYMid slice" clip-path="url(#cTorn)" style="filter:url(#duo-harm)"/></g>
  <g>${B.pattern('weekly', { color: C.ink, w: 200, h: 200 }).replace('<svg ', '<svg x="20" y="250" width="200" height="200" ')}</g>
  <circle cx="292" cy="320" r="92" fill="${C.lagoon}"/><image href="${PH(10476512)}" x="200" y="230" width="184" height="184" preserveAspectRatio="xMidYMid slice" clip-path="url(#cCirc)" style="filter:url(#duo-night)"/>
  <rect x="40" y="410" width="210" height="46" fill="${C.ink}"/><text x="54" y="442" font-family="Raleway" font-weight="800" font-size="26" fill="${C.paper}" letter-spacing="-.5">Pay the toll.</text>
  <path d="M352 0H400V48Z" fill="${C.harmattan}"/></svg>`);
set('img-data', `<div class="chartcard" style="border:0;height:100%;aspect-ratio:auto">${chartInner('Naira per dollar, year-end', [['2022', 45], ['2023', 62], ['2024', 100], ['2025', 96]], 'Placeholder values · Source line here')}</div>`);
function chartInner(t, rows, src) {
  const max = Math.max(...rows.map((r) => r[1]));
  return `<h5>${t}</h5><div class="bars">${rows.map(([k, v], i) => `<div class="row"><span>${k}</span><div class="track"><div class="fill ${i === rows.length - 2 ? 'hot' : ''}" style="width:${(v / max) * 100}%"></div></div><span>${v}</span></div>`).join('')}</div><footer><span>${src}</span>${B.mark({ slot: C.lagoon })}</footer>`;
}

/* ── IMAGERY: grader + shot list ── */
const defaultPhoto = () => {
  // a placeholder "photo": a backlit portrait silhouette against a dusty sky, as a canvas, so the filters act on real pixels
  const cv = document.createElement('canvas'); cv.width = 800; cv.height = 1000; const x = cv.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#d8d2c6'); g.addColorStop(.55, '#9a8f80'); g.addColorStop(1, '#2c2620'); x.fillStyle = g; x.fillRect(0, 0, 800, 1000);
  const sun = x.createRadialGradient(560, 300, 10, 560, 300, 360); sun.addColorStop(0, '#ffffff'); sun.addColorStop(.25, '#f1ede6'); sun.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = sun; x.fillRect(0, 0, 800, 1000);
  x.fillStyle = '#1b1714'; x.beginPath(); x.ellipse(380, 420, 120, 150, 0, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.moveTo(80, 1000); x.bezierCurveTo(100, 700, 250, 620, 380, 615); x.bezierCurveTo(510, 620, 660, 700, 700, 1000); x.fill();
  x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.ellipse(470, 400, 30, 120, -.2, 0, Math.PI * 2); x.fill();
  for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(255,255,255,${Math.random() * .06})`; x.fillRect(Math.random() * 800, Math.random() * 1000, 2, 2); }
  return cv.toDataURL('image/jpeg', .9);
};
const GRADES = [['duo-harm', 'Dusk duotone', 'Thumbnails, covers, Toll Gate', 'Who pays at the border?'], ['warm-grade', 'Warm grade', 'Salt portraits, essays, places', 'The quiet builders of Aba'], ['duo-night', 'Night grade', 'The Rant, Studio, night scenes', 'Nobody is coming.']];
function renderGrades(src) {
  set('grades', GRADES.map(([f, n, u, h]) => `<div><div class="gimg"><img src="${src}" alt="" style="filter:url(#${f})"><span class="chip">THE BROAD</span><h4>${h}</h4><span class="ear"></span></div><div class="cap"><span>${n}</span><span>${u}</span></div></div>`).join(''));
}
renderGrades(PH(36037285));
if ($('photo')) {
const photo = $('photo'), drop = photo.closest('.drop');
const useFile = (f) => { if (!f || !f.type.startsWith('image/')) return; const r = new FileReader(); r.onload = () => renderGrades(r.result); r.readAsDataURL(f); };
photo.addEventListener('change', () => useFile(photo.files[0]));
['dragenter', 'dragover'].forEach((e) => drop.addEventListener(e, (ev) => { ev.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach((e) => drop.addEventListener(e, (ev) => { ev.preventDefault(); drop.classList.remove('over'); }));
drop.addEventListener('drop', (ev) => useFile(ev.dataTransfer.files[0]));
}

const guide = (subj) => `<svg viewBox="0 0 400 500" aria-hidden="true">
  <path d="M133 0V500M266 0V500M0 166H400M0 333H400" stroke="#170e0a" stroke-opacity=".18" stroke-width="1"/>
  <rect x="20" y="20" width="130" height="26" fill="none" stroke="#A4BCD4" stroke-dasharray="4 4"/><text x="26" y="38" font-family="Raleway" font-weight="600" font-size="11" fill="#A4BCD4">TAG ZONE</text>
  <path d="M352 0H400V48Z" fill="#EF6A24" opacity=".7"/>
  ${subj}<rect x="20" y="420" width="250" height="56" fill="none" stroke="#170e0a" stroke-opacity=".4" stroke-dasharray="4 4"/><text x="26" y="440" font-family="Raleway" font-weight="600" font-size="11" fill="#170e0a" opacity=".6">HEADLINE ZONE</text></svg>`;
const S = '#2A0D07';
const SHOTS = [
  ['Portrait, eye level', 'Salt guests and Rant hosts. Window or harmattan light from one side. Look into the lens or just past it.', '85mm · f/2 · subject on right third', `<ellipse cx="270" cy="190" rx="58" ry="72" fill="${S}" opacity=".85"/><path d="M150 500C160 330 220 290 270 286C320 290 380 330 400 500Z" fill="${S}" opacity=".85"/>`],
  ['Street in motion', 'Lagos as it moves: danfos, okadas, crowds at a bus stop. Pan at a slow shutter so one thing stays sharp.', '35mm · 1/15s pan · horizon at lower third', `<path d="M0 333H400" stroke="${S}" stroke-width="3"/><rect x="90" y="250" width="200" height="80" rx="6" fill="${S}" opacity=".8"/>${[0,1,2,3].map((i) => `<path d="M${10 + i * 20} ${270 + i * 12}H${80 + i * 10}" stroke="${S}" stroke-width="3" opacity=".4"/>`).join('')}`],
  ['Hands at work', 'Builders, traders, makers. The work itself, close, with no faces needed. This frame works for Fictional Ideas and Salt.', '50mm macro · top light', `<path d="M120 300C150 250 210 250 230 290L300 280C320 276 324 300 306 304L240 320C220 350 160 360 120 330Z" fill="${S}" opacity=".85"/><rect x="170" y="200" width="90" height="60" fill="${S}" opacity=".35"/>`],
  ['Places of power', 'Toll Gate. Border posts, ministries, ports and queues, shot empty or at dawn. The building is the subject.', '24mm · symmetrical · low angle', `<path d="M90 333V170L200 110L310 170V333Z" fill="${S}" opacity=".8"/>${[0,1,2,3].map((i) => `<rect x="${118 + i * 45}" y="190" width="14" height="143" fill="#F2C6A4"/>`).join('')}`],
  ['Dust light', 'Harmattan haze over rooftops, bridges and water. No sun in frame: the light is the subject. Used as backgrounds and plates.', 'Any lens · expose for the haze', `<path d="M0 360L60 330L90 340L150 300L210 320L260 290L330 330L400 310V500H0Z" fill="${S}" opacity=".8"/>`],
  ['Market detail', 'Texture without the clichés: stacked fabric, a till, scales and price chalk. It gives collage its raw material.', '50mm · f/2.8 · tight crop', `${[0,1,2,3,4].map((i) => `<rect x="${70 + i * 52}" y="${180 + (i % 2) * 20}" width="44" height="150" fill="${S}" opacity="${.4 + i * .1}"/>`).join('')}`],
  ['Archive and print', 'Scans of old newspapers, maps and documents. These are the base layer for The Broad Weekly and collage.', 'Flatbed scan · 600dpi · keep the paper edge', `<rect x="70" y="130" width="230" height="290" fill="#fff" opacity=".7" transform="rotate(-4 185 275)"/>${[0,1,2,3,4,5,6].map((i) => `<rect x="90" y="${170 + i * 26}" width="${170 - (i % 3) * 30}" height="8" fill="${S}" opacity=".5" transform="rotate(-4 185 275)"/>`).join('')}`],
  ['Screens in the wild', 'Markets and data seen where people live with them: a POS terminal, an FX board, a phone in a hand.', '35mm · screen exposed correctly', `<rect x="150" y="150" width="120" height="210" rx="14" fill="${S}" opacity=".9"/><rect x="164" y="176" width="92" height="150" fill="#A4BCD4" opacity=".85"/>`]
];
set('shots', SHOTS.map(([n, d, spec, subj]) => `<div class="shot"><div class="frame">${guide(subj)}</div><div class="t"><b>${n}</b><span>${d}</span><div class="spec">${spec}</div></div></div>`).join(''));

const GAL = [
  [36743658, 'duo-harm', 'The broad view', 'Places', 'span2'], [10476512, 'warm-grade', 'Salt portrait', 'Portrait', ''], [37405043, 'duo-night', 'Lagoon crossing', 'Places', ''],
  [29922683, 'duo-harm', 'The toll bridge', 'Places of power', ''], [39097156, 'warm-grade', 'Market, Lagos', 'Market', ''], [36602313, 'duo-night', 'Night grade', 'Places', 'span2'],
  [39332490, 'warm-grade', 'Hands at work', 'Hands', ''], [5409303, 'duo-night', 'Danfo terminal, after dark', 'Street', ''], [36859767, 'warm-grade', 'Elder, in her own words', 'Portrait', 'span2']
];
set('gallery', GAL.map(([id, f, t, k, cls]) => `<figure class="gi ${cls}">${photoEl(id, f)}<figcaption><b>${t}</b><span>${k} · ${f === 'duo-harm' ? 'Dusk duotone' : f === 'duo-night' ? 'Night grade' : 'Warm grade'}</span></figcaption><span class="ear"></span></figure>`).join(''));
set('credits', Object.entries(CREDIT).map(([id, n]) => `${n}`).filter((v, i, a) => a.indexOf(v) === i).join(' · '));

/* ── VIDEO ── */
const TP = { tollgate: [29922683, 'duo-harm', 'center 40%'], ideas: [39332490, 'warm-grade', 'center'], salt: [11572516, 'warm-grade', '60% 30%'], rant: [10476512, 'duo-night', '30% 30%'] };
const T = [
  ['tollgate', 'TOLL GATE · 04', 'Who pays at the border?', 'surface', 0, C.paper],
  ['ideas', 'FICTIONAL IDEAS · 02', 'A calabash studio for export', 'surface warm', 1, C.paper],
  ['salt', 'SALT · 03', 'The quiet builders of Aba', 'surface warm', 2, C.paper],
  ['rant', 'THE RANT · 07', 'Nobody is coming. Build.', 'surface night', 3, C.paper]
];
set('thumbs', T.map(([id, tag, h, cls, v, fg]) => `<div><div class="thumb ${cls}" style="--fg:${fg}">
  <div class="strip">${B.pattern(id, { color: '#F4B48A', w: 40, h: 400 })}</div>
  ${photoEl(TP[id][0], TP[id][1], TP[id][2])}<div class="shade"></div>
  <div class="tg"><b>${tag}</b><i></i></div><h4>${h}</h4><div class="wm">${fg === C.ink ? B.mark({ slot: C.lagoon }) : B.mark({ front: C.paper, back: 'warm-dark', slot: C.lagoon })}</div><span class="ear"></span></div>
  <div class="cap"><span>${B.COLUMNS.find((c) => c.id === id).name}</span><span>1280×720</span></div></div>`).join(''));
set('titlecard', `<div class="strip">${B.pattern('salt', { color: '#F4B48A', w: 40, h: 400 })}</div>
  <div class="top"><span class="m">${B.mark({ front: C.paper, back: 'warm-dark', slot: C.lagoon })}</span><span>THE BROAD · SALT</span></div>
  <div class="bot"><b>SALT · EPISODE 03</b><h4>The quiet<br>builders</h4><div class="hzl"><i></i><span>ABA · 5.1066° N</span></div></div>`);
set('lower', photoEl(29292086, 'warm-grade', '50% 20%') + `<div class="shade"></div>` +
  `<div class="lt"><div class="n"><i></i><b>Name Surname</b></div><div class="r">FOUNDER, COMPANY NAME · ABA</div></div><div class="wm">${B.mark({ front: C.paper, back: 'warm-dark', slot: C.lagoon })}</div>`);
const playLower = () => { const l = $('lower'); l.classList.remove('play'); void l.offsetWidth; setTimeout(() => l.classList.add('play'), 60); };
if ($('replayLower')) $('replayLower').addEventListener('click', playLower);
if ($('lower')) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { playLower(); o.disconnect(); } }, { threshold: .5 }).observe($('lower'));
set('endcard', `<div class="ph">NEXT EPISODE</div><div class="ph">FROM THE ARCHIVE</div><div class="sub"><span style="display:flex;align-items:center;gap:1.4cqw"><span style="width:4cqw;display:block">${B.mark({ front: C.paper, back: 'warm-dark', slot: C.lagoon })}</span>New media for the first continent.</span><i>Subscribe</i></div>`);
{ const cols = B.COLUMNS.map((c, i) => `<div class="pc" style="background:${[C.harmattan, C.oxblood, C.haze, C.laterite, C.paper][i]}">${B.pattern(c.id, { color: [C.ink, C.haze, C.ink, C.paper, C.ink][i], w: 200, h: 200 })}<b>${c.name}</b></div>`).join('');
  set('banner', `<div class="bb"><div class="cols l">${cols}</div>
    <div class="safe"><span class="lbl">SAFE AREA · 1546×423</span><span class="mk">${B.mark({ front: C.paper, back: 'warm-dark', slot: C.lagoon })}</span>
      <div class="id"><h4>The Broad</h4><p>New media for the first continent.</p></div>
      <div class="sched"><span><b>Toll Gate</b> Bi-weekly</span><span><b>Salt</b> Monthly</span><span><b>The Rant</b> Bi-weekly</span><span><b>The Weekly</b> Mondays</span></div></div>
    <div class="cols r">${cols}</div></div><i class="hzl"></i><span class="tv">TV 2560×1440</span>`); }
set('avatars', [{ bg: C.oxblood }, { bg: C.harmattan, fg: C.ink, back: 'warm-dark' }, { bg: C.lagoon, fg: C.paper, back: 'warm-dark', slot: C.ink }].map((o, i) => `<div><div style="width:100%;aspect-ratio:1;border-radius:50%;overflow:hidden">${B.avatar(o)}</div><div class="cap"><span>${['The Broad', 'Harmattan', 'The Broad Studio'][i]}</span><span></span></div></div>`).join(''));

/* ── SOCIAL ── */
set('quote1', `${photoEl(36743658, 'duo-harm')}<div class="shade" style="background:linear-gradient(0deg,#2a0d07ee,#2a0d0700 70%)"></div><span class="chip" style="position:relative;align-self:flex-start;font-size:2.6cqw;padding:1cqw 1.6cqw">THE RANT</span>
  <blockquote style="color:${C.paper}">“A border is not a line on a map. It is a queue.”</blockquote>
  <div class="by" style="color:${C.haze}"><span>EXCEL OLIVA · EP. 07</span><span style="width:7cqw">${B.mark({ front: C.paper, back: 'warm-dark', slot: C.lagoon })}</span></div><span class="ear"></span>`);
set('quote2', `<div class="es-top">${B.pattern('tollgate', { color: C.ink, bg: C.harmattan, w: 400, h: 200, scale: 1.2 })}<div class="es-illo">${B.illo('passport', { sticker: true })}</div></div>
  <span class="chip" style="position:relative;align-self:flex-start;font-size:2.6cqw;padding:1cqw 1.6cqw">NEW ESSAY · TOLL GATE 04</span>
  <div style="position:relative;z-index:4"><blockquote style="color:${C.ink};font-size:9.4cqw">The price of a passport</blockquote>
  <p class="dek">What a Nigerian pays, in naira, days and dignity, to be allowed to leave.</p></div>
  <div class="by" style="color:${C.ink}"><span>BY NIMI ORUFA · 12 MIN READ</span><span style="width:7cqw">${B.mark({ back: 'warm-dark', slot: C.lagoon })}</span></div><span class="ear"></span>`);
set('chart', chartInner('Where Africa’s visa refusals land', [['Schengen', 30], ['UK', 22], ['US', 41], ['Canada', 55]], 'Placeholder values · THE BROAD / DATA'));
set('weekly', `<div class="mh">${B.lockup({ kind: 'masthead' })}</div>
  <div class="mono" style="display:flex;justify-content:space-between;border-bottom:3px double ${C.ink};padding:6px 0;margin-top:4px;gap:10px;flex-wrap:wrap"><span>VOL. 01 · NO. 001</span><span>MONDAY, 14 DECEMBER 2026</span><span>FREE</span></div>
  <div class="cols"><div class="lead"><div class="cart">${caricature()}</div><h4>The week the queue got longer</h4><p style="font-size:16px">Lead story set in Raleway 500. The front page always opens on one cut-paper scene: the week in a single picture, built from the illustration kit, with one harmattan detail.</p></div>
  <div class="side"><div><h5>Toll Gate: who sets the price of a visa?</h5><p>Short dek in two lines that sends the reader inside.</p></div><div><h5>Fictional Ideas: a cold chain for Kano</h5><p>Short dek in two lines that sends the reader inside.</p></div><div><h5>Salt: the quiet builders of Aba</h5><p>Short dek in two lines that sends the reader inside.</p></div></div></div>
  <p class="sample">Sample front page. The headlines are layout copy.</p>`);
function caricature() {
  /* cut-paper scene: the queue at the gate. Figures shrink into the distance; one harmattan detail (the sun). */
  const fills = [C.ink, C.laterite, C.oxblood, C.lead, C.ink, C.laterite, C.oxblood];
  const fig = (x, s, i) => `<g transform="translate(${x} 212) scale(${s})">
    <ellipse cx="6" cy="0" rx="26" ry="4" fill="${C.ink}" opacity=".12"/>
    <path d="M-20 0V-44Q-20 -66 0 -66Q20 -66 20 -44V0Z" fill="${fills[i % 7]}"/>
    <path d="M20 -44V0H8V-44Z" fill="#000" opacity=".18"/>
    <circle cx="2" cy="-80" r="12" fill="${fills[(i + 3) % 7]}"/>
    ${i % 3 === 1 ? `<rect x="14" y="-46" width="12" height="16" rx="1.5" fill="${C.lagoon}" transform="rotate(-12 20 -38)"/>` : ''}</g>`;
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="250" fill="${C.white}"/>
  ${B.pattern('weekly', { color: '#170e0a14', w: 400, h: 250 }).replace('<svg ', '<svg width="400" height="250" ')}
  <path d="M0 212H400V250H0Z" fill="${C.haze}"/><path d="M0 212H400" stroke="${C.ink}" stroke-width="2"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => fig(28 + i * 36 + i * i * 2.4, .62 + i * .085, i)).join('')}
  ${at(B.illo('tollgate'), 262, 82, 150, 150)}
  <text x="16" y="238" font-family="Raleway" font-weight="600" font-size="9" fill="${C.ink}">QUEUE TIME: 6 HRS · FEE: ₦ 35,000</text></svg>`;
}

/* ── MERCH: real garments from Pexels, brand composited on top.
   Each piece is one SVG in the photo's own pixel space, so print areas stay locked to the cloth.
   The print is displaced by the photo itself (feImage → feDisplacementMap), so it bends with the weave and folds.
   Light cloth: multiply. Dark cloth: the photo's own shading, lifted, is multiplied back over the print. ── */
const seal = (x, y, s, fg, bg, back = 'warm-dark') => `<g transform="translate(${x} ${y}) scale(${s})"><defs><path id="sr${x}${y}" d="M100 100m-70 0a70 70 0 1 1 140 0a70 70 0 1 1-140 0"/></defs><circle cx="100" cy="100" r="96" fill="${bg}" stroke="${fg}" stroke-width="3"/><text font-family="Raleway" font-weight="800" font-size="15" letter-spacing="2" fill="${fg}"><textPath href="#sr${x}${y}" textLength="436" lengthAdjust="spacing">A BROAD VIEW · FROM LAGOS · TO THE WORLD ·</textPath></text>${B.pm(fg, 71.8, 70, .6, { back, slot: C.lagoon })}</g>`;
const MCREDIT = { 7479825: 'Angela Roma', 9558766: 'MART PRODUCTION', 6786614: 'Artem Podrez', 6787035: 'Artem Podrez', 6786665: 'Artem Podrez', 12025472: 'Mr. Mockup', 9558605: 'MART PRODUCTION', 7319158: 'Angela Roma' };
let mk = 0;
function mock(src, W, H, crop, art, { blend = 'multiply', dark = false, disp = 7 } = {}) {
  const k = 'mk' + (mk++);
  const lift = '<feFuncR type="linear" slope="5" intercept=".62"/><feFuncG type="linear" slope="5" intercept=".62"/><feFuncB type="linear" slope="5" intercept=".62"/>';
  return `<svg viewBox="${crop.join(' ')}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
    <filter id="${k}d" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}" color-interpolation-filters="sRGB"><feImage href="${src}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="none" result="map"/><feGaussianBlur in="map" stdDeviation="1.5" result="m2"/><feDisplacementMap in="SourceGraphic" in2="m2" scale="${disp}" xChannelSelector="R" yChannelSelector="G"/></filter>
    ${dark ? `<filter id="${k}l" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".33 .34 .33 0 0 .33 .34 .33 0 0 .33 .34 .33 0 0 0 0 0 1 0"/><feComponentTransfer>${lift}</feComponentTransfer></filter><mask id="${k}m" style="mask-type:alpha"><g filter="url(#${k}d)">${art}</g></mask>` : ''}</defs>
    <image href="${src}" width="${W}" height="${H}"/>
    <g filter="url(#${k}d)" style="mix-blend-mode:${blend}" opacity="${dark ? .96 : 1}">${art}</g>
    ${dark ? `<image href="${src}" width="${W}" height="${H}" filter="url(#${k}l)" mask="url(#${k}m)" style="mix-blend-mode:multiply"/>` : ''}</svg>`;
}
const chevron = (x, y, w, h, color, bg = 'none') => at(B.pattern('chevron', { color, bg, w, h }), x, y, w, h);
/* Print artwork. Every garment gets one bold poster-scale graphic, built like the ink tote:
   a single framed scene or a big patterned symbol, never a small chest logo on its own. */
let pk = 0;
/* the sunset panel: dog-eared sheet, sun, lagoon horizon and its broken reflection, the mark, chevron foot. 508×390 */
const sunPanel = ({ bg = C.harmattan, sun = '#F9CDA3', fg = C.ink, foot = C.oxblood, footBg = C.haze } = {}) => `<svg viewBox="0 0 508 390">
  <path d="M0 0H468L508 40V390H0Z" fill="${bg}"/><path d="M468 0L508 40H468Z" fill="${C.haze}"/>
  <circle cx="360" cy="150" r="82" fill="${sun}"/><rect x="0" y="232" width="508" height="126" fill="${fg}" opacity=".9"/>
  <rect x="0" y="228" width="508" height="10" fill="${C.lagoon}"/>
  ${[150, 104, 64, 30].map((w, i) => `<rect x="${360 - w / 2}" y="${256 + i * 22}" width="${w}" height="7" fill="${C.lagoon}" opacity="${1 - i * .18}"/>`).join('')}
  ${B.pm(fg, 44, 40, 1.7, { back: fg === C.ink ? 'warm' : 'warm-dark', slot: C.lagoon })}
  ${at(B.pattern('chevron', { color: foot, bg: footBg, w: 508, h: 32 }), 0, 358, 508, 32)}</svg>`;
/* the symbol cut from a sheet of pattern */
const patB = (pat = 'weave', color = C.oxblood, bg = C.harmattan, scale = .32) => {
  const k = 'pb' + (pk++);
  return `<svg viewBox="11 11 72 78"><defs><clipPath id="${k}"><path d="${B.OUTLINE} ${B.SLOT_TOP} ${B.SLOT_LOW}" clip-rule="evenodd"/></clipPath></defs>
  <g clip-path="url(#${k})"><rect x="0" y="0" width="100" height="100" fill="${bg}"/>${at(B.pattern(pat, { color, w: 100, h: 100, scale }), 0, 0, 100, 100)}</g>
  <path d="${B.SLOT_LOW}" fill="${C.lagoon}"/></svg>`;
};
const PT = (x, y, s, txt, fill, { w = 800, a = 'middle', ls = -.035, f = 'Raleway' } = {}) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="${w}" font-size="${s}" letter-spacing="${ls * s}" fill="${fill}" text-anchor="${a}">${txt}</text>`;
const PMT = (x, y, s, txt, fill, a = 'middle') => `<text x="${x}" y="${y}" font-family="Raleway" font-weight="600" font-size="${s}" letter-spacing="${s * .25}" fill="${fill}" text-anchor="${a}">${txt}</text>`;

/* Photographed merch: free PSD mockup templates, our prints composited into each template's own
   layer stack (shadows, highlights, folds) at full resolution, then exported as JPEG. See merch/README. */
const MIMG = (f, alt) => `<img src="merch/${f}.jpg" alt="${alt}" loading="lazy" decoding="async">`;
const M = [
  ['Hoodies, front and back', 'Java fleece · wordmark in its loop on the chest, the line on the back', 'img', 'wide', null, MIMG('psd-hoodie-pair', 'Java hoodie, the wordmark in its loop on the chest and the B with new media for the first continent on the back')],
  ['Tee, white', 'Statement front, one word looped', 'img', '', null, MIMG('psd-tee', 'White oversized tee printed New media for the first continent.')],
  ['Tote, ink', 'Dyed canvas, a Dusk card with the folded corner', 'img', '', null, MIMG('psd-tote-ink', 'Black canvas tote with a Dusk card, the B in its loop and the length and breadth of a continent.')],
  ['Tote, natural', 'The five columns, set like a masthead', 'img', '', null, MIMG('psd-tote-cols', 'Natural canvas tote printed with The Broad masthead and the five columns')],
  ['Hoodie, back', 'Screen print, two colours', 'img', '', null, MIMG('psd-hoodie-back', 'Back of the Java hoodie, the B in its loop and the line')],
  ['Notebook', 'Cerulean cloth, blind deboss', '', '', null, `<svg viewBox="0 0 340 360"><g transform="rotate(-6 170 180)"><rect x="80" y="50" width="190" height="260" rx="6" fill="${C.lagoon}"/><rect x="238" y="50" width="10" height="260" fill="${C.harmattan}"/>${B.pm('#8AA4BF', 118, 120, .9, { mono: true, cut: '#4a5fff' })}<text x="100" y="290" font-family="Raleway" font-weight="600" font-size="9" fill="#c9d0ff">FIELD NOTES · THE BROAD</text></g></svg>`],
  ['Pin and woven label', 'Hard enamel, gold edge · neck label', '', '', null, `<svg viewBox="0 0 340 360">
     <g transform="translate(96 40) scale(1.6)"><path d="${B.OUTLINE}" transform="translate(2.2 3.4)" fill="#170E0A" fill-opacity=".16" stroke="#170E0A" stroke-opacity=".16" stroke-width="7" stroke-linejoin="round"/><path d="${B.OUTLINE}" fill="#C9A26A" stroke="#C9A26A" stroke-width="7" stroke-linejoin="round"/><path d="${B.OUTLINE}" fill="none" stroke="#E8CB94" stroke-width="1.2" stroke-linejoin="round" transform="translate(-.6 -.6)"/>${B.glyph({ front: C.harmattan, back: 'warm-dark', slot: C.lagoon })}</g>
     <g transform="rotate(-4 170 300)"><path d="M64 270H276L268 300L276 330H64L72 300Z" transform="translate(3 4)" fill="#170E0A" fill-opacity=".16"/><path d="M64 270H276L268 300L276 330H64L72 300Z" fill="${C.ink}"/><path d="M80 278H260M80 322H260" stroke="${C.haze}" stroke-width="1.2" stroke-dasharray="3 3"/>
     ${B.pm(C.paper, 88 - 14 * .32, 285 - 14 * .32, .32, { back: 'warm-dark', slot: C.lagoon })}<text x="118" y="302" font-family="Raleway" font-weight="800" font-size="16" fill="${C.paper}">THE BROAD</text><text x="119" y="314" font-family="Raleway" font-weight="600" font-size="7" letter-spacing="1.5" fill="${C.haze}">MADE IN LAGOS</text></g></svg>`]
];
set('merchgrid', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient></defs></svg>` +
  M.map(([n, d, src, cls, dims, art, o]) => `<div class="${cls === 'wide' ? 'span2' : ''}"><div class="stage${src ? ' ph' : ''} ${cls}">${src && src !== 'img' ? mock(src, dims[0], dims[1], dims[2], art, o) : art}<span class="ear"></span></div><div class="cap"><span>${n}</span><span>${d}</span></div></div>`).join(''));
set('merchcredits', 'Mockup templates: hoodie and tee by Yasir Jawaid for Graphic Design Junction (graphicdesignjunction.com); totes and bus shelter by Mockups Design (mockups-design.com). Free for commercial use. Prints composited from the brand files.');

/* ── ILLUSTRATION ── */
/* v2: the client's pictograms lead; the object set is redrawn as one-colour stamps in the same hand */
const HIS = [['toll', 'Toll Gate', 'A figure carries a load through a gate.'], ['ideas', 'Fictional Ideas', 'A figure thinks under a spiral.'], ['salt', 'Salt', 'A kneeling figure offers a bowl of salt.'], ['rant', 'The Rant', 'A voice going out.'], ['weekly', 'The Broad Weekly', 'A figure holds the paper open.']];
set('illos', HIS.map(([k, n, d], i) => `<figure><div class="art" style="background:${i % 2 ? '#462E24' : '#F3E5C2'}"><img src="../icons/${k}-${i % 2 ? 'linen' : 'java'}.svg" alt="${n}: ${d}" style="width:58%;height:auto;margin:auto;display:block"></div><figcaption>${n}<span>${d} Column pictogram, by the client.</span></figcaption></figure>`).join('')
  + Object.entries(B.ILLOS).filter(([k]) => !['horizon', 'salt', 'tollgate', 'paper', 'bridge'].includes(k)).map(([k, [n, d]]) => `<figure><div class="art"><div style="filter:url(#stamp-java)">${B.illo(k)}</div></div><figcaption>${n}<span>${d}</span></figcaption></figure>`).join(''));
set('convert', `<figure style="margin:0"><div class="art" style="aspect-ratio:1;background:var(--white);border:1px solid #170e0a14;display:grid;place-items:center">${B.illo('plane')}</div><div class="cap"><span>Artwork</span><span>illo('plane')</span></div></figure>
  <span class="arrow" aria-hidden="true">→</span>
  <figure style="margin:0"><div style="aspect-ratio:1;background:var(--haze);display:grid;place-items:center;padding:8%">${B.illo('plane', { sticker: true })}</div><div class="cap"><span>Sticker</span><span>{ sticker: true }</span></div></figure>
  <span class="arrow" aria-hidden="true">→</span>
  <figure style="margin:0"><div class="web"><div>${B.illo('plane')}</div><div><b style="font:800 20px/1.1 var(--display)">Have an idea worth building?</b><p class="small" style="margin:6px 0 0">Fictional Ideas, on the website: the same art as a spot illustration beside a call to action.</p></div></div><div class="cap"><span>Website spot</span><span>72px to 320px</span></div></figure>`);
if ($('foldband')) $('foldband').innerHTML = B.pattern('chevron', { color: C.oxblood, w: 400, h: 300 });

/* ── STICKERS ── */
set('sheet', Object.keys(B.STICKERS).map((k, i) => `<div style="transform:rotate(${[-6, 4, -2, 5, -4, 3, -5, 2, -3, 6][i]}deg)">${B.sticker(k)}</div>`).join('') + ['horizon', 'danfo', 'salt', 'mic', 'passport'].map((k, i) => `<div style="transform:rotate(${[5, -4, 3, -6, 4][i]}deg)">${B.illo(k, { sticker: true })}</div>`).join(''));

/* ── MOTION demos ── */
set('demo-sting', foldMark({ front: C.ink, back: 'warm' }));
set('demo-roll', `<div class="roller" style="position:relative;z-index:4;text-align:center;font-size:clamp(20px,2.6vw,30px);color:${C.ink}"><ul id="roll2"><li>(read)</li><li>(watch)</li><li>(think)</li><li>(build)</li></ul></div>`);
roller($('roll2'));
if ($('demo-grid')) $('demo-grid').innerHTML = `<div class="gridlines" id="g2" style="position:absolute;inset:0"></div>`;
grid($('g2'), [15, 40, 60, 85], [30, 70], [[15, 30], [60, 30], [40, 70], [85, 70]]);
document.querySelectorAll('[data-replay]').forEach((b) => b.addEventListener('click', () => replay($(b.dataset.replay))));
if ($('sting')) $('sting').addEventListener('click', () => replay($('sting')));
document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($(b.dataset.copy).textContent); b.textContent = 'Copied'; } catch { b.textContent = 'Select and copy'; }
  setTimeout(() => (b.textContent = 'Copy'), 1600);
}));
/* ── IN THE FEED: platform mockups. Interface drawn generically (no platform marks);
   handles, counts and names are placeholders. ── */
const SANS = `-apple-system,'Helvetica Neue',Arial,sans-serif`;
const MONO = `Raleway,sans-serif`;
const RAL = `Raleway,sans-serif`;
const ph = (id, x, y, w, h, f, pos = 'xMidYMid slice') => `<image href="${PH(id)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${pos}" filter="url(#${f})"/>`;
const avatar = (bg, fg = C.yellow, s = .62) => bg === undefined
  ? `<svg viewBox="0 0 100 100" aria-hidden="true"><image href="../tex/concrete-grey.jpg" width="100" height="100" preserveAspectRatio="xMidYMid slice"/><rect width="100" height="100" fill="#000" opacity=".06"/><g transform="translate(4 4) scale(.511)">${B.loopMark({ front: '#111111', back: 'warm', slot: C.linen }, '#111111', 3.4)}</g></svg>`
  : `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${bg}"/><g transform="translate(4 4) scale(.511)">${B.loopMark({ front: fg, back: fg === C.ink ? 'warm' : 'warm-dark', slot: C.lagoon }, fg, 3.4)}</g></svg>`;
const chip = (x, y, txt, { size = 22, fg = C.ink, bg = C.harmattan } = {}) => {
  const w = txt.length * size * .62 + size * 1.2;
  return `<rect x="${x}" y="${y}" width="${w}" height="${size * 1.8}" fill="${bg}"/><text x="${x + size * .6}" y="${y + size * 1.24}" font-family="${MONO}" font-size="${size}" letter-spacing="${size * .06}" fill="${fg}">${txt}</text>`;
};
let earN = 0;
/* his folded corner: the hot gradient, or metal on Cerulean */
const ear = (W, e, c = C.harmattan) => { const id = 'ear' + (earN++);
  const st = c === C.lagoon ? ['#76716B', '#B9B4AE', '#F2EFEA'] : ['#8A2E1A', '#C2380F', '#F4B48A'];
  return `<defs><linearGradient id="${id}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${st[0]}"/><stop offset=".45" stop-color="${st[1]}"/><stop offset="1" stop-color="${st[2]}"/></linearGradient></defs><path d="M${W - e} 0H${W}V${e}Z" fill="url(#${id})" stroke="url(#${id})" stroke-width="6" stroke-linejoin="round"/>`; };
function lum2(h) { if (!/^#[0-9a-f]{6}/i.test(h)) return 0; const n = parseInt(h.slice(1, 7), 16); return .3 * (n >> 16) + .59 * ((n >> 8) & 255) + .11 * (n & 255); }

/* X header, 1500×500. The avatar covers the lower left, so the story sits centre-right:
   a sun going down on the lagoon, with the reflection broken into slots. */
const V2 = window.BV2, K2 = V2.K;
/* Foil: the header live on X today. Dark foil, the glass wordmark with the line beside it, the five topics under it. */
const foilBanner = (k = 0, W = 1500, H = 500) => `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <image href="../tex/foil-java.jpg" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/><rect width="${W}" height="${H}" fill="#1D120E" opacity=".25"/>
  ${V2.wordmark(W / 2 - 400, H / 2 - 175, 400, { fill: K2.yellow, glass: true, lw: 2.2 })}
  <line x1="${W / 2 + 30}" y1="${H / 2 - 60}" x2="${W / 2 + 30}" y2="${H / 2 + 8}" stroke="${K2.linen}" stroke-width="2" opacity=".7"/>
  <text x="${W / 2 + 56}" y="${H / 2 - 30}" font-family="${RAL}" font-weight="500" font-size="34" fill="${K2.linen}">new media for</text>
  <text x="${W / 2 + 56}" y="${H / 2 + 10}" font-family="${RAL}" font-weight="500" font-size="34" fill="${K2.linen}">the first continent</text>
  <text x="${W / 2}" y="${H / 2 + 110}" text-anchor="middle" font-family="${RAL}" font-weight="600" font-size="19" letter-spacing="2.5" fill="${K2.linen}" opacity=".9">culture   ·   society   ·   geopolitics   ·   ideas   ·   markets</text>
</svg>`;

/* X header: Ember field, soft light, one word looped. The B in its loop sits right. */
function xHeader() {
  return `<svg viewBox="0 0 1500 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${V2.field('ember', 0, 0, 1500, 500)}${V2.grain(1500, 500, .5, 1)}
    <text font-family="${RAL}" font-weight="800" font-size="100" letter-spacing="-4" fill="${C.paper}"><tspan x="500" y="200">Read the </tspan><tspan data-loop="${K2.yellow},5">whole</tspan></text>
    <text font-family="${RAL}" font-weight="800" font-size="100" letter-spacing="-4" fill="${C.paper}"><tspan x="500" y="306">continent.</tspan></text>
    <text x="504" y="390" font-family="${RAL}" font-weight="600" font-size="17" letter-spacing="4" fill="${K2.linen}">TOLL GATE · SALT · FICTIONAL IDEAS · THE WEEKLY · THE RANT</text>
    ${V2.loopB(1210, 120, 240, { fill: K2.yellow, slot: K2.cer, fold: 'linen', loop: K2.yellow, lw: 2.6 })}
  </svg>`;
}

/* LinkedIn page banner, 1584×396: The Broad Studio on its blueprint ground. */
function liBanner() {
  return `<svg viewBox="0 0 1584 396" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1584" height="396" fill="${C.lagoon}"/>
    ${at(B.pattern('ideas', { color: '#BFD0E0', w: 1584, h: 396, scale: 1.3 }), 0, 0, 1584, 396)}
    ${B.pm('#8AA4BF', 1190, -40, 5.2, { mono: true, cut: '#8AA4BF' })}
    <rect x="1190" y="0" width="394" height="396" fill="url(#lifade)"/>
    <defs><linearGradient id="lifade" x1="0" x2="1"><stop offset="0" stop-color="${C.lagoon}" stop-opacity="0"/><stop offset="1" stop-color="${C.lagoon}" stop-opacity=".2"/></linearGradient></defs>
    <text x="560" y="150" font-family="${MONO}" font-size="18" letter-spacing="5" fill="#DCE4EC">THE BROAD STUDIO · LAGOS</text>
    <text x="556" y="232" font-family="${RAL}" font-weight="800" font-size="76" letter-spacing="-2.5" fill="${C.paper}">Stories that need room.</text>
    ${['FILM', 'DESIGN', 'RESEARCH', 'DATA'].map((t, i) => `<rect x="${560 + i * 150}" y="270" width="136" height="38" fill="none" stroke="${C.paper}" stroke-width="1.5"/><text x="${628 + i * 150}" y="295" text-anchor="middle" font-family="${MONO}" font-size="15" letter-spacing="3" fill="${C.paper}">${t}</text>`).join('')}
    <rect x="0" y="380" width="1584" height="16" fill="${C.harmattan}"/>
  </svg>`;
}

const icon = {
  reply: '<path d="M4 11a7 7 0 0 1 7-7h2a7 7 0 0 1 0 14h-1l-5 3v-4.2A7 7 0 0 1 4 11z"/>',
  repost: '<path d="M7 6h10v7M14 10l3 3 3-3M17 18H7v-7M10 14l-3-3-3 3"/>',
  like: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  views: '<path d="M5 20V12M10 20V6M15 20v-9M20 20V9"/>',
  share: '<path d="M12 4v11M7 9l5-5 5 5M5 14v6h14v-6"/>',
  save: '<path d="M6 4h12v16l-6-4-6 4z"/>',
  send: '<path d="M21 3 3 10l7 3 3 7z"/>'
};
const ic = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${icon[k]}</svg>`;

/* the 16:9 card attached to the X post */
const xMedia = `<svg viewBox="0 0 1200 675" aria-hidden="true">
  ${ph(39332490, 0, 0, 1200, 675, 'duo-harm')}
  <rect width="1200" height="675" fill="url(#xm-sh)"/><defs><linearGradient id="xm-sh" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#2A0D07" stop-opacity="0"/><stop offset="1" stop-color="#2A0D07" stop-opacity=".92"/></linearGradient></defs>
  ${at(B.pattern('tollgate', { color: C.ink, bg: C.harmattan, w: 120, h: 675 }), 1080, 0, 120, 675)}
  ${chip(60, 400, 'TOLL GATE · 04', { size: 24 })}
  <text x="60" y="540" font-family="${RAL}" font-weight="800" font-size="88" letter-spacing="-3" fill="${C.paper}">The price of</text>
  <text x="60" y="624" font-family="${RAL}" font-weight="800" font-size="88" letter-spacing="-3" fill="${C.paper}">a passport</text>
  ${B.pm(C.paper, 960, 560, .7, { back: 'warm-dark', slot: C.lagoon })}
</svg>`;

set('xprofile', `<div class="xp-h">${foilBanner('p')}</div>
  <div class="xp-b"><div class="xp-av">${avatar()}</div><span class="xp-f">Follow</span>
    <b class="xp-n">The Broad</b><span class="xp-u">@thebroadlive</span>
    <p>Independent new media for the first continent &amp; its inhabitants.</p>
    <span class="xp-m">Lagos, Nigeria · thebroad.live · Joined 2026</span>
    <span class="xp-m"><b>412</b> Following&nbsp;&nbsp;<b>48.2K</b> Followers</span>
    <nav><span class="on">Posts</span><span>Replies</span><span>Media</span><span>Likes</span></nav></div>
  <div class="xp-post"><div class="xp-av s">${avatar()}</div><div>
    <div class="xp-l"><b>The Broad</b> <span>@thebroadlive · 2h</span></div>
    <p>New Toll Gate. We costed one Schengen visa application from Lagos, line by line: fees, agents, bank statements, flights to the interview and the days off work.</p>
    <div class="xp-media">${xMedia}</div>
    <div class="xp-act"><span>${ic('reply')}184</span><span>${ic('repost')}1.2K</span><span>${ic('like')}6.8K</span><span>${ic('views')}412K</span><span>${ic('share')}</span></div>
  </div></div>`);

/* LinkedIn: company page and a document post */
const liDoc = `<svg viewBox="0 0 1080 1080" aria-hidden="true">
  <rect width="1080" height="1080" fill="${C.paper}"/>
  ${at(B.pattern('salt', { color: '#F4B48A', w: 1080, h: 520, scale: 1.6 }), 0, 0, 1080, 520)}
  ${ph(37405043, 140, 110, 800, 520, 'duo-night')}
  <text x="80" y="740" font-family="${MONO}" font-size="24" letter-spacing="5" fill="${C.laterite}">CASE STUDY · SALT, SEASON ONE</text>
  <text x="76" y="840" font-family="${RAL}" font-weight="800" font-size="84" letter-spacing="-3" fill="${C.ink}">Eight builders,</text>
  <text x="76" y="930" font-family="${RAL}" font-weight="800" font-size="84" letter-spacing="-3" fill="${C.ink}">one city, 2.1M views.</text>
  <text x="80" y="1020" font-family="${MONO}" font-size="20" letter-spacing="3" fill="${C.lead}">1 / 9 · THE BROAD STUDIO</text>
  ${B.pm(C.ink, 930, 960, .8, { slot: C.lagoon })}${ear(1080, 70)}
</svg>`;
set('liprofile', `<div class="li-h">${liBanner()}</div>
  <div class="li-b"><div class="li-lg">${avatar(C.lagoon, C.paper, .6)}</div>
    <b>The Broad Studio</b><p>Video, design and research for stories that need room.</p>
    <span>Media production · Lagos, Nigeria · 11–50 employees</span>
    <div class="li-btns"><span class="pri">+ Follow</span><span>Visit website</span></div>
    <nav><span class="on">Home</span><span>About</span><span>Posts</span><span>Jobs</span><span>People</span></nav></div>
  <div class="li-post"><div class="li-ph"><div class="li-lg s">${avatar(C.lagoon, C.paper, .6)}</div><div><b>The Broad Studio</b><span>18,204 followers · 1d</span></div></div>
    <p>Salt started as eight conversations with people building quietly in Aba, Kano and Lagos. Here is how we shot it, cut it and grew it to 2.1M views.</p>
    <div class="li-doc">${liDoc}</div>
    <div class="xp-act li"><span>${ic('like')}Like</span><span>${ic('reply')}Comment</span><span>${ic('repost')}Repost</span><span>${ic('send')}Send</span></div></div>`);

/* Instagram: carousel cover on a phone in hand. Screen designed on a 390×840 grid, scaled into the photo. */
const igCover = `<svg viewBox="0 0 1080 1350" aria-hidden="true">
  <rect width="1080" height="1350" fill="${C.harmattan}"/>
  ${at(B.pattern('tollgate', { color: C.ink, bg: C.harmattan, w: 1080, h: 760, scale: 1.5 }), 0, 0, 1080, 760)}
  <g transform="rotate(-7 540 400)">${at(B.illo('passport', { sticker: true }), 290, 110, 520, 520)}</g>
  <rect y="760" width="1080" height="590" fill="${C.ink}"/>
  ${chip(80, 820, 'TOLL GATE · 04', { size: 26 })}
  <text x="74" y="1010" font-family="${RAL}" font-weight="800" font-size="112" letter-spacing="-4" fill="${C.paper}">The price of</text>
  <text x="74" y="1120" font-family="${RAL}" font-weight="800" font-size="112" letter-spacing="-4" fill="${C.paper}">a passport</text>
  <text x="80" y="1260" font-family="${MONO}" font-size="24" letter-spacing="4" fill="${C.haze}">SWIPE → 1 / 6</text>
  ${B.pm(C.paper, 900, 1190, .9, { back: 'warm-dark', slot: C.lagoon })}${ear(1080, 80)}
</svg>`;
const igScreen = () => {
  const t = (x, y, s, w, txt, f = SANS, c = '#111', a = 'start') => `<text x="${x}" y="${y}" font-family="${f}" font-size="${s}" font-weight="${w}" fill="${c}" text-anchor="${a}">${txt}</text>`;
  const ico = (k, x, y, s = 24) => `<g transform="translate(${x} ${y}) scale(${s / 24})" fill="none" stroke="#111" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icon[k]}</g>`;
  return `<rect width="390" height="840" fill="#fff"/>
    ${t(36, 33, 15, 600, '9:41')}<rect x="318" y="22" width="24" height="12" rx="3" fill="none" stroke="#111" stroke-width="1.2"/><rect x="320" y="24" width="17" height="8" rx="1.5" fill="#111"/>
    <path d="M18 64l-7 7 7 7" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    ${t(195, 76, 16, 700, 'Posts', SANS, '#111', 'middle')}
    <circle cx="30" cy="118" r="17" fill="none" stroke="${C.harmattan}" stroke-width="2"/><g transform="translate(16 104)"><svg width="28" height="28" viewBox="0 0 100 100"><clipPath id="igav"><circle cx="50" cy="50" r="50"/></clipPath><g clip-path="url(#igav)">${avatar().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></svg></g>
    ${t(56, 114, 13.5, 700, 'thebroad')}${t(56, 131, 11.5, 400, 'Lagos, Nigeria')}
    <circle cx="352" cy="118" r="1.8" fill="#111"/><circle cx="360" cy="118" r="1.8" fill="#111"/><circle cx="368" cy="118" r="1.8" fill="#111"/>
    ${at(igCover, 0, 147, 390, 487.5)}
    ${ico('like', 12, 646)}${ico('reply', 50, 646)}${ico('send', 88, 646)}${ico('save', 354, 646)}
    <circle cx="183" cy="658" r="3" fill="${C.lagoon}"/>${[191, 199, 207, 215, 223].map((x) => `<circle cx="${x}" cy="658" r="2.4" fill="#c8c8c8"/>`).join('')}
    ${t(14, 698, 13, 600, '4,812 likes')}
    <text x="14" y="720" font-family="${SANS}" font-size="13" fill="#111"><tspan font-weight="700">thebroad</tspan> Toll Gate 04. What a Nigerian pays,</text>
    ${t(14, 738, 13, 400, 'in naira, days and dignity, to be allowed to leave.')}
    ${t(14, 756, 13, 400, 'Six slides, every cost sourced. Swipe →')}
    ${t(14, 780, 13, 400, 'View all 312 comments', SANS, '#8e8e8e')}
    <rect y="792" width="390" height="48" fill="#fff"/><path d="M0 792.5H390" stroke="#e6e6e6"/>
    <path d="M26 818l9-8 9 8v9h-18z" fill="none" stroke="#111" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="117" cy="815" r="7" fill="none" stroke="#111" stroke-width="1.8"/><path d="M122 820l5 5" stroke="#111" stroke-width="1.8" stroke-linecap="round"/>
    <rect x="186" y="806" width="18" height="18" rx="5" fill="none" stroke="#111" stroke-width="1.8"/><path d="M195 811v8M191 815h8" stroke="#111" stroke-width="1.8"/>
    <rect x="266" y="806" width="18" height="18" rx="5" fill="none" stroke="#111" stroke-width="1.8"/><path d="M273 811l5 4-5 4z" fill="#111"/>
    <circle cx="364" cy="815" r="10" fill="${C.harmattan}"/>
    <rect x="128" y="828" width="134" height="5" rx="2.5" fill="#111"/>`;
};
set('igphone', `<svg viewBox="190 170 860 1430" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><clipPath id="igscr"><rect x="333" y="296" width="560" height="1212" rx="54"/></clipPath></defs>
  <image href="mock/pexels-6278755.jpg" width="1200" height="2134"/>
  <g clip-path="url(#igscr)"><g transform="translate(333 296) scale(1.4359)">${igScreen()}</g></g>
  <path d="M463 292h302v14c0 18-14 32-32 32H495c-18 0-32-14-32-32z" fill="#0d0d0d"/>
  <rect x="333" y="296" width="560" height="1212" rx="54" fill="url(#glare)"/>
  <defs><linearGradient id="glare" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
</svg>`);

/* Instagram profile grid: photo, pattern, photo, pattern. The feed alternates so the patterns carry the brand
   between photographs. Highlights are the five columns, each on its own pattern. */
const sq = (inner) => `<svg viewBox="0 0 300 300" aria-hidden="true">${inner}</svg>`;
const g9 = [
  sq(`${ph(37405043, 0, 0, 300, 300, 'duo-night')}${chip(18, 244, 'SALT · 03', { size: 13 })}`),
  sq(`${at(B.pattern('tollgate', { color: C.ink, bg: C.harmattan, w: 300, h: 300 }), 0, 0, 300, 300)}<rect x="0" y="196" width="300" height="104" fill="${C.ink}"/><text x="18" y="234" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${C.harmattan}">TOLL GATE</text><text x="16" y="282" font-family="${RAL}" font-weight="800" font-size="44" letter-spacing="-1.5" fill="${C.paper}">Passports</text>`),
  sq(`<rect width="300" height="300" fill="${C.ink}"/><text font-family="${RAL}" font-weight="800" font-size="31" letter-spacing="-1" fill="${C.paper}"><tspan x="22" y="74">“Nobody is</tspan><tspan x="22" y="110">coming. Build</tspan><tspan x="22" y="146">anyway.”</tspan></text><text x="22" y="262" font-family="${MONO}" font-size="12" letter-spacing="2" fill="${C.haze}">SALT · EPISODE 03</text>${B.pm(C.harmattan, 236, 232, .44, { mono: true })}`),
  sq(`<rect width="300" height="300" fill="${C.paper}"/>${at(B.pattern('salt', { color: C.haze, w: 300, h: 300, scale: 1.2 }), 0, 0, 300, 300)}${B.pm(C.ink, 150 - 47 * 1.4, 150 - 50 * 1.4, 1.4, { slot: C.lagoon })}`),
  sq(`${ph(36743658, 0, 0, 300, 300, 'duo-harm')}${chip(18, 244, 'THE RANT', { size: 13, bg: C.paper })}`),
  sq(`<rect width="300" height="300" fill="${C.lagoon}"/>${at(B.pattern('ideas', { color: '#BFD0E0', w: 300, h: 300 }), 0, 0, 300, 300)}<text x="20" y="44" font-family="${MONO}" font-size="12" letter-spacing="2" fill="#DCE4EC">FICTIONAL IDEAS</text><text font-family="${RAL}" font-weight="800" font-size="40" letter-spacing="-1.5" fill="${C.paper}"><tspan x="18" y="230">Lagos,</tspan><tspan x="18" y="272">2050</tspan></text>`),
  sq(`<rect width="300" height="300" fill="${C.oxblood}"/>${at(B.pattern('chevron', { color: C.harmattan, w: 300, h: 28 }), 0, 0, 300, 28)}${at(B.lockup({ kind: 'masthead', fill: C.paper }), 20, 104, 260, 49)}<text x="150" y="214" text-anchor="middle" font-family="${MONO}" font-size="13" letter-spacing="3" fill="${C.haze}">THE WEEKLY · No. 12</text>${at(B.pattern('chevron', { color: C.harmattan, w: 300, h: 28 }), 0, 272, 300, 28)}`),
  sq(`${ph(5409303, 0, 0, 300, 300, 'duo-night')}`),
  sq(`<rect width="300" height="300" fill="${C.harmattan}"/>${at(B.pattern('weave', { color: '#E35F1E', w: 300, h: 300, scale: 1.3 }), 0, 0, 300, 300)}${B.pm(C.ink, 150 - 47 * 1.7, 150 - 50 * 1.7, 1.7, { back: 'warm', slot: C.lagoon })}`)
];
const hl = [['TOLL GATE', 'tollgate', C.ink, C.harmattan], ['SALT', 'salt', C.haze, C.paper], ['THE RANT', 'rant', C.harmattan, C.ink], ['IDEAS', 'ideas', '#BFD0E0', C.lagoon], ['WEEKLY', 'weekly', C.ink, C.paper]];
set('iggrid', `<div class="ig-top"><div class="ig-av">${avatar()}</div>
    <div class="ig-st"><span><b>214</b>posts</span><span><b>61.4K</b>followers</span><span><b>380</b>following</span></div></div>
  <b class="ig-n">The Broad</b><p class="ig-bio">A broad view, from Lagos to the world. Essays, film and data.<br>New Toll Gate every other Friday ↓</p>
  <div class="ig-hl">${hl.map(([n, p, c, bg]) => `<span><i>${B.pattern(p, { color: c, bg, w: 80, h: 80 })}</i>${n}</span>`).join('')}</div>
  <div class="ig-g">${g9.map((s) => `<div>${s}</div>`).join('')}</div>`);

/* ── BANNER STYLES: one 1500×500 system, seven moods. Story stays right of the avatar zone (left 30%, lower half). ── */
const NEWS = `Raleway,sans-serif`;
const BW = 1500, BH = 500;
const bsvg = (inner) => `<svg viewBox="0 0 ${BW} ${BH}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;
const dusk = (id) => `<linearGradient id="${id}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#490B0C"/><stop offset=".4" stop-color="#C2380F"/><stop offset=".78" stop-color="#EF6A24"/><stop offset="1" stop-color="#F4B48A"/></linearGradient>`;
/* the street poster, as a header: Dusk field, the line, one word looped. Left third stays clear for the avatar. */
const readBanner = (k = 0) => bsvg(`${V2.field('dusk', 0, 0, BW, BH)}${V2.grain(BW, BH, .5, 1)}
    ${V2.wordmark(52, 26, 230, { fill: C.paper, loop: C.paper, lw: 2.2 })}
    <text font-family="${RAL}" font-weight="800" font-size="96" letter-spacing="-3.8" fill="${C.paper}"><tspan x="466" y="230">New media for the</tspan></text>
    <text font-family="${RAL}" font-weight="800" font-size="96" letter-spacing="-3.8" fill="${C.paper}"><tspan x="466" y="334">first </tspan><tspan data-loop="${K2.java},5">continent</tspan><tspan>.</tspan></text>
    <text x="470" y="420" font-family="${RAL}" font-weight="600" font-size="16" letter-spacing="4" fill="${K2.java}">CULTURE · SOCIETY · GEOPOLITICS · IDEAS · MARKETS</text>
    <text x="1440" y="420" text-anchor="end" font-family="${RAL}" font-weight="700" font-size="28" fill="${K2.java}">thebroad.live</text>`);
/* Night grade: the crossing photograph in the night grade, A broad view. on the right */
const lagoonBanner = (k = 0) => bsvg(`${ph(37405043, 0, 0, BW, BH, 'duo-night', 'xMidYMid slice')}
    <rect width="${BW}" height="${BH}" fill="url(#bn-sh${k})"/><defs><linearGradient id="bn-sh${k}" x1="0" x2="1"><stop offset=".25" stop-color="#1D120E" stop-opacity="0"/><stop offset="1" stop-color="#1D120E" stop-opacity=".85"/></linearGradient></defs>
    <text x="1430" y="210" text-anchor="end" font-family="${RAL}" font-weight="800" font-size="84" letter-spacing="-3" fill="${C.paper}">A broad view.</text>
    <text x="1430" y="262" text-anchor="end" font-family="${MONO}" font-size="19" letter-spacing="5" fill="${C.haze}">LAGOS · LONDON · NEW YORK</text>
    ${B.pm(C.paper, 1330, 320, 1, { back: 'warm-dark', slot: C.lagoon })}`);
const BANNERS = [
  ['Foil', 'Live on X now. The glass wordmark, the line, the five topics', foilBanner('b')],
  ['Ember', 'The default. Read the whole continent', xHeader()],
  ['Dusk', 'The street poster, as a header', readBanner('b')],
  ['Pattern wall', 'Fold weave, ink plate, lockup', bsvg(`<rect width="${BW}" height="${BH}" fill="${C.harmattan}"/>
    ${at(B.pattern('weave', { color: '#D9551A', w: BW, h: BH, scale: 1.6 }), 0, 0, BW, BH)}
    <path d="M520 110H1330L1380 160V390H520Z" fill="${C.ink}"/><path d="M1330 110L1380 160H1330Z" fill="${C.haze}"/>
    ${at(B.lockup({ fill: C.paper, back: 'warm-dark' }), 570, 160, 420, 127)}
    <text x="574" y="350" font-family="${MONO}" font-size="20" letter-spacing="5" fill="${C.haze}">ESSAYS · FILM · DATA · FROM LAGOS</text>
    <rect x="1190" y="300" width="130" height="22" fill="${C.lagoon}"/>`)],
  ['Night grade', 'Photograph in the night grade', lagoonBanner('b')],
  ['Column index', 'Five columns, five motifs', bsvg(`<rect width="${BW}" height="${BH}" fill="${C.ink}"/>
    ${[['TOLL GATE', 'tollgate', C.ink, C.harmattan, '01'], ['FICTIONAL IDEAS', 'ideas', '#BFD0E0', C.lagoon, '02'], ['SALT', 'salt', C.haze, C.paper, '03'], ['THE RANT', 'rant', C.harmattan, C.oxblood, '04'], ['THE WEEKLY', 'weekly', C.ink, C.haze, '05']].map(([n, p, c, bg, no], i) => {
      const x = 450 + i * 210, dark = bg === C.lagoon || bg === C.oxblood;
      return `${at(B.pattern(p, { color: c, bg, w: 200, h: 340, scale: 1 }), x, 40, 200, 340)}<rect x="${x}" y="380" width="200" height="80" fill="${dark ? C.paper : C.ink}"/><text x="${x + 14}" y="412" font-family="${MONO}" font-size="14" letter-spacing="2" fill="${dark ? C.ink : C.harmattan}">No. ${no}</text><text x="${x + 14}" y="444" font-family="${RAL}" font-weight="800" font-size="${n.length > 10 ? 19 : 24}" fill="${dark ? C.ink : C.paper}">${n}</text>`;
    }).join('')}
    ${B.pm(C.paper, 60, 40, .9, { back: 'warm-dark', slot: C.lagoon })}`)],
  ['Broadsheet', 'Masthead, rules and halftone', bsvg(`<rect width="${BW}" height="${BH}" fill="#F1F0EA"/>
    ${at(B.pattern('weekly', { color: '#D9CFC4', w: 420, h: BH }), 1080, 0, 420, BH)}
    ${at(B.lockup({ kind: 'masthead', fill: C.ink }), 470, 92, 760, 143)}
    <path d="M470 290H1430M470 296H1430" stroke="${C.ink}" stroke-width="1.5"/>
    <text font-family="${RAL}" font-weight="800" font-size="46" letter-spacing="-1.5" fill="${C.ink}"><tspan x="470" y="356">Who built the walls?</tspan></text>
    <text x="470" y="396" font-family="${NEWS}" font-style="italic" font-size="24" fill="${C.lead}">Toll Gate, No. 04 · The price of a passport</text>
    <text x="1430" y="440" text-anchor="end" font-family="${MONO}" font-size="15" letter-spacing="3" fill="${C.ink}">VOL. 01 · EVERY MONDAY</text>`)],
  ['Big type', 'Cropped headline, one slot', bsvg(`<rect width="${BW}" height="${BH}" fill="${C.oxblood}"/>
    <text x="430" y="452" font-family="${RAL}" font-weight="800" font-size="300" letter-spacing="-16" fill="${C.harmattan}">READ</text>
    <text x="1452" y="150" text-anchor="end" font-family="${RAL}" font-weight="800" font-size="88" letter-spacing="-4" fill="${C.paper}">broadly.</text>
    <rect x="1130" y="174" width="322" height="14" fill="${C.lagoon}"/>
    <text x="1452" y="232" text-anchor="end" font-family="${MONO}" font-size="18" letter-spacing="4" fill="${C.haze}">THE BROAD</text>`)],
  ['Studio blueprint', 'The Broad Studio, for LinkedIn', liBanner()]
];
set('banners', BANNERS.map(([n, d, svg]) => `<div><div class="bnr">${svg}</div><div class="cap"><span>${n}</span><span>${d}</span></div></div>`).join(''));

/* ── BANNERS IN USE: the two headers on the platforms ── */
const ytStrip = (k = 0) => `<svg viewBox="0 0 1550 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${V2.field('dusk', 0, 0, 1550, 250)}${V2.grain(1550, 250, .5, 1)}
  <text font-family="${RAL}" font-weight="800" font-size="96" letter-spacing="-4" fill="${C.paper}"><tspan x="60" y="132">Read the </tspan><tspan data-loop="${K2.java},5">whole</tspan><tspan> continent.</tspan></text>
  <text x="64" y="206" font-family="${RAL}" font-weight="600" font-size="16" letter-spacing="4" fill="${K2.java}">NEW FILMS EVERY FRIDAY · SALT · THE RANT</text>
  ${V2.loopB(1330, 22, 200, { fill: K2.java, slot: K2.cer, loop: K2.java, lw: 3 })}</svg>`;
const xUse = `<div class="xp"><div class="xp-h">${foilBanner('x')}</div>
  <div class="xp-b"><div class="xp-av">${avatar()}</div><span class="xp-f">Follow</span>
    <b class="xp-n">The Broad</b><span class="xp-u">@thebroadlive</span>
    <p>Independent new media for the first continent &amp; its inhabitants.</p>
    <span class="xp-m">Lagos, Nigeria · thebroad.live</span>
    <nav><span class="on">Posts</span><span>Replies</span><span>Media</span></nav></div></div>`;
const liUse = `<div class="li"><div class="li-h">${lagoonBanner('l')}</div>
  <div class="li-b"><div class="li-lg">${avatar(C.oxblood, C.paper, .6)}</div>
    <b>The Broad</b><p>A broad view, from Lagos to the world.</p>
    <span>Online media · Lagos, Nigeria · 11–50 employees</span>
    <div class="li-btns"><span class="pri">+ Follow</span><span>Visit website</span></div>
    <nav><span class="on">Home</span><span>About</span><span>Posts</span></nav></div></div>`;
const ytUse = `<div class="yt"><div class="yt-h">${ytStrip('y')}</div>
  <div class="yt-b"><div class="yt-av">${avatar()}</div><div>
    <b>The Broad</b><span>@thebroadlive · 212K subscribers · 148 videos</span>
    <p>Films about how Africans live, move and pay. Salt every month, The Rant every other Friday.</p>
    <i class="yt-sub">Subscribe</i></div></div>
  <nav><span class="on">Home</span><span>Videos</span><span>Shorts</span><span>Podcasts</span><span>Playlists</span></nav></div>`;
const nlUse = `<div class="nl"><div class="nl-top"><div class="nl-av">${avatar(C.oxblood, C.paper, .6)}</div><div><b>The Broad Weekly</b><span>weekly@thebroad.live · Mon 08:00</span></div></div>
  <div class="nl-s">The week the queue got longer</div>
  <div class="nl-h">${lagoonBanner('n')}</div>
  <div class="nl-body"><span class="nl-k">VOL. 01 · NO. 002 · MONDAY 14 DECEMBER</span>
    <h4>The week the queue got longer</h4>
    <p>Good morning. This week Toll Gate costs one visa application from Lagos, line by line, and Salt goes to Aba to meet the people building without an audience.</p>
    <i class="nl-btn">Read the full issue</i></div></div>`;
set('bnruse', [[xUse, 'X header', 'Foil · 1500×500'], [liUse, 'LinkedIn page', 'Night grade · 1584×396'], [ytUse, 'YouTube channel', 'Dusk · 2560×1440, safe area 1546×423'], [nlUse, 'Newsletter header', 'Night grade · 1200×400']].map(([h, n, d]) => `<div>${h}<div class="cap"><span>${n}</span><span>${d}</span></div></div>`).join(''));

/* ── SOCIAL POST SETS: an essay carousel, Stories, one post per column.
   Same frame everywhere: column tag top left, folio, the mark as the full stop, the folded corner. ── */
const wrapT = (txt, n) => { const out = []; let line = ''; for (const w of txt.split(' ')) { if ((line + ' ' + w).trim().length > n) { out.push(line.trim()); line = w; } else line += ' ' + w; } out.push(line.trim()); return out; };
const lines = (x, y, lh, arr) => arr.map((t, i) => `<tspan x="${x}" y="${y + i * lh}">${t}</tspan>`).join('');
const slideSv = (inner, i) => `<svg viewBox="0 0 540 675" aria-label="Carousel slide ${i}">${inner}${ear(540, 34)}</svg>`;
const sfol = (i, fg, tag = 'THE BROAD · TOLL GATE 04') => `<text x="34" y="48" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${fg}">${tag}</text><text x="490" y="648" text-anchor="end" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${fg}">${i} / 5</text>`;
const SLIDES = [
  slideSv(`<rect width="540" height="675" fill="${C.harmattan}"/>${at(B.pattern('tollgate', { color: C.ink, bg: C.harmattan, w: 540, h: 250, scale: 1.4 }), 0, 0, 540, 250)}
    <rect y="250" width="540" height="10" fill="${C.ink}"/>
    ${at(B.illo('passport', { sticker: true }), 300, 160, 210, 210)}
    ${chip(34, 300, 'TOLL GATE 04', { size: 15, bg: C.ink, fg: C.harmattan })}
    <text font-family="${RAL}" font-weight="800" font-size="62" letter-spacing="-2.4" fill="${C.ink}">${lines(32, 410, 62, ['The price', 'of a passport'])}</text>
    <text x="34" y="520" font-family="${NEWS}" font-size="22" fill="${C.ink}">${lines(34, 520, 28, ['What a Nigerian pays, in naira, days', 'and dignity, to be allowed to leave.'])}</text>
    ${B.pm(C.ink, 34, 596, .44, { back: 'warm', slot: C.lagoon })}
    <text x="490" y="626" text-anchor="end" font-family="${MONO}" font-size="14" letter-spacing="2" fill="${C.ink}">SWIPE →</text>`, 1),
  slideSv(`<rect width="540" height="675" fill="${C.paper}"/>${sfol(2, C.lead)}
    <text x="34" y="210" font-family="${RAL}" font-weight="800" font-size="104" letter-spacing="-4" fill="${C.harmattan}">₦35,000</text>
    <rect x="34" y="240" width="90" height="10" fill="${C.lagoon}"/>
    <text font-family="${NEWS}" font-size="30" fill="${C.ink}">${lines(34, 320, 40, ['The fee to apply. Before the', 'agent, the photographs, the', 'bus to Ikoyi and the day off', 'work you will not be paid for.'])}</text>
    ${at(B.pattern('rule', { color: C.ink, w: 472, h: 24 }), 34, 520, 472, 24)}
    <text x="34" y="580" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${C.lead}">PLACEHOLDER FIGURE · FOR LAYOUT</text>`, 2),
  slideSv(`<rect width="540" height="675" fill="${C.ink}"/>${ph(29922683, 0, 0, 540, 675, 'duo-harm')}
    <rect width="540" height="675" fill="url(#sl3)"/><defs><linearGradient id="sl3" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#2a0d07" stop-opacity="0"/><stop offset="1" stop-color="#2a0d07" stop-opacity=".95"/></linearGradient></defs>
    ${sfol(3, C.haze)}
    <text font-family="${RAL}" font-weight="800" font-size="46" letter-spacing="-1.6" fill="${C.paper}">${lines(34, 470, 50, ['“A border is a queue', 'with paperwork.”'])}</text>
    <text x="34" y="590" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${C.haze}">NIMI ORUFA · TOLL GATE</text>`, 3),
  slideSv(`<rect width="540" height="675" fill="${C.oxblood}"/>${sfol(4, C.haze)}
    <text font-family="${RAL}" font-weight="800" font-size="40" letter-spacing="-1.2" fill="${C.paper}">${lines(34, 130, 44, ['Days, from form', 'to stamp'])}</text>
    ${[['Schengen', 41], ['United Kingdom', 22], ['United States', 58], ['Canada', 67]].map(([n, v], i) => `<text x="34" y="${262 + i * 86}" font-family="${MONO}" font-size="14" letter-spacing="2" fill="${C.haze}">${n.toUpperCase()}</text>
      <rect x="34" y="${274 + i * 86}" width="${v * 6.4}" height="30" fill="${i === 3 ? C.harmattan : C.laterite}"/><text x="${44 + v * 6.4}" y="${296 + i * 86}" font-family="${RAL}" font-weight="800" font-size="22" fill="${C.paper}">${v}</text>`).join('')}
    <text x="34" y="626" font-family="${MONO}" font-size="12" letter-spacing="2" fill="${C.lead}">PLACEHOLDER VALUES · THE BROAD / DATA</text>`, 4),
  slideSv(`<rect width="540" height="675" fill="${C.ink}"/>${at(B.pattern('weave', { color: '#2A0D07', bg: C.ink, w: 540, h: 675, scale: 1.2 }), 0, 0, 540, 675)}
    ${sfol(5, C.haze)}
    ${at(B.lockup({ fill: C.paper, back: 'warm-dark' }), 34, 150, 260, 80)}
    <text font-family="${RAL}" font-weight="800" font-size="52" letter-spacing="-1.8" fill="${C.paper}">${lines(34, 330, 56, ['Read the', 'full essay.'])}</text>
    <rect x="34" y="420" width="120" height="12" fill="${C.lagoon}"/>
    <text x="34" y="480" font-family="${MONO}" font-size="16" letter-spacing="2" fill="${C.haze}">THEBROAD.LIVE/TOLL-GATE</text>
    ${at(B.pattern('chevron', { color: C.harmattan, bg: C.ink, w: 540, h: 40 }), 0, 560, 540, 40)}`, 5)
];
set('carousel', SLIDES.map((s, i) => `<div class="slide">${s}</div>`).join(''));

const storySv = (inner) => `<svg viewBox="0 0 360 640" aria-hidden="true">${inner}</svg>`;
const bars = (fg) => [0, 1, 2].map((i) => `<rect x="${14 + i * 112}" y="14" width="106" height="3" rx="1.5" fill="${fg}" opacity="${i ? .35 : .95}"/>`).join('');
const sAv = (fg) => `<circle cx="30" cy="42" r="14" fill="${C.harmattan}"/>${B.pm(C.ink, 30 - 47 * .19, 42 - 50 * .19, .19, { mono: true })}<text x="52" y="47" font-family="${SANS}" font-weight="600" font-size="13" fill="${fg}">thebroad</text>`;
const pill = (x, y, w, txt, { bg = C.white, fg = C.ink } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="40" rx="20" fill="${bg}"/><text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" font-family="${SANS}" font-weight="700" font-size="14" fill="${fg}">${txt}</text>`;
const STORIES = [
  ['Episode drop', 'Salt · photo top, title on ink', storySv(`<rect width="360" height="640" fill="${C.ink}"/>${ph(10476512, 0, 0, 360, 380, 'warm-grade')}<rect width="360" height="90" fill="url(#stsh)"/><defs><linearGradient id="stsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#170e0a" stop-opacity=".6"/><stop offset="1" stop-color="#170e0a" stop-opacity="0"/></linearGradient></defs>
    <rect y="360" width="360" height="24" fill="${C.ink}"/>${at(B.pattern('salt', { color: C.haze, bg: C.ink, w: 360, h: 26, scale: .8 }), 0, 372, 360, 26)}
    ${bars(C.paper)}${sAv(C.paper)}
    ${chip(24, 420, 'SALT · EPISODE 04', { size: 12, bg: C.paper })}
    <text font-family="${RAL}" font-weight="800" font-size="38" letter-spacing="-1.4" fill="${C.paper}">${lines(22, 492, 40, ['The quiet', 'builders of Aba'])}</text>
    <text x="24" y="560" font-family="${MONO}" font-size="12" letter-spacing="2" fill="${C.haze}">FRIDAY · 7PM · YOUTUBE</text>
    ${pill(24, 580, 200, '▶  Watch the episode')}`)],
  ['Question box', 'The Rant · questions for the next episode', storySv(`<rect width="360" height="640" fill="${C.oxblood}"/>${at(B.pattern('rant', { color: '#4A1A0E', bg: C.oxblood, w: 360, h: 640, scale: 1 }), 0, 0, 360, 640)}
    ${bars(C.paper)}${sAv(C.paper)}
    ${at(B.illo('mic', { sticker: true }), 110, 90, 150, 150)}
    ${chip(24, 268, 'THE RANT', { size: 12, bg: C.harmattan })}
    <text font-family="${RAL}" font-weight="800" font-size="34" letter-spacing="-1.2" fill="${C.paper}">${lines(22, 336, 38, ['What should', 'Excel rant about', 'next?'])}</text>
    <rect x="24" y="450" width="312" height="120" rx="18" fill="${C.white}"/><rect x="24" y="450" width="312" height="40" rx="18" fill="${C.harmattan}"/><rect x="24" y="472" width="312" height="18" fill="${C.harmattan}"/>
    <text x="180" y="476" text-anchor="middle" font-family="${SANS}" font-weight="700" font-size="13" fill="${C.ink}">Ask a question</text>
    <rect x="40" y="508" width="280" height="44" rx="12" fill="${C.mist}"/><text x="180" y="535" text-anchor="middle" font-family="${SANS}" font-size="13" fill="${C.lead}">Type something…</text>`)],
  ['The Weekly is out', 'Monday · newsletter push', storySv(`<rect width="360" height="640" fill="${C.paper}"/>${at(B.pattern('weekly', { color: '#170e0a1a', w: 360, h: 640 }), 0, 0, 360, 640)}
    ${bars(C.ink)}${sAv(C.ink)}
    <g transform="rotate(-3 180 300)"><rect x="40" y="110" width="280" height="360" fill="${C.white}" stroke="${C.ink}" stroke-opacity=".15"/>
      ${at(B.lockup({ kind: 'masthead' }), 56, 124, 248, 40)}
      <rect x="56" y="172" width="248" height="2" fill="${C.ink}"/><text x="56" y="188" font-family="${MONO}" font-size="7" letter-spacing="1" fill="${C.ink}">VOL. 01 · NO. 002 · MONDAY 14 DECEMBER</text>
      <rect x="56" y="198" width="150" height="104" fill="${C.haze}"/><circle cx="170" cy="226" r="16" fill="${C.harmattan}"/>${at(B.illo('tollgate'), 64, 210, 90, 90)}
      <text font-family="${NEWS}" font-weight="600" font-size="15" fill="${C.ink}">${lines(56, 324, 17, ['The week the queue', 'got longer'])}</text>
      ${[0, 1, 2, 3, 4].map((i) => `<rect x="216" y="${200 + i * 20}" width="${88 - (i % 2) * 20}" height="5" fill="${C.ink}" opacity=".35"/>`).join('')}
      ${[0, 1, 2].map((i) => `<rect x="56" y="${362 + i * 14}" width="248" height="4" fill="${C.ink}" opacity=".2"/>`).join('')}
      <rect x="56" y="412" width="40" height="8" fill="${C.lagoon}"/></g>
    <text font-family="${RAL}" font-weight="800" font-size="34" letter-spacing="-1.2" fill="${C.ink}">${lines(22, 530, 36, ['The Weekly', 'is out.'])}</text>
    ${pill(24, 580, 170, '↗  Read it now', { bg: C.ink, fg: C.paper })}`)]
];
set('stories', STORIES.map(([n, d, s]) => `<div><div class="story">${s}</div><div class="cap"><span>${n}</span><span>${d}</span></div></div>`).join(''));

const CP = [[C.harmattan, C.ink, C.ink, 'tollgate'], [C.oxblood, '#5A2414', C.paper, 'bridge'], [C.haze, C.ink, C.ink, 'salt'], [C.laterite, '#E05A2A', C.paper, 'mic'], [C.paper, '#170e0a22', C.ink, 'paper']];
set('colposts', B.COLUMNS.map((c, i) => {
  const [bg, pc, fg, illo] = CP[i];
  return `<div><div class="colpost"><svg viewBox="0 0 400 400" aria-label="${c.name} post">
    <rect width="400" height="400" fill="${bg}"/>${at(B.pattern(c.id, { color: pc, w: 400, h: 150, scale: .9 }), 0, 0, 400, 150)}<rect y="150" width="400" height="3" fill="${fg}" opacity=".85"/>
    ${at(B.illo(illo, { sticker: true }), 236, 70, 150, 150)}
    ${chip(24, 166, `${c.no} · ${c.name.toUpperCase()}`, { size: 11, bg: fg === C.ink ? C.ink : C.paper, fg: fg === C.ink ? bg : C.ink })}
    <text font-family="${NEWS}" font-weight="600" font-size="30" letter-spacing="-.4" fill="${fg}">${lines(24, 248, 34, wrapT(c.line, 22))}</text>
    <text x="24" y="372" font-family="${MONO}" font-size="11" letter-spacing="2" fill="${fg}" opacity=".8">${c.cadence.toUpperCase()} · THE BROAD</text>
    ${B.pm(fg, 344, 340, .36, fg === C.ink ? { back: 'warm', slot: C.lagoon } : { back: 'warm-dark', slot: C.lagoon })}${ear(400, 26, fg === C.ink ? C.ink : C.paper)}</svg></div><div class="cap"><span>${c.name}</span><span>${c.cadence}</span></div></div>`;
}).join(''));

/* ── THE MARK IN THE WORLD: out-of-home composites and logo animation ── */
const WCREDIT = {};

/* bus shelter, 600×990 */
const shelterPoster = `<svg viewBox="0 0 600 990" preserveAspectRatio="none">
  <image href="../tex/crumpled-sceptre.jpg" width="600" height="990" preserveAspectRatio="xMidYMid slice"/>
  <defs><linearGradient id="shv" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="${K2.java}" stop-opacity="0"/><stop offset="1" stop-color="${K2.java}" stop-opacity=".7"/></linearGradient></defs><rect width="600" height="990" fill="url(#shv)"/>
  ${V2.wordmark(30, 24, 190, { fill: K2.yellow, glass: true, lw: 2.4 })}
  <text font-family="${RAL}" font-weight="800" font-size="104" letter-spacing="-4" fill="${K2.yellow}"><tspan x="40" y="300">Read the</tspan></text>
  <text font-family="${RAL}" font-weight="800" font-size="104" letter-spacing="-4" fill="${K2.yellow}"><tspan x="40" y="404" data-loop="${K2.linen},5">whole</tspan></text>
  <text font-family="${RAL}" font-weight="800" font-size="104" letter-spacing="-4" fill="${K2.yellow}"><tspan x="40" y="508">continent.</tspan></text>
  ${V2.loopB(430, 690, 140, { fill: '#FFFFFF', slot: K2.cer, glass: true, lw: 3 })}
  <rect y="900" width="600" height="90" fill="${K2.java}" opacity=".92"/>
  <text x="40" y="952" font-family="${RAL}" font-weight="600" font-size="13" letter-spacing="3" fill="${K2.linen}">FIVE COLUMNS · ONE CONTINENT</text>
  <text x="560" y="954" text-anchor="end" font-family="${RAL}" font-weight="700" font-size="24" fill="${K2.yellow}">thebroad.live</text>
</svg>`;

/* street lightbox, 600×900: Salt */
const lightboxPoster = `<svg viewBox="0 0 600 900" preserveAspectRatio="none">
  <rect width="600" height="900" fill="${K2.soil}"/>
  <clipPath id="lbc"><rect x="34" y="34" width="532" height="540" rx="16"/></clipPath>
  <image href="../img/pexels-11572516-haze.jpg" x="34" y="34" width="532" height="540" preserveAspectRatio="xMidYMid slice" clip-path="url(#lbc)"/>
  <rect x="58" y="58" width="120" height="34" rx="17" fill="${K2.yellow}"/><text x="118" y="81" text-anchor="middle" font-family="${RAL}" font-weight="600" font-size="13" letter-spacing="3" fill="${K2.java}">SALT · 03</text>
  <text font-family="${RAL}" font-weight="800" font-size="68" letter-spacing="-2.6" fill="${K2.yellow}"><tspan x="40" y="668">The known</tspan></text>
  <text font-family="${RAL}" font-weight="800" font-size="68" letter-spacing="-2.6" fill="${K2.yellow}"><tspan x="40" y="740">and the </tspan><tspan data-loop="${K2.harm},5">unseen</tspan><tspan>.</tspan></text>
  <text x="42" y="800" font-family="${RAL}" font-weight="600" font-size="13" letter-spacing="3" fill="${K2.linen}">A NEW CONVERSATION EVERY MONTH</text>
  ${V2.loopB(470, 770, 100, { fill: K2.yellow, slot: K2.cer, fold: 'linen', loop: K2.yellow, lw: 3 })}
</svg>`;

/* wall billboard, 760×500 */
const billboard = `<svg viewBox="0 0 760 500" preserveAspectRatio="none">${V2.field('dusk', 0, 0, 760, 500)}${V2.grain(760, 500, .5, 1.2)}
  <text font-family="${RAL}" font-weight="800" font-size="72" letter-spacing="-2.8" fill="${C.paper}"><tspan x="40" y="150">New media for the</tspan></text>
  <text font-family="${RAL}" font-weight="800" font-size="72" letter-spacing="-2.8" fill="${C.paper}"><tspan x="40" y="232">first </tspan><tspan data-loop="${K2.java},4">continent</tspan><tspan>.</tspan></text>
  ${V2.loopB(590, 60, 140, { fill: K2.java, slot: K2.cer, loop: K2.java, lw: 3 })}
  <rect y="410" width="760" height="90" fill="${K2.java}"/>${V2.wordmark(26, 410, 150, { fill: K2.yellow, loop: K2.yellow, lw: 2.4 })}
  <text x="720" y="462" text-anchor="end" font-family="${RAL}" font-weight="700" font-size="22" fill="${K2.yellow}">thebroad.live</text>
</svg>`;

/* app icon, sizes, favicon in a tab */
const appTile = `<svg viewBox="0 0 800 1000" aria-hidden="true"><defs><clipPath id="ico"><rect x="230" y="130" width="340" height="340" rx="76"/></clipPath></defs>
  <rect width="800" height="1000" fill="${C.mist}"/>
  ${at(B.pattern('weave', { color: '#E2D2C3', w: 800, h: 1000, scale: 1.4 }), 0, 0, 800, 1000)}
  <rect x="238" y="146" width="340" height="340" rx="76" fill="#2A0D07" fill-opacity=".14"/><rect x="230" y="130" width="340" height="340" rx="76" fill="${C.harmattan}"/>
  <g clip-path="url(#ico)">${at(B.pattern('weave', { color: '#E35F1E', w: 340, h: 340, scale: 1.1 }), 230, 130, 340, 340)}</g>
  ${B.pm(C.ink, 400 - 47 * 2.5, 300 - 50 * 2.5, 2.5, { back: 'warm', slot: C.lagoon })}
  <text x="400" y="528" text-anchor="middle" font-family="${SANS}" font-size="26" fill="${C.ink}">The Broad</text>
  ${[[96, 210], [64, 340], [40, 448], [24, 528]].map(([s, x]) => `<rect x="${x}" y="${640 - s / 2}" width="${s}" height="${s}" rx="${s * .22}" fill="${C.harmattan}"/>${B.pm(C.ink, x + s / 2 - 47 * s / 150, 640 - 50 * s / 150, s / 150, s < 40 ? { mono: true } : { back: 'warm', slot: C.lagoon })}`).join('')}
  <text x="400" y="728" text-anchor="middle" font-family="${MONO}" font-size="16" letter-spacing="3" fill="${C.lead}">180 · 64 · 32 · 16 PX</text>
  <path d="M120 830q0-30 30-30h330q30 0 30 30v40H120z" fill="${C.white}"/><rect x="80" y="870" width="640" height="70" fill="${C.white}"/>
  <rect x="146" y="822" width="28" height="28" rx="6" fill="${C.harmattan}"/>${B.pm(C.ink, 160 - 47 * .19, 836 - 50 * .19, .19, { mono: true })}
  <text x="188" y="842" font-family="${SANS}" font-size="18" fill="${C.ink}">The Broad · New media for the first continent</text><text x="482" y="842" font-family="${SANS}" font-size="18" fill="${C.lead}">×</text>
  <rect x="110" y="888" width="580" height="36" rx="18" fill="${C.mist}"/><text x="134" y="912" font-family="${SANS}" font-size="16" fill="${C.lead}">thebroad.live/toll-gate/the-price-of-a-passport</text>
</svg>`;

const WD = [
  ['Bus shelter', 'Citylight six-sheet, 1200×1800mm', 'img', null, `<img src="merch/psd-busstop-close.jpg" alt="Read the whole continent. poster in a city bus shelter" loading="lazy" decoding="async">`],
  ['Street lightbox', 'Citylight, Salt episode', 'img', null, `<img src="merch/psd-citylight.jpg" alt="Salt episode poster in a street citylight under trees" loading="lazy" decoding="async">`],
  ['App icon and favicon', 'Weave ground, mark on top', '', null, appTile]
];
set('worldgrid', WD.map(([n, d, src, dims, art, o]) => `<div><div class="stage${src ? ' ph' : ' app'}">${src && src !== 'img' ? mock(src, dims[0], dims[1], dims[2], art, o) : art}</div><div class="cap"><span>${n}</span><span>${d}</span></div></div>`).join(''));
set('billboard', `<div class="stage ph"><img src="merch/psd-billboard.jpg" alt="New media for the first continent. billboard above a city street" loading="lazy" decoding="async"></div><div class="cap"><span>Billboard</span><span>48-sheet, city centre</span></div>`);
set('worldcredits', 'Bus shelter, citylight and billboard templates by Mockups Design (mockups-design.com), free for commercial use.');

/* logo animation */
{ let i = 0;
  set('anim-lockup', `<div class="lb">${foldMark({ front: C.paper, back: 'warm-dark' })}<span class="blurin"><span class="w">${[...'The Broad'].map((ch) => ch === ' ' ? '</span> <span class="w">' : `<span style="--i:${i++}">${ch}</span>`).join('')}</span></span></div>`); }
set('anim-seal', `<svg class="spin" viewBox="0 0 200 200" role="img" aria-label="The Broad seal">${seal(0, 0, 1, C.ink, C.harmattan, 'warm')}</svg>`);
set('anim-live', `<div class="live"><span class="av">${B.mark({ front: C.ink, back: 'warm', slot: C.lagoon, slotTop: C.paper })}</span><span class="tag"><i></i>LIVE · SALT</span></div>`);

/* review hook: ?shot=<element id> shows only that element, for headless screenshots */
{ const m = location.search.match(/shot=([\w-]+)/), el = m && $(m[1]);
  if (el) { const w = Math.min(+(location.search.match(/sw=(\d+)/) || [0, 900])[1], innerWidth - 40);
    const defs = document.getElementById('duo-harm')?.closest('svg'); document.body.innerHTML = ''; if (defs) document.body.appendChild(defs); const box = document.createElement('div'); box.style.cssText = `width:${w}px;margin:20px`; box.className = 'band ' + (location.search.includes('dark') ? 'ink' : 'paper'); box.appendChild(el); document.body.appendChild(box); if (location.search.includes('nocap')) { const st = document.createElement('style'); st.textContent = '.cap{display:none}'; document.head.appendChild(st); } } }

/* ═════════ KIT: name options, palette test, three versions, X cards, newsletter, Facebook, WhatsApp ═════════ */
const atL = (svg, x, y, w, h) => at(svg, x, y, w, h).replace('<svg ', '<svg preserveAspectRatio="xMinYMid meet" ');
const atR = (svg, x, y, w, h) => at(svg, x, y, w, h).replace('<svg ', '<svg preserveAspectRatio="xMaxYMid meet" ');
const tx = (x, y, s, txt, fill, { f = RAL, w = 800, a = 'start', ls = -.035, o = 1 } = {}) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="${w}" font-size="${s}" letter-spacing="${ls * s}" fill="${fill}" text-anchor="${a}" opacity="${o}">${txt}</text>`;
const mt = (x, y, s, txt, fill, a = 'start', o = 1) => tx(x, y, s, txt, fill, { f: MONO, w: 400, a, ls: .16, o });
const tl = (x, y, s, lh, arr, fill, o = {}) => `<text font-family="${o.f || RAL}" font-weight="${o.w || 800}" font-size="${s}" letter-spacing="${(o.ls ?? -.035) * s}" fill="${fill}">${lines(x, y, lh, arr)}</text>`;
const markAt = (x, y, s, fill = C.paper, slot = C.lagoon) => B.pm(fill, x, y, s, { back: fill === C.ink ? 'warm' : 'warm-dark', slot });
const vb = (w, h, inner, label = '') => `<svg viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${inner}</svg>`;

/* ── 1. NAME OPTIONS: one line and one picture per meaning ── */
const NAMES = [
  ['A broad view', 'Leans on the wide view. Wide frames, long lenses, the continent seen whole.', ['See the ', ['whole'], ' board.'], 'dusk', C.paper, K2.java],
  ['A broadsheet', 'Leans on the fold. Mastheads, folios, column rules: a publication first.', ['The week, ', ['folded'], ' into one page.'], 'noon', C.ink, C.laterite],
  ['Abroad', 'Leans on the reader. Native in Lagos, read in London and New York.', ['From Lagos, read ', ['everywhere'], '.'], 'night', K2.yellow, K2.cer]
];
const loopLine = (x, y, size, parts, fg, lc, maxw) => {
  /* split into two lines at the looped word boundary when long */
  const flat = parts.map((p) => Array.isArray(p) ? p[0] : p).join('');
  const line = (ps, yy) => `<text x="${x}" y="${yy}" font-family="${RAL}" font-weight="800" font-size="${size}" letter-spacing="${-size * .035}" fill="${fg}">${ps.map((p) => Array.isArray(p) ? `<tspan data-loop="${lc},4">${p[0]}</tspan>` : `<tspan>${p}</tspan>`).join('')}</text>`;
  if (flat.length * size * .52 < maxw) return line(parts, y);
  const k = parts.findIndex((p) => Array.isArray(p));
  return line(parts.slice(0, k), y) + line(parts.slice(k), y + size * 1.08);
};
set('names', NAMES.map(([n, d, parts, fld, fg, lc], i) => `<div><div class="kitc">${vb(600, 720, `${V2.field(fld, 0, 0, 600, 720)}${V2.grain(600, 720, .45, 1)}
  ${mt(40, 60, 15, `OPTION 0${i + 1}`, fg)}${mt(560, 60, 15, 'THE BROAD', fg, 'end')}
  ${i === 1 ? at(B.illo('paper'), 170, 110, 260, 260) : V2.loopB(200, 100, 200, { fill: fg, slot: K2.cer, fold: fg === C.ink ? 'grey' : 'linen', loop: fg, lw: 3 })}
  ${loopLine(40, 486, 58, parts, fg, lc, 520)}
  <rect x="40" y="640" width="520" height="1.5" fill="${fg}" opacity=".3"/>
  ${V2.wordmark(20, 628, 130, { fill: fg, loop: fg, lw: 2 })}
  ${mt(560, 682, 13, n.toUpperCase(), fg, 'end')}`, `Name option: ${n}`)}</div>
  <div class="cap"><span>${n}</span><span>Option 0${i + 1}</span></div><p class="small kitp">${d}</p></div>`).join(''));

/* ── 2. PALETTE TEST: a dark video frame and a light reading page ── */
const darkFrame = vb(1280, 720, `${ph(10476512, 0, 0, 1280, 720, 'duo-night', 'xMidYMid slice')}
  <rect width="1280" height="720" fill="#1D120E" opacity=".35"/>
  <rect x="0" y="470" width="1280" height="250" fill="url(#pt-sh)"/><defs><linearGradient id="pt-sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#170E0A" stop-opacity="0"/><stop offset="1" stop-color="#170E0A" stop-opacity=".9"/></linearGradient></defs>
  ${chip(64, 520, 'THE RANT · 07', { size: 20 })}
  ${tx(64, 610, 58, 'Nobody is coming. Build.', C.paper)}
  ${mt(64, 650, 17, 'EXCEL OLIVA · FOUNDER, THE BROAD', C.haze)}
  <rect x="64" y="672" width="360" height="5" fill="${C.lagoon}"/><rect x="64" y="672" width="140" height="5" fill="${C.harmattan}"/>
  ${markAt(1170, 600, .62, C.paper)}
  ${`<rect x="856" y="36" width="384" height="214" fill="${C.ink}" opacity=".82"/>${mt(880, 70, 13, 'ON JAVA, WCAG CONTRAST', C.haze)}` + [[C.yellow, 'Yellow 14.7:1'], [C.haze, 'Haze 10.3:1'], [C.harmattan, 'Harmattan 5.9:1'], [C.lagoon, 'Cerulean: slot only']].map(([c, t], i) => `<rect x="${880}" y="${92 + i * 38}" width="22" height="22" fill="${c}"/>${mt(914, 109 + i * 38, 15, t.toUpperCase(), C.paper)}`).join('')}`, 'Palette on a dark video frame');
const lightPage = vb(1280, 720, `<rect width="1280" height="720" fill="${C.paper}"/>
  <rect width="1280" height="64" fill="${C.white}"/><rect y="63" width="1280" height="1" fill="${C.ink}" opacity=".12"/>
  ${atL(B.lockup({}), 64, 18, 140, 28)}${['Columns', 'Watch', 'Studio', 'Subscribe'].map((t, i) => tx(820 + i * 110, 40, 15, t, i === 3 ? C.lagoon : C.ink, { f: SANS, w: 600, ls: 0 })).join('')}
  ${chip(240, 120, 'TOLL GATE · 04', { size: 15, fg: C.paper, bg: C.ink })}
  ${tl(240, 210, 52, 56, ['The price of a passport'], C.ink)}
  ${tl(240, 262, 22, 30, ['What a Nigerian pays, in naira, days and dignity, to be allowed to leave.'], '#5b4a42', { f: NEWS, w: 400, ls: 0 })}
  ${mt(240, 304, 13, 'BY NIMI ORUFA · 12 MIN READ', C.lead)}
  ${tl(240, 360, 20, 32, ['The queue at the visa centre in Ikoyi starts before the gates open. By seven,', 'two hundred people are standing in it, and most of them have already', 'paid twice: once for the form, once for the <tspan fill="' + C.lagoon + '" text-decoration="underline">appointment they could not get</tspan>.'], C.ink, { f: NEWS, w: 400, ls: 0 })}
  <rect x="240" y="470" width="5" height="84" fill="${C.harmattan}"/>
  ${tl(268, 500, 28, 34, ['“A border is not a line on a map.', 'It is a queue.”'], C.ink, { f: NEWS, w: 500, ls: -.01 })}
  ${tl(240, 610, 20, 32, ['Toll Gate counted every fee, from the photograph to the courier, and', 'priced each one against a month of the minimum wage.'], C.ink, { f: NEWS, w: 400, ls: 0 })}
  ${[[C.ink, 'Java 16.4:1 · text'], [C.sceptre, 'Sceptre · rules'], [C.laterite, 'Laterite 4.8:1 · tags'], [C.harmattan, 'Harmattan · rules only']].map(([c, t], i) => `<rect x="${960}" y="${120 + i * 40}" width="20" height="20" fill="${c}"/>${mt(990, 136 + i * 40, 13, t.toUpperCase(), C.ink)}`).join('')}`, 'Palette on a light reading page');
set('ptest', `<div><div class="kitc">${darkFrame}</div><div class="cap"><span>Dark video frame</span><span>Night grade · 1280×720</span></div></div>
  <div><div class="kitc" style="border:1px solid #170e0a1a">${lightPage}</div><div class="cap"><span>Light reading page</span><span>Essay · 1280×720 crop</span></div></div>`);

/* ── 3. THREE VERSIONS: The Broad, The Broad Studio, co-branded ── */
const CLIENT = '#1E5B46', CLIENT2 = '#E9B949', CLIENTBG = '#F3EBDD';
const clientMark = (x, y, s, fg = CLIENTBG, acc = CLIENT2) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="30" cy="30" r="28" fill="none" stroke="${fg}" stroke-width="5"/><path d="M14 40L30 16L46 40Z" fill="${acc}"/>
  <text x="72" y="28" font-family="${SANS}" font-weight="800" font-size="24" letter-spacing="1" fill="${fg}">ABA MAKERS</text><text x="72" y="52" font-family="${SANS}" font-weight="400" font-size="17" letter-spacing="6" fill="${fg}">FUND</text></g>`;
const V = {
  broad: { n: 'The Broad', bg: C.oxblood, fg: C.paper, sub: C.haze, acc: C.harmattan, pat: 'weave', pc: '#3B140A', photo: [29922683, 'duo-harm'], tag: 'TOLL GATE · 04', head: 'Who pays at the border?', x: 'The price of a passport', kick: 'NEW ESSAY',
    lock: (x, y, w, h) => atL(B.lockup({ fill: C.paper, back: 'warm-dark' }), x, y, w, h), wm: (x, y, s) => markAt(x, y, s, C.paper), foot: 'thebroad.live' },
  studio: { n: 'The Broad Studio', bg: C.lagoon, fg: C.paper, sub: '#DCE4EC', acc: C.paper, pat: 'ideas', pc: '#8AA4BF', photo: [29292086, 'duo-night'], tag: 'CASE STUDY · 03', head: 'How a bank told its story in 40 films', x: 'Forty films in ninety days', kick: 'STUDIO WORK',
    lock: (x, y, w, h) => atL(B.lockup({ fill: C.paper, back: 'warm-dark', sub: 'Studio' }), x, y, w, h), wm: (x, y, s) => markAt(x, y, s, C.paper, C.ink), foot: 'studio.thebroad.live' },
  co: { n: 'Co-branded', bg: CLIENT, fg: CLIENTBG, sub: CLIENT2, acc: CLIENT2, pat: null, pc: '', photo: [11572516, 'warm-grade'], tag: 'FILM · EP. 01', head: 'Made in Aba, sold to the world', x: 'The workshops of Ariaria', kick: 'NEW FILM',
    lock: (x, y, w, h) => clientMark(x, y + h * .1, h / 64 * .8), wm: (x, y, s) => '', foot: 'abamakers.fund', endorse: true }
};
const endorseAt = (x, y, w, v) => at(B.endorse({ fg: v.fg, line: v.fg }), x, y, w, w * 44 / 260);
const tThumb = (v, k) => vb(1280, 720, `<rect width="1280" height="720" fill="${v.bg}"/>
  ${ph(v.photo[0], 560, 0, 720, 720, v.photo[1])}<rect x="560" width="720" height="720" fill="url(#tt${k})"/>
  <defs><linearGradient id="tt${k}" x1="0" x2="1"><stop offset="0" stop-color="${v.bg}"/><stop offset=".35" stop-color="${v.bg}" stop-opacity="0"/></linearGradient></defs>
  ${v.pat ? at(B.pattern(v.pat, { color: v.pc, w: 56, h: 720, scale: .9 }), 0, 0, 56, 720) : `<rect width="56" height="720" fill="${v.acc}"/>`}
  ${chip(104, 80, v.tag, { size: 24, fg: v.bg === C.lagoon ? C.lagoon : C.ink, bg: v.acc })}<rect x="${104 + v.tag.length * 24 * .62 + 24 * 1.2 + 16}" y="92" width="80" height="18" rx="9" fill="${v.bg === C.lagoon ? C.paper : C.lagoon}"/>
  ${tl(104, 420, 96, 92, wrapT(v.head, 14), v.fg)}
  ${v.endorse ? endorseAt(104, 610, 300, v) + clientMark(980, 620, .9) : v.wm(1160, 600, .72)}${ear(1280, 56, v.acc)}`);
const tHeader = (v, k) => vb(1500, 500, `<rect width="1500" height="500" fill="${v.bg}"/>
  ${v.pat ? at(B.pattern(v.pat, { color: v.pc, w: 1500, h: 500, scale: 1.3 }), 0, 0, 1500, 500) : ''}
  <rect x="440" y="0" width="1060" height="500" fill="${v.bg}" opacity="${v.pat ? .82 : 0}"/>
  ${tl(500, 210, 84, 88, wrapT(v.n === 'Co-branded' ? 'Made in Aba.' : v.n === 'The Broad' ? 'Read the whole continent.' : 'Stories that need room.', 26), v.fg)}
  ${mt(504, 290, 17, v.n === 'Co-branded' ? 'A FILM SERIES · NEW EPISODES MONTHLY' : v.n === 'The Broad' ? 'TOLL GATE · SALT · THE RANT · FICTIONAL IDEAS' : 'FILM · DESIGN · RESEARCH · DISTRIBUTION', v.sub)}
  <rect x="500" y="330" width="900" height="6" fill="${v.n === 'Co-branded' ? v.acc : C.lagoon}"/>${v.n === 'The Broad Studio' ? '<rect x="500" y="330" width="900" height="6" fill="' + C.paper + '"/>' : ''}
  ${v.endorse ? endorseAt(500, 380, 300, v) : v.lock(500, 370, 300, 64)}${v.endorse ? clientMark(1160, 380, .85) : ''}${mt(1440, 420, 16, v.foot.toUpperCase(), v.sub, 'end')}`);
const tCard = (v, k) => vb(1200, 675, `<rect width="1200" height="675" fill="${v.bg}"/>
  ${ph(v.photo[0], 0, 0, 1200, 420, v.photo[1])}<rect y="420" width="1200" height="8" fill="${v.n === 'The Broad Studio' ? C.paper : v.n === 'Co-branded' ? v.acc : C.lagoon}"/>
  ${chip(48, 360, v.kick, { size: 20, fg: v.bg === C.lagoon ? C.lagoon : C.ink, bg: v.acc })}
  ${tx(48, 510, 58, v.x, v.fg)}
  ${mt(48, 560, 16, v.n === 'Co-branded' ? 'WATCH ON YOUTUBE · 14 MIN' : v.n === 'The Broad' ? 'BY NIMI ORUFA · 12 MIN READ' : 'READ THE CASE STUDY', v.sub)}
  ${v.endorse ? endorseAt(48, 596, 250, v) + clientMark(900, 590, .78) : v.lock(48, 596, 240, 48)}${ear(1200, 48, v.acc)}`);
const VK = ['broad', 'studio', 'co'];
set('tribrand', `<div class="tri-h"><span></span>${VK.map((k) => `<b>${V[k].n}</b>`).join('')}</div>` +
  [['YouTube thumbnail', '1280×720', tThumb], ['X header', '1500×500', tHeader], ['X card', '1200×675', tCard]].map(([n, d, fn], r) =>
    `<div class="tri-r"><div class="tri-l"><b>${n}</b><span>${d}</span></div>${VK.map((k) => `<div class="kitc">${fn(V[k], k + r)}</div>`).join('')}</div>`).join(''));

/* ── 4. X: map card and video clip frame ── */
const TILES = [['MA', 1, 0], ['DZ', 2, 0], ['TN', 3, 0], ['LY', 4, 0], ['EG', 5, 0],
  ['MR', 0, 1], ['ML', 1, 1], ['BF', 2, 1], ['NE', 3, 1], ['TD', 4, 1], ['SD', 5, 1], ['ER', 6, 1],
  ['SN', 0, 2], ['GN', 1, 2], ['CI', 2, 2], ['GH', 3, 2], ['NG', 4, 2], ['CF', 5, 2], ['SS', 6, 2], ['ET', 7, 2], ['DJ', 8, 2],
  ['GM', 0, 3], ['SL', 1, 3], ['LR', 2, 3], ['TG', 3, 3], ['BJ', 4, 3], ['CM', 5, 3], ['CD', 6, 3], ['UG', 7, 3], ['KE', 8, 3], ['SO', 9, 3],
  ['GW', 0, 4], ['GQ', 4, 4], ['GA', 5, 4], ['CG', 6, 4], ['RW', 7, 4], ['TZ', 8, 4],
  ['CV', 0, 5], ['ST', 4, 5], ['AO', 5, 5], ['ZM', 6, 5], ['BI', 7, 5], ['MW', 8, 5], ['KM', 9, 5],
  ['NA', 5, 6], ['ZW', 6, 6], ['MZ', 7, 6], ['MG', 9, 6], ['BW', 5, 7], ['ZA', 6, 7], ['SZ', 7, 7], ['LS', 6, 8]];
const VAL = { NG: 3, GH: 2, SN: 2, CI: 1, KE: 3, ET: 2, ZA: 3, EG: 3, MA: 2, CM: 2, UG: 1, TZ: 1, CD: 1, AO: 1, DZ: 2, TN: 1, RW: 1, ZW: 1, GN: 1, ML: 1, SD: 2, BJ: 1 };
const SHADE = [C.mist, C.haze, C.harmattan, C.laterite];
const mapCard = vb(1080, 1080, `<rect width="1080" height="1080" fill="${C.paper}"/>
  ${chip(60, 60, 'TOLL GATE · DATA', { size: 18, fg: C.paper, bg: C.ink })}
  ${tl(60, 170, 54, 58, ['Where Schengen visas', 'get refused most'], C.ink)}
  ${mt(60, 262, 15, 'REFUSAL RATE BY APPLICANT COUNTRY · PLACEHOLDER VALUES', C.lead)}
  ${TILES.map(([c, x, y]) => { const v = VAL[c] || 0, fill = SHADE[v]; return `<rect x="${210 + x * 72}" y="${300 + y * 72}" width="66" height="66" fill="${fill}"${c === 'NG' ? ` stroke="${C.lagoon}" stroke-width="6"` : ''}/><text x="${243 + x * 72}" y="${339 + y * 72}" text-anchor="middle" font-family="${MONO}" font-size="16" fill="${v >= 2 ? C.paper : C.ink}">${c}</text>`; }).join('')}
  ${['UNDER 20%', '20–35%', '35–50%', 'OVER 50%'].map((t, i) => `<rect x="${60}" y="${780 + i * 34}" width="22" height="22" fill="${SHADE[i]}"/>${mt(94, 797 + i * 34, 14, t, C.ink)}`).join('')}
  <rect x="62" y="918" width="18" height="18" fill="none" stroke="${C.lagoon}" stroke-width="4"/>${mt(94, 933, 14, 'NIGERIA', C.ink)}
  <rect x="60" y="990" width="960" height="1.5" fill="${C.ink}"/>${mt(60, 1030, 14, 'THE BROAD / DATA · SOURCE: TBC', C.lead)}${markAt(984, 1000, .36, C.ink)}${ear(1080, 54)}`, 'Map card: tile map of Africa');
const clipFrame = vb(1080, 1350, `<rect width="1080" height="1350" fill="${C.ink}"/>
  ${chip(60, 56, 'SALT · 03', { size: 22 })}${mt(1020, 84, 18, 'CLIP 2 OF 5', C.haze, 'end')}
  ${tl(60, 190, 58, 62, ['“Nobody gave us a market.', 'We built one.”'], C.paper, { f: NEWS, w: 500, ls: -.01 })}
  ${ph(11572516, 0, 290, 1080, 760, 'warm-grade')}<rect y="290" width="1080" height="10" fill="${C.lagoon}"/>
  <rect x="160" y="900" width="760" height="96" fill="${C.ink}" opacity=".82"/>${tx(540, 960, 34, 'so we started selling to each other first', C.paper, { f: SANS, w: 700, a: 'middle', ls: 0 })}
  ${markAt(982, 318, .44, C.paper)}
  <rect x="60" y="1100" width="960" height="6" fill="#3a2a22"/><rect x="60" y="1100" width="380" height="6" fill="${C.harmattan}"/>
  ${tx(60, 1180, 34, 'Chidi Okafor, Ariaria market', C.paper, { ls: -.02 })}${mt(60, 1222, 17, 'FULL EPISODE ON YOUTUBE · LINK BELOW', C.haze)}
  ${atL(B.lockup({ fill: C.paper, back: 'warm-dark' }), 60, 1260, 200, 50)}${mt(1020, 1294, 16, 'THEBROAD.LIVE', C.haze, 'end')}`, 'Video clip frame for X');
set('xcards', `<div><div class="kitc">${mapCard}</div><div class="cap"><span>Map card</span><span>1080×1080 · tile map</span></div></div>
  <div><div class="kitc">${clipFrame}</div><div class="cap"><span>Video clip frame</span><span>1080×1350 · captions burned in</span></div></div>`);

/* ── 5. NEWSLETTER (Substack), with a labelled sponsor slot ── */
const subThumb = (i) => { const c = B.COLUMNS[i], bgs = [C.harmattan, C.ink, C.haze, C.laterite], fgs = [C.ink, C.paper, C.ink, C.paper];
  return vb(1456, 1048, `<rect width="1456" height="1048" fill="${bgs[i]}"/>${at(B.pattern(c.id, { color: fgs[i] === C.ink ? '#00000022' : '#ffffff22', w: 1456, h: 360 }), 0, 0, 1456, 360)}
  <rect y="360" width="1456" height="6" fill="${fgs[i]}"/>${at(B.illo(['passport', 'paper', 'salt', 'mic'][i], { sticker: true }), 1060, 60, 320, 320)}
  ${chip(80, 440, `${c.no} · ${c.name.toUpperCase()}`, { size: 30, fg: fgs[i] === C.ink ? C.paper : C.ink, bg: fgs[i] })}
  ${tl(80, 640, 104, 104, wrapT(['The price of a passport', 'A cold chain for Kano', 'The quiet builders of Aba', 'Nobody is coming. Build.'][i], 18), fgs[i])}
  ${markAt(1300, 880, .9, fgs[i])}${ear(1456, 80, fgs[i] === C.ink ? C.oxblood : C.harmattan)}`); };
set('newsletter', `<div class="nlx"><div class="nlx-m">${B.lockup({ kind: 'masthead' })}</div>
  <div class="nlx-k"><span>VOL. 01 · NO. 002</span><span>MONDAY 14 DECEMBER 2026</span><span>6 MIN READ</span></div>
  <div class="nlx-art">${caricature()}</div>
  <h4>The week the queue got longer</h4>
  <p>Good morning. This week Toll Gate costs one visa application from Lagos, line by line. Salt goes to Aba to meet the people building without an audience, and The Rant asks who exactly we are waiting for.</p>
  <div class="nlx-sp"><span class="nlx-tag">SPONSORED · WHY THIS IS HERE</span><div><b>Partner name</b><p>Two lines from the sponsor, written in their own voice and set apart from ours. The Broad doesn't write or edit this copy.</p><i>Learn more</i></div></div>
  <div class="nlx-h">In the columns</div>
  ${B.COLUMNS.slice(0, 3).map((c, i) => `<div class="nlx-row"><span class="nlx-b">${c.no} · ${c.name.toUpperCase()}</span><b>${['Who sets the price of a visa?', 'A cold chain for Kano', 'The quiet builders of Aba'][i]}</b><p>Two-line dek that sends the reader inside.</p></div>`).join('')}
  <div class="nlx-w">${vb(560, 315, `${ph(10476512, 0, 0, 560, 315, 'duo-night')}<rect width="560" height="315" fill="#1D120E" opacity=".3"/><circle cx="280" cy="158" r="34" fill="${C.paper}"/><path d="M270 142L298 158L270 174Z" fill="${C.ink}"/>${chip(20, 20, 'WATCH · THE RANT 07', { size: 13 })}`)}<b>Nobody is coming. Build.</b><span>18 min · Excel Oliva</span></div>
  <div class="nlx-f"><span>${B.mark({ slot: C.lagoon })}</span><p>The Broad Weekly arrives every Monday at 08:00 Lagos time. You signed up at thebroad.live. Unsubscribe any time.</p></div></div>`);
set('subthumbs', [0, 1, 2, 3].map((i) => `<div><div class="kitc">${subThumb(i)}</div><div class="cap"><span>${B.COLUMNS[i].name}</span><span>Post cover 1456×1048</span></div></div>`).join(''));
set('sponsorbump', `<div><div class="kitc">${vb(1280, 720, `<rect width="1280" height="720" fill="${C.ink}"/>${at(B.pattern('chevron', { color: '#2a1d16', w: 1280, h: 40 }), 0, 0, 1280, 40)}
  ${mt(640, 260, 20, 'THIS EPISODE IS SUPPORTED BY', C.haze, 'middle')}<rect x="440" y="300" width="400" height="120" fill="none" stroke="${C.paper}" stroke-width="2" stroke-dasharray="8 8"/>${mt(640, 368, 18, 'PARTNER LOGO', C.paper, 'middle')}
  ${tx(640, 500, 26, 'Sponsors never see or shape our editorial.', C.paper, { f: NEWS, w: 400, a: 'middle', ls: 0 })}${markAt(608, 580, .6, C.paper)}`, 'Sponsor bumper')}</div>
  <div class="cap"><span>Video sponsor bumper</span><span>3 seconds · before the title card</span></div></div>`);

/* ── 6. FACEBOOK page and WhatsApp channel ── */
const fbCover = vb(1640, 624, `${V2.field('night', 0, 0, 1640, 624)}${V2.grain(1640, 624, .5, 1)}
  ${V2.wordmark(520, 90, 600, { fill: K2.yellow, glass: true, lw: 2.2 })}
  <text x="1080" y="300" font-family="${RAL}" font-weight="500" font-size="40" fill="${K2.linen}">new media for</text><text x="1080" y="352" font-family="${RAL}" font-weight="500" font-size="40" fill="${K2.linen}">the first continent</text>
  <text x="560" y="520" font-family="${RAL}" font-weight="600" font-size="18" letter-spacing="5" fill="${K2.linen}">CULTURE · SOCIETY · GEOPOLITICS · IDEAS · MARKETS</text>`);
set('facebook', `<div class="fb"><div class="fb-c">${fbCover}</div><div class="fb-b"><div class="fb-av">${avatar()}</div><div><b>The Broad</b><span>Media/news company · 48K followers</span></div><i>Follow</i></div>
  <nav><span class="on">Posts</span><span>About</span><span>Videos</span><span>Photos</span></nav>
  <div class="fb-p"><div class="fb-ph"><div class="fb-av s">${avatar()}</div><div><b>The Broad</b><span>2h · Public</span></div></div><p>What does it cost a Nigerian to be allowed to leave? Toll Gate counted every fee.</p>
  <div class="fb-l">${tCard(V.broad, 'fb')}<div class="fb-lt"><span>THEBROAD.LIVE</span><b>The price of a passport</b></div></div></div></div>`);
set('whatsapp', `<div class="wa"><div class="wa-top"><span>‹</span><div class="wa-av">${avatar()}</div><div><b>The Broad ✓</b><span>Channel · 32.1K followers</span></div></div>
  <div class="wa-feed">
   <div class="wa-m"><div class="wa-img">${subThumb(0)}</div><p><b>Toll Gate 04 is out.</b> What a Nigerian pays, in naira, days and dignity, to be allowed to leave.<br><span class="wa-lk">thebroad.live/toll-gate/04</span></p><i>09:02</i><div class="wa-r">❤️ 🙏 1.2K</div></div>
   <div class="wa-m"><p><b>THE WEEKLY · MONDAY</b><br>This week, one line each:<br>1. Toll Gate: the price of a passport<br>2. Salt goes to Aba<br>3. The Rant: who are we waiting for?<br><span class="wa-lk">Read the full page →</span></p><i>08:00</i></div>
   <div class="wa-m"><div class="wa-img">${vb(1080, 1080, `${ph(10476512, 0, 0, 1080, 1080, 'duo-night')}<rect width="1080" height="1080" fill="#1D120E" opacity=".35"/>${chip(60, 60, 'THE RANT · 07', { size: 28 })}${tl(60, 880, 96, 96, ['Nobody is', 'coming. Build.'], C.paper)}${markAt(940, 940, .8, C.paper)}`)}</div><p>New Rant, 18 minutes. Watch on YouTube.</p><i>Fri 18:30</i></div>
  </div></div>`);

/* print helpers, for the local print-render tool */
window.BPRINT = { at, sunPanel, patB, PT, PMT, shelterPoster, lightboxPoster, dusk };
}

/* v2: draw the pen loops once fonts and layout settle */
(function () {
  const pick = (txt) => { const w = txt.split(/\s+/).map((x) => x.replace(/[^A-Za-z\u00C0-\u024F'-]/g, '')).filter((x) => x.length >= 4 && !/^(that|this|with|from|into|than|what|your|their|they|have|were|when|where|about)$/i.test(x)); return w.sort((a, b) => b.length - a.length)[0]; };
  const lum = (c) => { const m = /^#?([0-9a-f]{6})/i.exec(c || ''); if (!m) { const r = /rgb\((\d+), (\d+), (\d+)/.exec(c || ''); return r ? .3 * r[1] + .59 * r[2] + .11 * r[3] : 0; } const n = parseInt(m[1], 16); return .3 * (n >> 16) + .59 * ((n >> 8) & 255) + .11 * (n & 255); };
  /* the rule, everywhere: in every headline one key word gets the pen loop */
  const autoSvg = () => document.querySelectorAll('svg').forEach((svg) => {
    if (svg.querySelector('[data-loop]') || svg.closest('[data-noloop], .illos, .stk, #anatomy, nav')) return;
    const heads = [...svg.querySelectorAll('text')].filter((t) => (t.getAttribute('font-weight') === '800' || getComputedStyle(t).fontWeight === '800') && t.getBoundingClientRect().height >= 12 && !t.querySelector('tspan[data-loop]'));
    if (!heads.length) return;
    const t = heads[heads.length - 1];
    const node = [...t.childNodes].concat([...t.querySelectorAll('tspan')].flatMap((x) => [...x.childNodes])).filter((n) => n.nodeType === 3 && pick(n.textContent)).pop();
    if (!node) return;
    const w = pick(node.textContent), i = node.textContent.lastIndexOf(w);
    const after = node.splitText(i); after.splitText(w.length);
    const ts = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'); after.replaceWith(ts); ts.appendChild(after);
    const fill = t.getAttribute('fill') || (t.querySelector('tspan[fill]') || {}).getAttribute?.('fill') || '#1D120E';
    ts.dataset.loop = `${lum(fill) > 128 ? '#F4B48A' : '#C2380F'},${Math.max(1.6, t.getBoundingClientRect().height / (t.querySelectorAll('tspan[x]').length || 1) * .05).toFixed(1)}`;
  });
  const autoHtml = () => document.querySelectorAll('.head h2, .ph h2, h4, .bnr h3').forEach((h) => {
    if (h.querySelector('.lw') || h.closest('[data-noloop], nav, footer')) return;
    const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); let n, last = null; while ((n = walker.nextNode())) if (pick(n.textContent)) last = n;
    if (!last) return;
    const w = pick(last.textContent), i = last.textContent.lastIndexOf(w), mid = last.splitText(i); mid.splitText(w.length);
    const sp = document.createElement('span'); sp.className = 'lw'; mid.replaceWith(sp); sp.appendChild(mid);
    sp.insertAdjacentHTML('beforeend', `<svg aria-hidden="true" viewBox="34 22 250 138" preserveAspectRatio="none"><path d="${window.BV2.WLOOP}"/></svg>`);
  });
  const run = () => { autoHtml(); autoSvg(); window.BV2.drawLoops(document); document.querySelectorAll('[data-loop]').forEach((el) => { el.dataset.looped = 1; el.removeAttribute('data-loop'); }); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(run));
})();

/* v2 hero: the wordmark gets its loop */
(function () {
  const h = document.getElementById('title'); if (!h) return;
  h.style.position = 'relative'; h.style.display = 'inline-block';
  h.insertAdjacentHTML('beforeend', `<svg aria-hidden="true" viewBox="34 22 250 138" preserveAspectRatio="none" style="position:absolute;left:-9%;top:-30%;width:118%;height:150%;pointer-events:none;overflow:visible"><path d="${window.BV2.WLOOP}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`);
})();
/* review helper: ?only=<section id> shows just that section */
(function () { const o = new URLSearchParams(location.search).get('only'); if (!o) return; document.querySelectorAll('body > section, body > header').forEach((s) => { if (s.id !== o) s.style.display = 'none'; }); })();
