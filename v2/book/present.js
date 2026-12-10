/* Client presentation: the pieces broad.js does not draw. */
{
const B = window.BROAD, C = B.C, $ = (id) => document.getElementById(id);
const set = (id, h) => { const el = $(id); if (el) el.innerHTML = h; };
set('pc-mark', `<svg viewBox="0 0 180 180" role="img" aria-label="The Broad">${B.loopMark({ front: C.yellow, back: 'warm-dark', slot: C.lagoon }, C.yellow, 2.4)}</svg>`);
set('pc-lockup', B.lockup({ fill: C.paper, back: 'warm-dark' }));
set('pm-hero', B.mark({ front: C.paper, back: 'warm-dark', slot: C.lagoon }));
set('pm-word', B.lockup({ fill: C.ink }));
set('pm-studio', `<div class="lk">${B.lockup({ fill: C.ink, sub: 'Studio', slot: C.ink })}</div>`);
set('pm-studio2', `<div class="lk">${B.lockup({ fill: C.ink, sub: 'Studio' })}</div>`);
set('pf-lockup', B.lockup({ fill: C.paper, back: 'warm-dark' }));
}
