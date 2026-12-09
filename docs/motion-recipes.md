# Motion recipes

**Principle: things fold, nothing bounces.**
- **Curve.** All motion uses one decelerating curve: `cubic-bezier(.2,.7,.1,1)` (GSAP: `"power3.out"` is close; the exact curve is below).
- **Exits** run about a third faster than entrances.
- **Reduced motion.** With `prefers-reduced-motion`, everything renders as its final frame.

The geometry comes from `brandbook/marks.js` (`PIECES`, `SLOT_LOW`, `OUTLINE`). The CSS version runs live in the brand book (`broad.css`, search for `.fold`). Below are the same moves for:
- **GSAP**: for the website;
- **Remotion**: for video, frame-accurate at 30/60fps.

| Move | Duration | Notes |
|---|---|---|
| Horizon draw | 2600ms total | scaleX 0 → 1 by 28%, hold, collapse into the slot |
| Fold-in | 260ms per piece, 85ms stagger, starts at 550ms | 11 pieces in strip order; each grows from the edge it is folded from |
| Settle | at 1720ms | swap the pieces for the one-piece silhouette, so there are no anti-aliasing seams |
| Slot open | 600ms at 1950ms | scaleX from the left |
| Wordmark blur-in | 800ms, 55ms per letter, at 2200ms | blur 10px → 0, y .15em → 0 |
| Parenthetical roller | 2200ms per word | (culture) (society) (geopolitics) (philosophy) |
| Grid draw | 1400ms lines, 500ms marks | marks land where lines cross |
| Lower third | slot 600ms, name wipe 700ms (+200ms), role 500ms (+500ms) | |

---

## 1. Fold-in (GSAP)

```html
<svg id="sting" viewBox="-3 0 100 100"><!-- output of BROAD.glyph({ anim:true, front:'#170E0A', back:'warm', slot:'#2E46FF' }) --></svg>
<h1 id="word">The Broad</h1>
```
```js
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
gsap.registerPlugin(CustomEase);
CustomEase.create("broad", "M0,0 C0.2,0.7 0.1,1 1,1");

export function foldIn(svg, word) {
  const mm = gsap.matchMedia();
  mm.add({ reduce: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
    const pcs = svg.querySelectorAll(".pieces .pc");
    if (conditions.reduce) { gsap.set(svg.querySelector(".pieces"), { opacity: 0 }); return; }

    const tl = gsap.timeline({ defaults: { ease: "broad" } });
    tl.fromTo(svg.querySelector(".hz"), { scaleX: 0, transformOrigin: "50% 50%" }, { scaleX: 1, duration: .73 })
      .to(svg.querySelector(".hz"), { scaleX: .035, opacity: 0, duration: .78 }, 1.82)
      // each piece carries data in its class: .x grows horizontally, .y vertically; transform-origin is set per piece
      .from(pcs, {
        scaleX: (i, el) => el.classList.contains("x") ? 0 : 1,
        scaleY: (i, el) => el.classList.contains("y") ? 0 : 1,
        duration: .26, stagger: .085, transformBox: "fill-box"
      }, .55)
      .set(svg.querySelector(".settled"), { opacity: 1 }, 1.72)
      .set(svg.querySelector(".pieces"), { opacity: 0 }, 1.74)
      .from(svg.querySelector(".slot-l"), { scaleX: 0, transformOrigin: "0% 50%", transformBox: "fill-box", duration: .6 }, 1.95);

    // wordmark: wrap letters first (see blur-in below)
    tl.from(word.querySelectorAll(".w span"), { opacity: 0, filter: "blur(10px)", y: "0.15em", duration: .8, stagger: .055 }, 2.2);
    return () => tl.kill();
  });
}
```

## 2. Fold-in (Remotion)

```tsx
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { PIECES, SLOT_LOW, OUTLINE } from "./marks"; // ESM copy of brandbook/marks.js geometry

const ease = Easing.bezier(.2, .7, .1, 1);
const at = (f: number, fps: number, startMs: number, durMs: number) =>
  interpolate(f, [startMs / 1000 * fps, (startMs + durMs) / 1000 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

export const FoldIn: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const hz = f < 1.82 * fps ? at(f, fps, 0, 730) : 1 - at(f, fps, 1820, 780) * .965;
  const settled = f >= 1.72 * fps;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(22% 30% at 64% 40%,#FFF3E2,#FFE1BE 30%,transparent 70%),linear-gradient(#C2380F,#7E1F08 60%,#2A0D07)" }}>
      <svg viewBox="-3 0 100 100" style={{ width: "34%", margin: "auto", overflow: "visible" }}>
        <rect x={-400} y={66.5} width={900} height={3} fill="#2E46FF"
          style={{ transformBox: "fill-box", transformOrigin: "center", transform: `scaleX(${hz})`, opacity: f > 2.6 * fps ? 0 : 1 }} />
        {!settled && PIECES.map(([d, side, axis, origin], i) => {
          const p = at(f, fps, 550 + i * 85, 260);
          const t = axis === "x" ? `scaleX(${p})` : `scaleY(${p})`;
          return <path key={i} d={d} fill={side === "f" ? "#170E0A" : "#D9481A"}
            style={{ transformBox: "fill-box", transformOrigin: origin, transform: t }} />;
        })}
        {settled && <path d={OUTLINE} fill="#170E0A" />}{/* + flaps, as in glyph() */}
        <path d={SLOT_LOW} fill="#2E46FF"
          style={{ transformBox: "fill-box", transformOrigin: "left center", transform: `scaleX(${at(f, fps, 1950, 600)})` }} />
      </svg>
    </AbsoluteFill>
  );
};
// <Composition id="FoldIn" component={FoldIn} durationInFrames={120} fps={30} width={1920} height={1080} />
```
Render it as a 4s sting: `npx remotion render FoldIn out/fold-in.mp4`. For a transparent sting over footage, render ProRes 4444 with `--codec=prores --prores-profile=4444`.

