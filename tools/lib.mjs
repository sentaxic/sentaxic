/**
 * Shared primitives for the RobCo Termlink panels.
 *
 * Everything here emits plain SVG strings. The panels are consumed by GitHub as
 * <img> sources, which means: no scripts, no external fonts, no interactivity.
 * Structure is drawn as vector shapes (rects, lines, paths) rather than ASCII so
 * that alignment survives whatever monospace font the viewer happens to have.
 */

export const C = {
  bezel: '#04070500',
  screen: '#050D07',
  screenEdge: '#020604',
  dim: '#0E6B2A',
  mid: '#17A83C',
  green: '#2BE85A',
  bright: '#6BFF97',
  hot: '#D6FFE4',
  amber: '#FFB000',
  red: '#FF4B3E',
};

export const MONO =
  "ui-monospace,'SFMono-Regular','SF Mono',Menlo,Consolas,'DejaVu Sans Mono',monospace";

/** Monospace advance width as a fraction of font-size. Close enough for every
 *  common mono face (Menlo .602, SF Mono .600, Consolas .550, DejaVu .602). */
const ADV = 0.6;
export const adv = (size) => size * ADV;
export const textWidth = (str, size) => str.length * adv(size);

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const r = (n, digits = 2) => {
  const m = 10 ** digits;
  return Math.round(n * m) / m;
};

/* ------------------------------------------------------------------ text - */

export function T(x, y, str, o = {}) {
  const {
    size = 15,
    fill = C.green,
    anchor = 'start',
    weight = 400,
    op = 1,
    cls = '',
    ls = 0,
    id = '',
    extra = '',
  } = o;
  return (
    `<text${id ? ` id="${id}"` : ''} x="${r(x)}" y="${r(y)}" font-family="${MONO}"` +
    ` font-size="${size}" font-weight="${weight}" fill="${fill}"` +
    (anchor !== 'start' ? ` text-anchor="${anchor}"` : '') +
    (ls ? ` letter-spacing="${ls}"` : '') +
    (op !== 1 ? ` opacity="${op}"` : '') +
    (cls ? ` class="${cls}"` : '') +
    `>${esc(str)}${extra}</text>`
  );
}

/* ------------------------------------------------------- timed appearance - */

/**
 * Every scheduled attribute gets exactly ONE <animate>.
 *
 * The obvious approach — a delayed <animate begin="2s">, with a second one
 * pinning the element hidden until then — does not work: Blink resolves the
 * SMIL sandwich by document order, not by "whichever began most recently", so
 * the pinning animation never yields and the element stays hidden forever.
 *
 * Instead the delay is baked into keyTimes of a single animation that begins at
 * t=0 and runs for the whole panel timeline. Two useful properties fall out:
 * there is no window where an un-started animation exposes the base value, and
 * the base attribute can stay at the *finished* value — so a renderer that
 * ignores SMIL shows the completed panel rather than a blank screen.
 */
let TL = 8;

/** Set the total timeline (seconds) for the panel currently being built. */
export const timeline = (total) => {
  TL = total;
};
export const total = () => TL;

/** frames: [[seconds, value], ...] — must start at t=0 and be non-decreasing. */
export function sched(attr, frames) {
  const f = frames.map(([t, v]) => [Math.min(Math.max(t, 0), TL), v]);
  if (f[f.length - 1][0] < TL) f.push([TL, f[f.length - 1][1]]);
  return (
    `<animate attributeName="${attr}" calcMode="discrete" begin="0s"` +
    ` dur="${TL}s" fill="freeze"` +
    ` values="${f.map(([, v]) => v).join(';')}"` +
    ` keyTimes="${f.map(([t]) => r(t / TL, 5)).join(';')}"/>`
  );
}

/** Switch an element on at `begin`; `ramp` > 0 fades it up over that long. */
export function reveal(begin, ramp = 0, to = 1) {
  const f = [[0, 0], [begin, 0]];
  if (ramp > 0) {
    f.push([begin + ramp * 0.34, r(to * 0.22)]);
    f.push([begin + ramp * 0.67, r(to * 0.62)]);
  }
  f.push([begin + ramp, to]);
  return sched('opacity', f);
}

/** Group `inner` so the whole thing switches on at `begin`. */
export const at = (begin, inner, ramp = 0) =>
  `<g>${reveal(begin, ramp)}${inner}</g>`;

let seq = 0;

/**
 * Wrap `inner` in a clip rect that widens in discrete character-sized steps —
 * the type-on effect. Returns the group plus its clipPath (clipPath is not
 * rendered, so it is safe to emit inline).
 */
export function typeOn(inner, { x, y, w, h, begin, cps = 34 }) {
  const id = `ty${seq++}`;
  const steps = Math.max(2, Math.min(90, Math.round(w / adv(15))));
  const frames = [[0, 0], [begin, 0]];
  for (let i = 1; i <= steps; i++) frames.push([begin + i / cps, r((w * i) / steps)]);
  return (
    `<g clip-path="url(#${id})">${inner}</g>` +
    `<clipPath id="${id}"><rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}">` +
    sched('width', frames) +
    `</rect></clipPath>`
  );
}

/* ------------------------------------------------------------ decorations - */

