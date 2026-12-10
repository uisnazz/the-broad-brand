/* The Broad — single source for every mark, pattern, sticker and merch drawing.
   Used by the brand book in the browser and by scripts/export.mjs to write /assets SVGs.

   THE MARK: one strip of broadsheet, folded into a B.
   The strip runs up the stem, across the top, down, back along the waist, out again
   (the doubled waist IS "the fold" of a newspaper) and home along the base.
   Its four outer corners are folded over at 45°: dog-ears showing the reverse of the sheet. The two gaps the strip leaves are letterbox slots,
   a wide view out. The lower slot is lit laterite: the horizon. */
(function (g) {
  /* Harmattan & Lagoon: the dust-season sky over the lagoon city.
     Warm system (oxblood → laterite → harmattan → haze → bone) + one electric accent (lagoon). */
  const C = {
    ink: '#1D120E', oxblood: '#462E24', graphite: '#490B0C', lead: '#6B5D55', silver: '#CBC5BA', haze: '#F4B48A',
    mist: '#E9E2D8', paper: '#F7F1EA', white: '#FFFBF6', laterite: '#C2380F', harmattan: '#EF6A24', lagoon: '#A4BCD4', ember: '#490B0C',
    sceptre: '#490B0C', soil: '#462E24', java: '#1D120E', cerulean: '#A4BCD4', yellow: '#F3E5C2', linen: '#CBC5BA', grey: '#9C9A97', black: '#111111'
  };
  const FONT_DISPLAY = "Raleway, 'Helvetica Neue', Arial, sans-serif";
  const FONT_MONO = "Raleway, 'Helvetica Neue', Arial, sans-serif";

  /* Pieces in the order the strip travels. f = front (ink) or b = reverse (harmattan).
     ax/or = axis and origin the piece grows from when the mark folds itself in. */
  const PIECES = [
    ['M14 14H32V86H14Z', 'f', 'y', 'bottom'],            // stem, up
    ['M32 14H60V28H32Z', 'f', 'x', 'left'],              // top, right
    ['M60 14L72 26H60Z', 'b', 'y', 'top'],               // corner 1 folds over: dog-ear
    ['M58 26H72V40H58Z', 'f', 'y', 'top'],               // right, down
    ['M72 40L62 50V40Z', 'b', 'y', 'top'],               // corner 2 folds over
    ['M32 36H62V50H32Z', 'f', 'x', 'right'],             // waist, back to the stem
    ['M32 50H68V64H32Z', 'f', 'x', 'left'],              // waist, out again: the doubled fold
    ['M68 50L80 62H68Z', 'b', 'y', 'top'],               // corner 3 folds over
    ['M66 62H80V74H66Z', 'f', 'y', 'top'],               // right, down
    ['M80 74L68 86V74Z', 'b', 'y', 'top'],               // corner 4 folds over
    ['M32 72H68V86H32Z', 'f', 'x', 'right']              // base, home
  ];
  /* crease cuts for one-colour use: the two legs of each folded corner */
  const CREASES = ['M60 14V26H72', 'M62 50V40H72', 'M68 50V62H80', 'M68 86V74H80'];
  const SLOT_TOP = 'M32 28H58V36H32Z';
  const SLOT_LOW = 'M32 64H66V72H32Z';
  const OUTLINE = 'M14 14H60L72 26V40L62 50H68L80 62V74L68 86H14Z';

  let uid = 0;
  /* the reverse of the sheet: printed harmattan. 'warm' for light grounds, 'warm-dark' for dark. */
  const reverseGrad = (id, dark) => dark
    ? `<linearGradient id="${id}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBF4E4"/><stop offset=".55" stop-color="#D9CFBE"/><stop offset="1" stop-color="#9A9083"/></linearGradient>`
    : `<linearGradient id="${id}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2EFEA"/><stop offset=".55" stop-color="#B9B4AE"/><stop offset="1" stop-color="#76716B"/></linearGradient>`;
  /* v2: the B is softened. Every corner and fold carries a very slight round. */
  const RND = 1.4;

  /* glyph(): the mark's inner SVG on the 100 grid.
     front: ink colour · back: 'warm' | 'warm-dark' | colour · mono: one colour with crease cuts (cut = ground colour)
     slot / slotTop: fills for the counters (default empty) · anim: add classes for the fold-in */
  function glyph({ front = C.ink, back = 'warm', mono = false, cut = null, slot = null, slotTop = null, anim = false } = {}) {
    const id = `sv${uid++}`;
    let defs = '', bfill = back;
    if (!mono && back.startsWith('warm')) { defs = `<defs>${reverseGrad(id, back === 'warm-dark')}</defs>`; bfill = `url(#${id})`; }
    if (mono) bfill = front;
    const base = `<path class="base" d="${OUTLINE} ${SLOT_TOP} ${SLOT_LOW}" fill-rule="evenodd" fill="${front}" stroke="${front}" stroke-width="${RND}" stroke-linejoin="round"/>`;
    const pcs = anim
      ? PIECES.map(([d, face, ax, or], i) => `<path class="pc ${ax}" style="--o:${i};transform-origin:${or === 'left' ? 'left center' : or === 'right' ? 'right center' : or === 'top' ? 'center top' : 'center bottom'}" d="${d}" fill="${face === 'f' ? front : bfill}"/>`).join('')
      : '';
    const flaps = mono ? '' : PIECES.filter((p) => p[1] === 'b').map(([d]) => `<path class="flap" d="${d}" fill="${bfill}" stroke="${bfill}" stroke-width="${RND}" stroke-linejoin="round"/>`).join('');
    const creases = mono && cut ? CREASES.map((c) => `<path d="${c}" stroke="${cut}" stroke-width="1.8" fill="none" stroke-linejoin="miter"/>`).join('') : '';
    const sT = slotTop ? `<path class="slot slot-t" d="${SLOT_TOP}" fill="${slotTop}" stroke="${slotTop}" stroke-width="${RND}" stroke-linejoin="round"/>` : '';
    const sL = slot ? `<path class="slot slot-l" d="${SLOT_LOW}" fill="${slot}" stroke="${slot}" stroke-width="${RND}" stroke-linejoin="round"/>` : '';
    return anim ? `${defs}<g class="pieces">${pcs}</g><g class="settled">${base}${flaps}</g>${sT}${sL}` : `${defs}${base}${flaps}${creases}${sT}${sL}`;
  }

  function mark({ size = null, title = 'The Broad', ...o } = {}) {
    const wh = size ? ` width="${size}" height="${size}"` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 0 100 100"${wh} role="img" aria-label="${title}"><title>${title}</title>${glyph(o)}</svg>`;
  }
  /* placed mark inside another SVG */
  const pm = (front, x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">${glyph({ front, ...o })}</g>`;
  const pathMark = (front, x, y, s, slotColor) => pm(front, x, y, s, { slot: slotColor === front ? null : null });

  /* Avatar: the mark on a field, lower slot lit, harmattan folds. */
  /* v2: the pen loop. WLOOP circles the wordmark (300×180 box), BLOOP circles the B (180×180 box). */
  const WLOOP = 'M78 58 C118 22 232 24 258 70 C284 116 214 156 150 158 C84 160 34 132 44 94 C52 62 104 44 168 42';
  const BLOOP = 'M52 50 C82 20 150 24 158 78 C166 130 118 162 84 156 C44 150 20 120 28 86 C34 58 70 38 116 38';
  const loopMark = (o = {}, loop = o.front || C.ink, lw = 3) => `<path d="${BLOOP}" fill="none" stroke="${loop}" stroke-width="${lw}" stroke-linecap="round"/><g transform="translate(49.7 46.5) scale(.9)">${glyph(o)}</g>`;

  /* Avatar: the B in its loop on a field, lower slot lit. */
  function avatar({ bg = C.ink, fg = C.paper, back = null, slot = C.lagoon, round = false, loop = null } = {}) {
    const r = round ? 50 : 0;
    const bk = back || (bg === C.ink || bg === C.graphite || bg === C.oxblood ? 'warm-dark' : 'warm');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="The Broad avatar"><rect width="100" height="100" rx="${r}" fill="${bg}"/><g transform="translate(4 4) scale(.511)">${loopMark({ front: fg, back: bk, slot }, loop || fg, 3.2)}</g></svg>`;
  }

  /* Lockups (text set in Raleway; outline before sending to print). */
  function lockup({ kind = 'horizontal', fill = C.ink, sub = '', subWeight = 500, back = null, slot = C.lagoon, loop = null } = {}) {
    const bk = back || (fill === C.ink ? 'warm' : 'warm-dark');
    const lc = loop || fill;
    const t = (x, y, s, w, txt, anchor = 'start', ls = -0.02) =>
      `<text x="${x}" y="${y}" font-family="${FONT_DISPLAY}" font-weight="${w}" font-size="${s}" letter-spacing="${ls * s}" fill="${fill}" text-anchor="${anchor}" style="font-variant-numeric:lining-nums">${txt}</text>`;
    const word = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${WLOOP}" fill="none" stroke="${lc}" stroke-width="${1.5 / s}" stroke-linecap="round"/>${t(158, 110, 38, 700, 'The Broad', 'middle', -.015)}</g>`;
    if (kind === 'stacked') {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 ${sub ? 214 : 188}" role="img" aria-label="The Broad ${sub}"><g transform="translate(67 0) scale(.48)">${loopMark({ front: fill, back: bk, slot }, lc, 3.4)}</g>${word(-2, 70, .7)}${sub ? t(110, 206, 22, subWeight, sub.toLowerCase(), 'middle', 0) : ''}</svg>`;
    }
    if (kind === 'masthead') {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 120" role="img" aria-label="The Broad masthead"><line x1="0" y1="6" x2="640" y2="6" stroke="${fill}" stroke-width="3"/><line x1="0" y1="12" x2="640" y2="12" stroke="${fill}" stroke-width="1"/>${word(205, -12, .72)}<line x1="0" y1="114" x2="640" y2="114" stroke="${fill}" stroke-width="1"/></svg>`;
    }
    const w = sub ? 330 : 186;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 100" role="img" aria-label="The Broad ${sub}">${word(-21, -12, .68)}${sub ? `<line x1="188" y1="30" x2="188" y2="72" stroke="${fill}" stroke-width="1.6" opacity=".7"/>${t(202, 62, 26, subWeight, sub.toLowerCase(), 'start', -.005)}` : ''}</svg>`;
  }

  /* Endorsement tag for client and housed projects. */
  function endorse({ fg = C.ink, bg = 'none', line = C.ink } = {}) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 44" role="img" aria-label="A Broad Studio project"><rect x="1" y="1" width="258" height="42" rx="21" fill="${bg}" stroke="${line}" stroke-width="1.5"/>${pm(fg, 13, 8.5, .27, { mono: true })}<text x="46" y="28" font-family="${FONT_DISPLAY}" font-weight="600" font-size="15" fill="${fg}">A Broad Studio project</text></svg>`;
  }

  /* ── COLUMNS ─────────────────────────────────────────────── */
  const COLUMNS = [
    { id: 'tollgate', no: '01', name: 'Toll Gate', cadence: 'Bi-weekly', line: "Who built the walls, and who's getting through.", motif: 'Barrier' },
    { id: 'ideas', no: '02', name: 'Fictional Ideas', cadence: 'Monthly', line: 'Ideas are scarce. Not here.', motif: 'Blueprint' },
    { id: 'salt', no: '03', name: 'Salt', cadence: 'Monthly', line: 'The known and the unseen.', motif: 'Crystal' },
    { id: 'rant', no: '04', name: 'The Rant', cadence: 'Bi-weekly', line: 'A monologue from a place of conviction.', motif: 'Waveform' },
    { id: 'weekly', no: '05', name: 'The Broad Weekly', cadence: 'Weekly', line: 'The week, on one page.', motif: 'Halftone' }
  ];

  /* ── PATTERNS: every motif is built from the mark's two parts —
     the FOLD (a half-square triangle) and the SLOT (a letterbox bar).
     Half-square triangles are also the root unit of adire, aso-oke and kente geometry. ── */
  const tri = (x, y, s, r, c) => {
    const pts = [[[x, y], [x + s, y], [x, y + s]], [[x + s, y], [x + s, y + s], [x, y]], [[x + s, y + s], [x, y + s], [x + s, y]], [[x, y + s], [x, y], [x + s, y + s]]][r];
    return `<path d="M${pts.map((p) => p.join(' ')).join('L')}Z" fill="${c}"/>`;
  };
  const PAT = {
    weave: (c) => ({ w: 40, h: 40, d: tri(0, 0, 20, 0, c) + tri(20, 0, 20, 1, c) + tri(0, 20, 20, 3, c) + tri(20, 20, 20, 2, c) }),
    chevron: (c) => ({ w: 40, h: 28, d: tri(0, 0, 20, 2, c) + tri(20, 0, 20, 3, c) + `<rect x="0" y="22" width="40" height="3" fill="${c}"/>` }),
    tollgate: (c) => ({ w: 48, h: 48, d: `<rect x="0" y="0" width="6" height="48" fill="${c}"/><rect x="12" y="10" width="34" height="8" rx="4" fill="${c}"/>` + tri(12, 26, 16, 1, c) + tri(30, 26, 16, 1, c) }),
    ideas: (c) => ({ w: 40, h: 40, d: `<path d="M0 .5H40M.5 0V40" stroke="${c}" stroke-width="1" opacity=".45"/><path d="M20 15v10M15 20h10" stroke="${c}" stroke-width="1.5"/>` }),
    salt: (c) => ({ w: 40, h: 40, d: tri(10, 10, 10, 2, c) + tri(20, 10, 10, 3, c) + tri(10, 20, 10, 1, c) + tri(20, 20, 10, 0, c) + `<circle cx="0" cy="0" r="1.6" fill="${c}"/><circle cx="40" cy="0" r="1.6" fill="${c}"/><circle cx="0" cy="40" r="1.6" fill="${c}"/><circle cx="40" cy="40" r="1.6" fill="${c}"/>` }),
    rant: (c) => ({ w: 48, h: 40, d: [6, 14, 26, 18, 34, 10, 22, 30].map((h, i) => `<rect x="${i * 6 + 1.5}" y="${20 - h / 2}" width="3" height="${h}" rx="1.5" fill="${c}"/>`).join('') }),
    weekly: (c) => ({ w: 12, h: 12, d: `<circle cx="6" cy="6" r="2.6" fill="${c}"/>` }),
    rule: (c) => ({ w: 120, h: 24, d: `<path d="M0 .5H120" stroke="${c}" stroke-width="1"/><path d="M60 0V24" stroke="${c}" stroke-width=".6" opacity=".5"/><rect x="54" y="-2" width="12" height="5" rx="2.5" fill="${c}"/>` })
  };
  const PATTERN_INFO = {
    weave: ['Fold weave', 'Master motif. Four fold triangles turned around a point: the pinwheel of adire and aso-oke, cut from the corner of the mark.'],
    chevron: ['Fold chevron', 'Master motif. Fold triangles in a row, each band closed with a rule. Use it for borders, spines and merch tape.'],
    tollgate: ['Barrier', 'Toll Gate. A gate post, a lowered slot and the folds of the barrier arm.'],
    ideas: ['Blueprint', 'Fictional Ideas. A drafting grid with a plus at every node: something to build.'],
    salt: ['Crystal', 'Salt. Four fold triangles meet as a salt crystal, seen from the corner.'],
    rant: ['Waveform', 'The Rant. Vertical slots at different lengths: a voice held at volume.'],
    weekly: ['Halftone', 'The Broad Weekly. Newsprint dot, the oldest image technology in the press.'],
    rule: ['Broadsheet rule', 'Divider. A column rule with a slot where the gutter crosses.']
  };

  function pattern(id, { color = C.ink, bg = 'none', w = 400, h = 240, scale = 1 } = {}) {
    const p = PAT[id](color);
    const pid = `p-${id}-${uid++}`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="${pid}" width="${p.w}" height="${p.h}" patternUnits="userSpaceOnUse" patternTransform="scale(${scale})">${p.d}</pattern></defs>${bg !== 'none' ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ''}<rect width="${w}" height="${h}" fill="url(#${pid})"/></svg>`;
  }

  /* Column lockup: mark, black tag (the Soli label), number, cadence. */
  function columnLockup(col, { dark = false } = {}) {
    const fg = dark ? C.paper : C.ink, tagBg = dark ? C.paper : C.ink, tagFg = dark ? C.ink : C.paper;
    const name = col.name.toUpperCase();
    const tw = 22 + name.length * 13.6;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 96" role="img" aria-label="${col.name}, a column of The Broad">${pm(fg, 0, 6, .4, { back: dark ? 'warm-dark' : 'warm' })}<rect x="48" y="10" width="${tw}" height="32" fill="${tagBg}"/><text x="59" y="33" font-family="${FONT_DISPLAY}" font-weight="800" font-size="19" letter-spacing="1" fill="${tagFg}">${name}</text><rect x="${54 + tw}" y="21" width="26" height="10" rx="5" fill="${C.lagoon}"/><text x="48" y="66" font-family="${FONT_MONO}" font-size="11" fill="${fg}">THE BROAD · NO. ${col.no} · ${col.cadence.toUpperCase()}</text><text x="48" y="86" font-family="${FONT_DISPLAY}" font-style="italic" font-weight="500" font-size="13" fill="${fg}" opacity=".75">${col.line}</text></svg>`;
  }

  /* ── STICKERS ───────────────────────────────────────────── */
  const D = `font-family="${FONT_DISPLAY}"`, M = `font-family="${FONT_MONO}"`;
  const SV = `<linearGradient id="svs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB27A"/><stop offset=".55" stop-color="#EF6A24"/><stop offset="1" stop-color="#C2380F"/></linearGradient>`;
  const nest = (svg, x, y, w, h) => svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
  const STICKERS = {
    'mark-round': () => `<circle cx="100" cy="100" r="96" fill="${C.ink}"/>${pm(C.paper, 52, 50, 1, { back: 'warm-dark', slot: C.lagoon })}`,
    'broad-view-seal': () => `<defs><path id="ring" d="M100 100m-70 0a70 70 0 1 1 140 0a70 70 0 1 1-140 0"/></defs><circle cx="100" cy="100" r="96" fill="${C.paper}" stroke="${C.ink}" stroke-width="3"/><text ${D} font-weight="800" font-size="15" letter-spacing="2"  fill="${C.ink}"><textPath href="#ring" textLength="436" lengthAdjust="spacing">A BROAD VIEW · FROM LAGOS · TO THE WORLD ·</textPath></text>${pm(C.ink, 71.8, 70, .6, { slot: C.lagoon })}`,
    'toll-gate': () => `<defs><pattern id="hz" width="16" height="18" patternUnits="userSpaceOnUse"><path d="M0 18L16 0" stroke="${C.harmattan}" stroke-width="5"/></pattern></defs><rect x="4" y="40" width="192" height="120" fill="${C.ink}"/><rect x="4" y="40" width="192" height="16" fill="url(#hz)"/>${nest(pattern('tollgate', { color: C.harmattan, bg: C.ink, w: 192, h: 26, scale: .55 }), 4, 134, 192, 26)}<text x="18" y="94" ${D} font-weight="800" font-size="29" letter-spacing="-0.5" fill="${C.paper}">TOLL GATE</text><text x="19" y="118" ${D} font-weight="500" font-style="italic" font-size="13" fill="${C.silver}">Who built the walls?</text>`,
    'ideas-scarce': () => `<rect x="4" y="62" width="192" height="76" rx="38" fill="${C.harmattan}"/><text x="100" y="96" ${D} font-weight="800" font-size="19" fill="${C.ink}" text-anchor="middle">Ideas are scarce.</text><text x="100" y="120" ${D} font-weight="800" font-size="19" fill="${C.paper}" text-anchor="middle">Not here.</text>`,
    'salt': () => `<defs><clipPath id="sltc"><path d="M100 8L192 100L100 192L8 100Z"/></clipPath></defs><path d="M100 8L192 100L100 192L8 100Z" fill="${C.paper}"/><g clip-path="url(#sltc)">${nest(pattern('salt', { color: C.haze, w: 200, h: 200, scale: .8 }), 0, 0, 200, 200)}</g><path d="M100 8L192 100L100 192L8 100Z" fill="none" stroke="${C.ink}" stroke-width="3"/><rect x="40" y="76" width="120" height="64" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.2"/><text x="100" y="112" ${D} font-weight="800" font-size="34" fill="${C.ink}" text-anchor="middle">SALT</text><rect x="86" y="120" width="28" height="6" rx="3" fill="${C.lagoon}"/><text x="100" y="136" ${M} font-size="7" letter-spacing="1" fill="${C.lead}" text-anchor="middle">KNOWN · UNSEEN</text>`,
    'rant': () => `<rect x="4" y="30" width="192" height="140" rx="22" fill="${C.harmattan}"/>${[10, 22, 38, 26, 48, 16, 34, 44, 20, 30, 12].map((h, i) => `<rect x="${30 + i * 13}" y="${86 - h / 2}" width="6" height="${h}" rx="3" fill="${C.ink}"/>`).join('')}<text x="100" y="146" ${D} font-weight="800" font-size="30" fill="${C.ink}" text-anchor="middle">THE RANT</text>`,
    'weekly-stamp': () => `<rect x="10" y="10" width="180" height="180" fill="${C.paper}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="2 5"/>${nest(pattern('weekly', { color: C.haze, w: 152, h: 152, scale: .8 }), 24, 24, 152, 152)}<rect x="24" y="24" width="152" height="152" fill="none" stroke="${C.ink}" stroke-width="2"/><rect x="36" y="56" width="128" height="110" fill="${C.paper}"/><text x="100" y="74" ${M} font-size="10" fill="${C.ink}" text-anchor="middle">VOL. 01 · NO. 001</text><text x="100" y="108" ${D} font-weight="800" font-size="25" fill="${C.ink}" text-anchor="middle">THE BROAD</text><text x="100" y="134" ${D} font-weight="800" font-size="25" fill="${C.laterite}" text-anchor="middle">WEEKLY</text><text x="100" y="156" ${M} font-size="9" fill="${C.ink}" text-anchor="middle">ONE PAGE · EVERY WEEK</text>`,
    'coordinates': () => `<rect x="4" y="58" width="192" height="84" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"/><rect x="4" y="58" width="56" height="84" fill="${C.ink}"/>${pm(C.paper, 14.5, 76, .4, { back: 'warm-dark', slot: C.lagoon })}<text x="72" y="86" ${M} font-size="12" fill="${C.ink}">6.5244° N</text><text x="72" y="104" ${M} font-size="12" fill="${C.ink}">3.3792° E</text><text x="72" y="120" ${D} font-weight="700" font-size="10" fill="${C.lead}">LAGOS, FIRST.</text>${nest(pattern('chevron', { color: C.harmattan, w: 192, h: 14, scale: .5 }), 4, 127, 192, 14)}`,
    'parens': () => `<rect x="4" y="34" width="192" height="132" rx="10" fill="${C.ink}"/>${nest(pattern('weekly', { color: '#3A2A22', w: 184, h: 124 }), 8, 38, 184, 124)}<text x="100" y="74" ${D} font-weight="400" font-size="20" fill="${C.lead}" text-anchor="middle">(read)</text><rect x="42" y="84" width="116" height="34" fill="${C.harmattan}"/><text x="100" y="109" ${D} font-weight="800" font-size="27" fill="${C.ink}" text-anchor="middle">(watch)</text><text x="100" y="146" ${D} font-weight="400" font-size="20" fill="${C.lead}" text-anchor="middle">(think)</text>`,
    'folded-corner': () => `<defs>${SV}</defs><path d="M10 10H150L190 50V190H10Z" fill="${C.ink}" stroke="${C.ink}" stroke-width="2"/><path d="M150 10V50H190Z" fill="url(#svs)"/>${pm(C.paper, 34, 46, 1.05, { back: 'warm-dark', slot: C.lagoon })}`
  };
  function sticker(id) {
    const f = `sk${uid++}`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -14 228 228" role="img" aria-label="${id} sticker"><defs><filter id="${f}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="6" result="m"/><feGaussianBlur in="m" stdDeviation="2.5" result="b"/><feComponentTransfer in="b" result="d"><feFuncA type="linear" slope="40" intercept="-19.5"/></feComponentTransfer><feFlood flood-color="#FFFFFF"/><feComposite in2="d" operator="in" result="w"/><feDropShadow in="w" dx="0" dy="2" stdDeviation="1.6" flood-color="#170E0A" flood-opacity=".22" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#${f})">${STICKERS[id]()}</g></svg>`;
  }

  /* ── ILLUSTRATIONS ─────────────────────────────────────────
     Cut-paper style, drawn from the mark's grammar: flat bone/ink sheets, 45° folds that
     show the harmattan reverse, letterbox slots for windows and openings, one lagoon accent.
     240×240 artboards. illo(id) for the web; illo(id, {sticker:true}) adds the die-cut border. */
  const W = (id, x1, y1, x2, y2, a, b) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const fold = (x, y, s, r) => tri(x, y, s, r, 'url(#rev)');
  const REV = W('rev', 0, 0, 1, 1, '#F7A066', '#C2380F');
  const ILLOS = {
    horizon: ['Horizon', 'Dust light over the water. The broad view itself.', () => `<defs>${W('sky', 0, 0, 0, 1, '#F4B48A', '#EF6A24')}${W('lag', 0, 0, 0, 1, '#A4BCD4', '#5E7894')}</defs>
      <rect x="20" y="20" width="200" height="200" rx="100" fill="url(#sky)"/>
      <path d="M20 128H220A100 100 0 0 1 20 128Z" fill="url(#lag)"/><rect x="40" y="128" width="160" height="6" rx="3" fill="${C.paper}"/>
      ${[0, 1, 2].map((i) => `<rect x="${70 + i * 30}" y="${150 + i * 14}" width="${60 - i * 14}" height="4" rx="2" fill="#7f90ff"/>`).join('')}`],
    tollgate: ['Toll gate', 'The barrier: a post, a booth and a lowered arm. Toll Gate’s spot art.', () => `<defs>${REV}</defs>
      <rect x="28" y="196" width="184" height="10" fill="${C.ink}"/><rect x="34" y="96" width="56" height="100" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>
      <path d="M26 96H98L90 80H34Z" fill="${C.ink}"/><rect x="44" y="112" width="36" height="10" rx="5" fill="${C.lagoon}"/><rect x="44" y="130" width="36" height="4" fill="${C.ink}"/>
      <rect x="96" y="118" width="14" height="78" fill="${C.ink}"/>
      <g transform="rotate(-14 103 124)"><rect x="103" y="117" width="112" height="14" fill="${C.harmattan}"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${112 + i * 22} 117h10l-8 14h-10z" fill="${C.ink}"/>`).join('')}</g>
      <circle cx="103" cy="124" r="9" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>`],
    danfo: ['Danfo', 'The Lagos bus. Windows are slots; the corner is a fold.', () => `<defs>${REV}</defs>
      <path d="M24 92H196L216 132V176H24Z" fill="${C.harmattan}"/><path d="M196 92L216 132H196Z" fill="url(#rev)"/>
      <rect x="24" y="140" width="192" height="6" fill="${C.ink}"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="${36 + i * 38}" y="104" width="30" height="24" rx="3" fill="${C.ink}"/>`).join('')}
      <rect x="190" y="104" width="12" height="24" rx="2" fill="${C.lagoon}"/>
      <circle cx="66" cy="178" r="16" fill="${C.ink}"/><circle cx="66" cy="178" r="6" fill="${C.paper}"/><circle cx="176" cy="178" r="16" fill="${C.ink}"/><circle cx="176" cy="178" r="6" fill="${C.paper}"/>
      <rect x="30" y="80" width="120" height="12" fill="${C.ink}"/><text x="38" y="164" font-family="${FONT_DISPLAY}" font-weight="800" font-size="11" fill="${C.ink}">CMS · OSHODI</text>`],
    salt: ['Salt crystal', 'A cube of salt from the corner: three faces, one lit. Salt’s spot art.', () => `
      <path d="M120 30L196 74V162L120 206L44 162V74Z" fill="${C.ink}"/><path d="M120 30L196 74L120 118L44 74Z" fill="${C.paper}"/>
      <path d="M44 74L120 118V206L44 162Z" fill="${C.haze}"/><path d="M196 74L120 118V206L196 162Z" fill="${C.harmattan}"/>
      <path d="M82 52L158 96M158 52L82 96" stroke="${C.ink}" stroke-width="2" opacity=".25"/><circle cx="120" cy="74" r="6" fill="${C.lagoon}"/>
      <rect x="140" y="140" width="40" height="8" rx="4" fill="${C.ink}" transform="rotate(-30 160 144)"/>`],
    plane: ['Paper plane', 'A broadsheet folded into flight. Fictional Ideas: something that could be built.', () => `<defs>${REV}</defs>
      <path d="M26 132L214 40L120 204Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M214 40L102 150L120 204Z" fill="url(#rev)" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M26 132L102 150L214 40" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="${60 + i * 6}" y="${118 - i * 10}" width="${44 - i * 8}" height="3" rx="1.5" fill="${C.lead}" transform="rotate(-26 80 110)"/>`).join('')}
      <path d="M30 186C60 176 74 200 104 190" fill="none" stroke="${C.lagoon}" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12"/>`],
    mic: ['Microphone', 'The Rant: a voice held at volume. The grille is made of slots.', () => `
      <rect x="86" y="30" width="68" height="110" rx="34" fill="${C.ink}"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="98" y="${48 + i * 14}" width="44" height="6" rx="3" fill="${i === 2 ? C.lagoon : '#5a4a42'}"/>`).join('')}
      <path d="M70 112A50 50 0 0 0 170 112" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/><rect x="114" y="160" width="12" height="30" fill="${C.ink}"/><rect x="84" y="190" width="72" height="12" rx="6" fill="${C.ink}"/>
      ${[[40, 70, 30], [26, 96, 52], [40, 128, 22], [184, 64, 40], [204, 96, 60], [184, 132, 28]].map(([x, y, h]) => `<rect x="${x - 4}" y="${y - h / 2 + 10}" width="8" height="${h}" rx="4" fill="${C.harmattan}"/>`).join('')}`],
    paper: ['The Weekly', 'The broadsheet, folded once: above the fold and below it.', () => `<defs>${REV}</defs>
      <path d="M44 40H196V200H44Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/><path d="M44 120H196" stroke="${C.ink}" stroke-width="4"/>
      <path d="M196 40L196 74L164 40Z" fill="url(#rev)" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <text x="58" y="66" font-family="${FONT_DISPLAY}" font-weight="800" font-size="17" fill="${C.ink}">THE BROAD</text>
      <rect x="58" y="76" width="66" height="36" fill="${C.harmattan}"/><circle cx="91" cy="94" r="10" fill="${C.paper}"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="132" y="${80 + i * 9}" width="${48 - (i % 2) * 10}" height="4" fill="${C.lead}"/>`).join('')}
      ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="58" y="${134 + i * 10}" width="${i % 3 === 2 ? 80 : 124}" height="4" fill="${C.lead}" opacity=".6"/>`).join('')}<rect x="58" y="188" width="30" height="6" rx="3" fill="${C.lagoon}"/>`],
    passport: ['Passport', 'The document Toll Gate keeps coming back to.', () => `
      <rect x="60" y="34" width="120" height="172" rx="8" fill="${C.oxblood}"/><rect x="60" y="34" width="12" height="172" fill="#1a0804"/>
      <circle cx="126" cy="104" r="26" fill="none" stroke="${C.haze}" stroke-width="3"/><path d="M100 104H152M126 78C112 92 112 116 126 130M126 78C140 92 140 116 126 130" fill="none" stroke="${C.haze}" stroke-width="2"/>
      <text x="126" y="150" font-family="${FONT_DISPLAY}" font-weight="800" font-size="12" letter-spacing="2" fill="${C.haze}" text-anchor="middle">PASSPORT</text>
      <g transform="rotate(-12 150 182)"><rect x="108" y="166" width="84" height="32" rx="4" fill="${C.lagoon}"/><rect x="112" y="170" width="76" height="24" rx="2" fill="none" stroke="#DCE4EC" stroke-width="1.2" stroke-dasharray="3 2"/><text x="150" y="186" font-family="${FONT_MONO}" font-size="10" letter-spacing="1" fill="${C.paper}" text-anchor="middle">ENTRY · 04</text></g>`],
    bridge: ['Third Mainland', 'The long bridge over the lagoon. A broad view, literally.', () => `<defs>${W('lg2', 0, 0, 0, 1, '#A4BCD4', '#5E7894')}${W('sk2', 0, 0, 0, 1, '#F7F1EA', '#F4B48A')}</defs>
      <rect x="20" y="40" width="200" height="160" rx="12" fill="url(#sk2)"/><circle cx="168" cy="86" r="20" fill="${C.harmattan}"/>
      <rect x="20" y="138" width="200" height="62" fill="url(#lg2)"/><rect x="20" y="118" width="200" height="10" fill="${C.ink}"/>
      ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${30 + i * 28}" y="128" width="6" height="34" fill="${C.ink}"/>`).join('')}
      ${[0, 1, 2].map((i) => `<rect x="${60 + i * 40}" y="${170 + i * 8}" width="${50 - i * 10}" height="4" rx="2" fill="#8b9bff"/>`).join('')}
      <rect x="20" y="40" width="200" height="160" rx="12" fill="none" stroke="${C.ink}" stroke-width="4"/>`],
    hand: ['Hand-raised', 'A question from the floor. For Pitch a story and contributor calls.', () => `
      <path d="M96 210V120L84 70C82 62 92 58 96 66L106 104V46C106 36 120 36 120 46V100V36C120 26 134 26 134 36V100V44C134 34 148 34 148 44V104V60C148 50 162 50 162 60V140C162 180 146 210 120 210Z" fill="${C.harmattan}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="96" y="188" width="66" height="8" rx="4" fill="${C.ink}"/><rect x="104" y="150" width="46" height="10" rx="5" fill="${C.lagoon}"/>`]
  };
  function illo(id, { sticker = false } = {}) {
    const [, , draw] = ILLOS[id];
    const f = `die${uid++}`;
    const filt = sticker ? `<filter id="${f}" x="-18%" y="-18%" width="136%" height="136%"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/><feComponentTransfer in="b" result="d"><feFuncA type="linear" slope="16" intercept="-1.4"/></feComponentTransfer><feFlood flood-color="#FFFFFF"/><feComposite in2="d" operator="in" result="w"/><feDropShadow in="w" dx="0" dy="3" stdDeviation="4" flood-color="#170E0A" flood-opacity=".25" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="${ILLOS[id][0]} illustration">${filt ? `<defs>${filt}</defs>` : ''}<g${sticker ? ` filter="url(#${f})"` : ''}>${draw()}</g></svg>`;
  }

  g.BROAD = { WLOOP, BLOOP, loopMark, ILLOS, illo, C, PIECES, CREASES, SLOT_TOP, SLOT_LOW, OUTLINE, glyph, mark, pm, pathMark, avatar, lockup, endorse, COLUMNS, PATTERN_INFO, pattern, columnLockup, STICKERS, sticker };
})(typeof window !== 'undefined' ? window : globalThis);