## 3. Blur-in per letter

```js
let i = 0;
el.innerHTML = el.textContent.split(" ").map(w =>
  `<span class="w">${[...w].map(c => `<span style="--i:${i++}">${c}</span>`).join("")}</span>`).join(" ");
```
```css
.w{display:inline-block;white-space:nowrap}
.w span{display:inline-block;animation:blurIn .8s cubic-bezier(.2,.7,.1,1) both;animation-delay:calc(var(--i) * 55ms)}
@keyframes blurIn{from{opacity:0;filter:blur(10px);transform:translateY(.15em)}}
@media (prefers-reduced-motion:reduce){.w span{animation:none}}
```
Wrap each word in `.w` so a narrow screen never breaks "The B / road".

## 4. Parenthetical roller

```html
<ul class="roll"><li>(culture)</li><li>(society)</li><li>(geopolitics)</li><li>(philosophy)</li></ul>
```
```css
.roll{height:3.6em;overflow:hidden;transition:transform .7s cubic-bezier(.2,.7,.1,1)}
.roll li{height:1.2em;opacity:.25;filter:blur(1.5px);transition:opacity .5s,filter .5s}
.roll li.on{opacity:1;filter:none}
```
```js
const li = [...ul.children]; let i = 0;
const step = () => { li.forEach((l, k) => l.classList.toggle("on", k === i));
  ul.style.transform = `translateY(${(1 - i) * 1.2}em)`; i = (i + 1) % li.length; };
step(); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(step, 2200);
```
In GSAP, use `gsap.to(ul, { y: () => ..., repeat: -1, repeatRefresh: true, delay: 2.2 })`. In Remotion, `Math.floor(frame / (2.2 * fps)) % 4` gives the index.

## 5. Grid draw with slot marks

See the build note in `reference-teardown.md` §1. Lines stagger by 90ms (vertical) and 120ms (horizontal, starting at 200ms). Marks pop at 1300ms + 120ms each. GSAP version:
```js
gsap.timeline({ defaults: { ease: "broad" } })
  .from(".grid .v", { scaleY: 0, transformOrigin: "top", duration: 1.4, stagger: .09 })
  .from(".grid .h", { scaleX: 0, transformOrigin: "left", duration: 1.4, stagger: .12 }, .2)
  .from(".grid b", { scale: 0, duration: .5, stagger: .12 }, 1.3);
```

## 6. Lower third

```css
.lt .n i{width:0;height:1.6cqw;background:#2E46FF;transition:width .6s cubic-bezier(.2,.7,.1,1)}
.lt .n b{clip-path:inset(0 100% 0 0);transition:clip-path .7s cubic-bezier(.2,.7,.1,1) .2s}
.lt .r{opacity:0;transform:translateY(6px);transition:opacity .5s .5s,transform .5s cubic-bezier(.2,.7,.1,1) .5s}
.play .lt .n i{width:7cqw}.play .lt .n b{clip-path:inset(0)}.play .lt .r{opacity:1;transform:none}
```
- **Entrance:** the slot opens, the name wipes in from the left, then the role fades up.
- **Exit:** reverse at about two thirds of the speed (400ms, 470ms, 330ms) using `--ease-in: cubic-bezier(.5,0,.75,0)`.
- **In Premiere or After Effects:** build the slot and wipe as two shape layers with the same timings. In the graph editor, set the speed graph to roughly 70% influence out and 10% influence in to match the curve.

## 7. Thumbnail and card corner fold (hover)

```css
.thumb{--e:clamp(22px,3.4vw,46px);clip-path:polygon(0 0,calc(100% - var(--e)) 0,100% var(--e),100% 100%,0 100%);transition:--e .3s}
.thumb .ear{position:absolute;right:0;top:0;width:var(--e);height:var(--e);
  background:linear-gradient(45deg,#8A230A,#EF6A24 45%,#FFC9A0);clip-path:polygon(0 0,100% 100%,0 100%)}
@property --e{syntax:"<length>";inherits:true;initial-value:40px}
.thumb:hover{--e:clamp(30px,4.6vw,62px)}
```
`@property` lets the custom property animate. Without it, the corner snaps instead of moving smoothly.

## 8. After Effects handoff

- Export SVGs from `assets/logo/` (run `node scripts/export.mjs`). Import them as shapes with **Create Shapes from Vector Layer**. Each fold piece is its own path, in strip order.
- Animate Scale X or Y from 0% with the anchor point on the fold edge. Offset each piece by about 2.5 frames at 30fps.
- Easing: `.2,.7,.1,1`. Set keyframe velocity to 0 outgoing on the end key, with about 85% influence.