/** Round-dot leader between a label and its value. */
export function leader(x1, x2, y, o = {}) {
  const { color = C.dim, op = 0.75 } = o;
  if (x2 - x1 < 8) return '';
  return (
    `<line x1="${r(x1)}" y1="${r(y)}" x2="${r(x2)}" y2="${r(y)}" stroke="${color}"` +
    ` stroke-width="2" stroke-linecap="round" stroke-dasharray="0 6" opacity="${op}"/>`
  );
}

export function rule(x1, x2, y, o = {}) {
  const { color = C.dim, op = 0.55, w = 1 } = o;
  return `<line x1="${r(x1)}" y1="${r(y)}" x2="${r(x2)}" y2="${r(y)}" stroke="${color}" stroke-width="${w}" opacity="${op}"/>`;
}

/** Fallout UI corner ticks. */
function corners(x, y, w, h, len = 16, color = C.mid, op = 0.85) {
  const p = (d) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="2" opacity="${op}"/>`;
  return [
    p(`M${x} ${y + len}V${y}h${len}`),
    p(`M${x + w - len} ${y}h${len}v${len}`),
    p(`M${x + w} ${y + h - len}v${len}h${-len}`),
    p(`M${x + len} ${y + h}h${-len}v${-len}`),
  ].join('');
}

/* ---------------------------------------------------------------- chrome - */

export function defs(w, h, o = {}) {
  const { glow = 1.5, scanOp = 0.26 } = o;
  return `<defs>
<filter id="glow" x="-8%" y="-8%" width="116%" height="116%">
  <feGaussianBlur stdDeviation="${glow}" result="b"/>
  <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
</filter>
<filter id="bloom" x="-25%" y="-25%" width="150%" height="150%">
  <feGaussianBlur stdDeviation="2.2" result="b"/>
  <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
</filter>
<pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse">
  <rect width="4" height="2" fill="#000" opacity="${scanOp}"/>
</pattern>
<radialGradient id="phos" cx="50%" cy="42%" r="78%">
  <stop offset="0%" stop-color="#0B2A15"/>
  <stop offset="58%" stop-color="${C.screen}"/>
  <stop offset="100%" stop-color="${C.screenEdge}"/>
</radialGradient>
<radialGradient id="vig" cx="50%" cy="46%" r="70%">
  <stop offset="52%" stop-color="#000" stop-opacity="0"/>
  <stop offset="100%" stop-color="#000" stop-opacity="0.82"/>
</radialGradient>
<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0%" stop-color="${C.green}" stop-opacity="0"/>
  <stop offset="50%" stop-color="${C.green}" stop-opacity="0.09"/>
  <stop offset="100%" stop-color="${C.green}" stop-opacity="0"/>
</linearGradient>
<clipPath id="screenClip"><rect x="0" y="0" width="${w}" height="${h}" rx="12"/></clipPath>
</defs>`;
}

export function style(h, o = {}) {
  const { sweep = 7.5 } = o;
  return `<style>
@keyframes blink{0%,48%{opacity:1}49%,100%{opacity:0}}
@keyframes flicker{0%,100%{opacity:1}1.5%{opacity:.84}2.4%{opacity:1}38%{opacity:1}39%{opacity:.9}39.8%{opacity:1}72%{opacity:1}72.7%{opacity:.87}73.4%{opacity:1}}
@keyframes sweep{0%{transform:translateY(-90px)}100%{transform:translateY(${h + 20}px)}}
@keyframes pulse{0%,100%{opacity:.35}50%{opacity:1}}
.cur{animation:blink 1.05s steps(1) infinite}
.flk{animation:flicker 8s linear infinite}
.swp{animation:sweep ${sweep}s linear infinite}
.pls{animation:pulse 2.2s ease-in-out infinite}
</style>`;
}

/** Bezel + phosphor screen + corner ticks. Draw content on top of this. */
export function shell(w, h, o = {}) {
  const { pad = 9, tick = true } = o;
  return (
    `<rect x="0" y="0" width="${w}" height="${h}" rx="13" fill="#040805"/>` +
    `<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="12.5" fill="none" stroke="${C.dim}" stroke-width="1" opacity="0.5"/>` +
    `<rect x="${pad}" y="${pad}" width="${w - pad * 2}" height="${h - pad * 2}" rx="7" fill="url(#phos)"/>` +
    (tick ? corners(pad + 7, pad + 7, w - pad * 2 - 14, h - pad * 2 - 14) : '')
  );
}

/** Scanlines, moving beam and vignette. Must be emitted after the content. */
export function overlay(w, h, o = {}) {
  const { beam = true } = o;
  return (
    `<g clip-path="url(#screenClip)">` +
    (beam
      ? `<rect class="swp" x="0" y="0" width="${w}" height="90" fill="url(#beam)"/>`
      : '') +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#scan)"/>` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#vig)"/>` +
    `</g>`
  );
}

export function svg(w, h, body, o = {}) {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"` +
    ` viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.label || '')}">` +
    defs(w, h, o) +
    style(h, o) +
    body +
    `</svg>\n`
  );
}

/* ------------------------------------------------------------------- misc - */

/** Deterministic PRNG so rebuilds produce identical files. */
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 4294967296;
  };
}

export { r as round };
