#!/usr/bin/env node
/**
 * Builds every panel in assets/ from the content below.
 *
 *   node tools/build.mjs
 *
 * Edit this file — not the SVGs. The SVGs are generated output.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  C, MONO, T, adv, textWidth, esc, at, reveal, typeOn, leader, rule,
  shell, overlay, svg, rng, timeline, round as r,
} from './lib.mjs';

const OUT = join(dirname(dirname(fileURLToPath(import.meta.url))), 'assets');
mkdirSync(OUT, { recursive: true });
const emit = (name, s) => {
  writeFileSync(join(OUT, name), s);
  console.log(`  ${name.padEnd(24)} ${(s.length / 1024).toFixed(1)} KB`);
};

/* ═══════════════════════════════════════════════════════════════ CONTENT ══ */

const OPERATOR = 'SENTAXIC';

const BOOT = [
  ['ESTABLISHING UPLINK', 'OK'],
  ['DECRYPTING OPERATOR DOSSIER', 'OK'],
  ['MOUNTING /dev/sentaxic', 'OK'],
];

const TAGLINE = [
  "PORTING LINUX TO HARDWARE THAT DOESN'T WANT IT.",
  'BUILDING GAMES THAT TEACH REAL SYSTEMS.',
];

const DOSSIER = [
  ['OPERATOR', 'SENTAXIC'],
  ['CLEARANCE', 'ROOT'],
  ['DISCIPLINE', 'KERNEL BRING-UP · GAME ENGINES · INTERFACES'],
  ['TOOLCHAIN', 'C · PYTHON · TYPESCRIPT · SWIFT · SHELL'],
  ['STATUS', 'ONLINE'],
];

const SPECIAL = [
  ['S', 'SYSTEMS', 'kernel · bring-up', 8],
  ['P', 'PYTHON', 'engines · tooling', 9],
  ['E', 'ENGINES', 'games · canvas', 7],
  ['C', 'C / C++', 'native · embedded', 7],
  ['I', 'INTERFACES', 'react · ts · design', 9],
  ['A', 'AGENTS', 'local llms · tools', 8],
  ['L', 'LUCK', 'it built first try', 3],
];

const PROJECTS = [
  {
    file: 'asahi-m5', name: 'ASAHI-M5', tag: 'PUBLIC', status: 'ACTIVE',
    url: 'https://github.com/sentaxic/asahi-m5',
    desc: ['Linux bring-up for the Apple M5 (T8142)',
           'MacBook Air. SoC map, m1n1, device tree.'],
    meta: 'PYTHON · ARM64 · UNOFFICIAL',
  },
  {
    file: 'netrunner', name: 'NETRUNNER', tag: 'PUBLIC', status: 'ACTIVE',
    url: 'https://github.com/sentaxic/netrunner',
    desc: ['2D cyberpunk RPG where the battles are a',
           'real Linux shell. Real ls, grep, man, SQL.'],
    meta: 'JAVASCRIPT · CHEERPX · CANVAS',
  },
  {
    file: 'sector-zero', name: 'SECTOR-ZERO', tag: 'ENCRYPTED', status: 'IN DEV',
    url: null,
    desc: ['Teaches real code by ██████ it — the engine',
           'runs what you write and judges whether it works.'],
    meta: 'PYTHON · GODOT · ███████',
  },
  {
    file: 'ascent-1004', name: 'ASCENT-1004', tag: 'PUBLIC', status: 'ACTIVE',
    url: 'https://github.com/sentaxic/ascent-1004',
    desc: ['Terminal-styled public progress log for a',
           'multi-year mission arc. Countdown + archive.'],
    meta: 'NEXT.JS · APPWRITE · GSAP',
  },
  {
    file: 'arete', name: 'ARETE', tag: 'ENCRYPTED', status: 'IN DEV',
    url: null,
    desc: ['ἀρετή — an immersive focus dashboard. Water-',
           'morph timer, live-synthesized ambience.'],
    meta: 'REACT · TYPESCRIPT · WEB AUDIO',
  },
  {
    file: 'sentaxic-log', name: 'SENTAXIC.LOG', tag: 'ENCRYPTED', status: 'PRIVATE',
    url: null,
    desc: ['Terminal + Hyprland aesthetic blog behind a',
           'CRT boot sequence and an admin console.'],
    meta: 'NEXT.JS · TYPESCRIPT · ███',
  },
];

const NAV = [
  ['ARCHIVE', 'projects'],
  ['APTITUDE', 'aptitude'],
  ['TERMLINK', 'termlink'],
  ['TRANSMIT', 'transmit'],
];

/* ══════════════════════════════════════════════════════════ 01 · BOOT ══ */

function boot() {
  const W = 900, H = 500, L = 44, R = 856;
  timeline(9);
  const g = [];
  let t = 0.3;

  // Masthead ---------------------------------------------------------------
  g.push(
    typeOn(
      T(L, 46, 'ROBCO INDUSTRIES (TM) TERMLINK PROTOCOL', {
        size: 15, fill: C.bright, ls: 1.2,
      }),
      { x: L, y: 30, w: 520, h: 22, begin: t },
    ),
  );
  g.push(at(t + 0.9, T(R, 46, 'RIT-V300 · NODE-04', { size: 11, fill: C.mid, anchor: 'end', op: 0.85 })));
  g.push(at(t + 0.9, rule(L, R, 62)));
  t += 1.05;

  // Boot checks ------------------------------------------------------------
  BOOT.forEach(([label, ok], i) => {
    const y = 92 + i * 22;
    const line = `> ${label}`;
    g.push(typeOn(T(L, y, line, { size: 13.5 }), {
      x: L, y: y - 14, w: textWidth(line, 13.5) + 4, h: 20, begin: t, cps: 42,
    }));
    const lx = L + textWidth(line, 13.5) + 10;
    g.push(at(t + 0.34, leader(lx, 726, y - 4) + T(740, y, `[ ${ok} ]`, { size: 13.5, fill: C.bright })));
    t += 0.42;
  });

  // Profile load -----------------------------------------------------------
  t += 0.25;
  g.push(typeOn(T(L, 170, '> LOAD USER.PROFILE', { size: 13.5, fill: C.mid }), {
    x: L, y: 156, w: 240, h: 20, begin: t, cps: 40,
  }));
  t += 0.6;

  // Identity ---------------------------------------------------------------
  const ls = 12;
  g.push(
    `<g filter="url(#bloom)">${reveal(t, 0.18)}` +
      T(450 + ls / 2, 236, OPERATOR, {
        size: 52, weight: 700, fill: C.hot, anchor: 'middle', ls,
      }) +
      `</g>`,
  );
  // Faint duplicate underneath = phosphor persistence.
  g.push(at(t + 0.05, T(450 + ls / 2, 236, OPERATOR, {
    size: 52, weight: 700, fill: C.green, anchor: 'middle', ls, op: 0.28,
  }), 0.4));
  t += 0.45;

  TAGLINE.forEach((line, i) => {
    g.push(at(t + i * 0.22, T(450, 268 + i * 20, line, {
      size: 12.5, fill: C.mid, anchor: 'middle', ls: 0.6,
    })));
  });
  t += 0.62;

  g.push(at(t, rule(L, R, 312)));
  t += 0.18;

  // Dossier ----------------------------------------------------------------
  DOSSIER.forEach(([k, v], i) => {
    const y = 342 + i * 22;
    const kx = L + textWidth(k, 13) + 10;
    g.push(
      at(t,
        T(L, y, k, { size: 13, fill: C.mid }) +
        leader(kx, 210, y - 4) +
        T(222, y, v, { size: 13, fill: i === 0 ? C.bright : C.green,
                       weight: i === 0 ? 700 : 400 }),
      ),
    );
    t += 0.2;
  });

  // Prompt -----------------------------------------------------------------
  t += 0.3;
  const prompt = '> WELCOME BACK, OVERSEER.';
  g.push(typeOn(T(L, 464, prompt, { size: 14, fill: C.bright }), {
    x: L, y: 448, w: textWidth(prompt, 14) + 4, h: 22, begin: t, cps: 30,
  }));
  // The blink lives on an inner element: a CSS animation outranks SMIL on the
  // same attribute, so it must not sit on the group the reveal is driving.
  g.push(at(t + 0.9,
    `<rect class="cur" x="${r(L + textWidth(prompt + ' ', 14))}" y="453" width="9" height="15" fill="${C.bright}"/>`,
  ));

  return svg(W, H, [
    shell(W, H),
    `<g class="flk" filter="url(#glow)">${g.join('')}</g>`,
    overlay(W, H),
  ].join(''), {
    label:
      'RobCo Termlink boot screen. Operator: SENTAXIC. Clearance: root. ' +
      'Kernel bring-up, game engines, interfaces. Status: online.',
  });
}

/* ═════════════════════════════════════════════════════ 02 · S.P.E.C.I.A.L ══ */

function special() {
  const W = 900, H = 312, L = 44, R = 856;
  timeline(4);
  const g = [];

  g.push(at(0.2, T(L, 46, 'VAULT-TEC ASSISTED APTITUDE PROFILE', {
    size: 14, fill: C.bright, ls: 1.2,
  })));
  g.push(at(0.35, T(R, 46, 'FORM 27-B · REV 04', {
    size: 11, fill: C.mid, anchor: 'end', op: 0.85,
  })));
  g.push(at(0.35, rule(L, R, 62)));

  const pitch = (R - L) / SPECIAL.length;
  let total = 0;

  SPECIAL.forEach(([letter, label, sub, val], i) => {
    const cx = L + pitch * (i + 0.5);
    const t = 0.7 + i * 0.16;
    total += val;

    g.push(`<g filter="url(#bloom)">${reveal(t, 0.14)}${T(cx, 140, letter, {
      size: 56, weight: 700, fill: C.hot, anchor: 'middle',
    })}</g>`);
    g.push(at(t + 0.1, T(cx, 168, label, {
      size: 10.5, fill: C.bright, anchor: 'middle', ls: 1.3,
    })));
    g.push(at(t + 0.16, T(cx, 185, sub, {
      size: 8.5, fill: C.mid, anchor: 'middle', op: 0.85,
    })));

    // 10-segment meter
    const pw = 6, gap = 3.4, x0 = cx - (pw * 10 + gap * 9) / 2;
    for (let p = 0; p < 10; p++) {
      const x = x0 + p * (pw + gap);
      g.push(`<rect x="${r(x)}" y="196" width="${pw}" height="13" rx="1" fill="none" stroke="${C.dim}" stroke-width="1" opacity="0.7"/>`);
      if (p < val) {
        g.push(`<rect x="${r(x)}" y="196" width="${pw}" height="13" rx="1" fill="${C.green}">${reveal(t + 0.24 + p * 0.05)}</rect>`);
      }
    }
    g.push(at(t + 0.24 + val * 0.05, T(cx, 234, String(val).padStart(2, '0'), {
      size: 16, weight: 700, fill: C.bright, anchor: 'middle', ls: 1,
    })));
  });

  g.push(at(2.6, rule(L, R, 258)));
  g.push(at(2.75, T(L, 282, '> LUCK IS NOT A STRATEGY. IT IS A DEPENDENCY.', {
    size: 11.5, fill: C.mid,
  })));
  g.push(at(2.9, T(R, 282, `AGGREGATE ${total}/70`, {
    size: 11.5, fill: C.bright, anchor: 'end', ls: 0.8,
  })));

  return svg(W, H, [
    shell(W, H),
    `<g class="flk" filter="url(#glow)">${g.join('')}</g>`,
    overlay(W, H),
  ].join(''), {
    label:
      'S.P.E.C.I.A.L. aptitude panel — Systems 8, Python 9, Engines 7, ' +
      'C/C++ 7, Interfaces 9, Agents 8, Luck 3.',
  });
}

/* ══════════════════════════════════════════════════════════ 03 · CARDS ══ */

function card(p) {
  const W = 424, H = 150, L = 26, R = 398;
  timeline(2.8);
  const locked = p.tag !== 'PUBLIC';
  const tagFill = locked ? C.amber : C.bright;
  const g = [];

  const title = `> ${p.name}`;
  g.push(typeOn(T(L, 36, title, { size: 15, weight: 700, fill: C.bright, ls: 0.5 }), {
    x: L, y: 20, w: textWidth(title, 15) * 1.05 + 6, h: 22, begin: 0.25, cps: 34,
  }));
  g.push(at(0.9, T(R, 34, `[ ${p.tag} ]`, {
    size: 9.5, fill: tagFill, anchor: 'end', ls: 0.8,
    cls: locked ? 'pls' : '',
  })));
  g.push(at(0.9, rule(L, R, 48)));

  p.desc.forEach((line, i) =>
    g.push(at(1.05 + i * 0.16, T(L, 74 + i * 18, line, {
      size: 11.5, fill: C.green, op: 0.95,
    }))),
  );

  g.push(at(1.45, T(L, 124, p.meta, { size: 9.5, fill: C.mid, ls: 0.5 })));
  g.push(at(1.55,
    `<circle cx="${r(R - textWidth(p.status, 9.5) - 16)}" cy="120.5" r="3.2" fill="${locked ? C.amber : C.green}" class="pls"/>` +
    T(R, 124, p.status, { size: 9.5, fill: locked ? C.amber : C.green, anchor: 'end', ls: 0.8 }),
  ));

  return svg(W, H, [
    shell(W, H, { pad: 7 }),
    `<g class="flk" filter="url(#glow)">${g.join('')}</g>`,
    overlay(W, H, { beam: false }),
  ].join(''), {
    label: `${p.name} — ${p.desc.join(' ')} ${p.meta}. Status: ${p.status}.`,
    glow: 1.2,
    scanOp: 0.22,
  });
}

/* ═══════════════════════════════════════════════════════════ 04 · NAV ══ */

function navButton(label) {
  const W = 180, H = 42;
  return svg(W, H, [
    `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="6" fill="#050D07" stroke="${C.mid}" stroke-width="1.2" opacity="0.95"/>`,
    `<rect x="4.5" y="4.5" width="${W - 9}" height="${H - 9}" rx="4" fill="none" stroke="${C.dim}" stroke-width="1" opacity="0.6"/>`,
    `<g filter="url(#glow)">${T(W / 2 + 0.7, H / 2 + 5, `> ${label}`, {
      size: 12.5, fill: C.bright, anchor: 'middle', ls: 1.4, weight: 700,
    })}</g>`,
    `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#scan)"/>`,
  ].join(''), { label, glow: 1.1, scanOp: 0.2 });
}

/* ══════════════════════════════════════════════════════ 05 · TERMLINK ══ */

function hack() {
  const W = 900, H = 434, L = 44;
  timeline(7);
  const CH = '!@#$%^&*()_-+=[]{}<>?/\\|;:,."\'`~';
  const rand = rng(0x5e17a1);
  const g = [];

  g.push(at(0.2, T(L, 42, 'ROBCO INDUSTRIES (TM) TERMLINK PROTOCOL', {
    size: 14, fill: C.bright, ls: 1.2,
  })));
  g.push(at(0.35, T(L, 64, 'ENTER PASSWORD NOW', { size: 14, fill: C.green })));

  g.push(at(0.5, T(L, 98, '4 ATTEMPT(S) LEFT:', { size: 13, fill: C.green })));
  for (let i = 0; i < 4; i++) {
    g.push(`<rect x="${L + 172 + i * 18}" y="88" width="11" height="11" fill="${C.green}">${reveal(0.62 + i * 0.09)}</rect>`);
  }

  // Two hex columns, 15 rows, with project names hidden in the noise.
  const ROWS = 15, CHARS = 18, FS = 13, LH = 17, TOP = 132;
  const cols = [{ hx: L, cx: L + 62 }, { hx: 282, cx: 344 }];
  const WORDS = {
    '0,2': [6, 'VAULT'],  '0,4': [2, 'KERNEL'],   '1,1': [5, 'PYTHON'],
    '0,8': [3, 'NETRUNNER'], '1,6': [1, 'ARETE'], '0,12': [4, 'SECTORZERO'],
    '1,11': [6, 'SENTAXIC'],
  };
  let addr = 0xf964;

  cols.forEach((col, ci) => {
    for (let row = 0; row < ROWS; row++) {
      const y = TOP + row * LH;
      const t = 0.8 + (ci * ROWS + row) * 0.035;
      const hex = '0x' + addr.toString(16).toUpperCase().padStart(4, '0');
      addr += CHARS;

      const noise = [];
      for (let i = 0; i < CHARS; i++) noise.push(CH[Math.floor(rand() * CH.length)]);

      const hit = WORDS[`${ci},${row}`];
      let runs;
      if (hit) {
        const [off, word] = hit;
        runs = [
          [noise.slice(0, off).join(''), C.green, 0],
          [word, C.hot, off],
          [noise.slice(off + word.length).join(''), C.green, off + word.length],
        ];
      } else {
        runs = [[noise.join(''), C.green, 0]];
      }

      const body = runs
        .filter(([s]) => s.length)
        .map(([s, fill, off]) =>
          T(col.cx + off * adv(FS), y, s, { size: FS, fill, op: fill === C.hot ? 1 : 0.82 }),
        )
        .join('');

      g.push(at(t, T(col.hx, y, hex, { size: FS, fill: C.mid, op: 0.9 }) + body));
    }
  });

  // Selection box around the match, then the access log.
  const mx = cols[1].cx + 6 * adv(FS), my = TOP + 11 * LH;
  g.push(at(2.6,
    `<rect x="${r(mx - 3)}" y="${r(my - 12)}" width="${r(8 * adv(FS) + 6)}" height="16" fill="${C.bright}" opacity="0.16"/>` +
    `<rect x="${r(mx - 3)}" y="${r(my - 12)}" width="${r(8 * adv(FS) + 6)}" height="16" fill="none" stroke="${C.bright}" stroke-width="1"/>`,
  ));

  // Framed access log on the right, so the pane reads as part of the terminal
  // rather than as leftover space beside the two hex columns.
  const BX = 524, BY = 118, BW = 332, BH = TOP + ROWS * LH - 4 - BY;
  g.push(at(0.8,
    `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" rx="4" fill="${C.green}" opacity="0.04"/>` +
    `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" rx="4" fill="none" stroke="${C.dim}" stroke-width="1" opacity="0.75"/>` +
    T(BX + 16, BY + 22, '> ATTEMPT LOG', { size: 11, fill: C.mid, ls: 1 }) +
    rule(BX + 16, BX + BW - 16, BY + 32),
  ));

  const LOG = [
    ['>0xF9C4', C.green], ['>Error', C.green],
    ['>0xFA18', C.green], ['>Entry denied', C.green], ['>Likeness=2', C.mid],
    ['>0xFAB0', C.green], ['>Entry denied', C.green], ['>Likeness=4', C.mid],
    ['>SENTAXIC', C.hot], ['>Exact match!', C.hot],
    ['>Please wait', C.green], ['>while system', C.green], ['>is accessed.', C.green],
  ];
  const LX = BX + 18, LY = BY + 58;
  LOG.forEach(([line, fill], i) => {
    const y = LY + i * 17;
    const t = 2.8 + i * 0.16;
    g.push(typeOn(
      T(LX, y, line, { size: FS, fill, weight: fill === C.hot ? 700 : 400 }),
      { x: LX, y: y - 13, w: textWidth(line, FS) + 4, h: 17, begin: t, cps: 40 },
    ));
  });

  const last = 2.8 + LOG.length * 0.16;
  g.push(at(last,
    `<rect class="cur" x="${LX}" y="${LY + LOG.length * 17 - 12}" width="8" height="14" fill="${C.bright}"/>`,
  ));

  return svg(W, H, [
    shell(W, H),
    `<g class="flk" filter="url(#glow)">${g.join('')}</g>`,
    overlay(W, H),
  ].join(''), {
    label:
      'Fallout password-hacking screen. Hidden among the hex noise: VAULT, ' +
      'KERNEL, PYTHON, NETRUNNER, ARETE, SECTORZERO, SENTAXIC. Exact match: SENTAXIC.',
    scanOp: 0.22,
  });
}

/* ════════════════════════════════════════════════════════ 06 · FOOTER ══ */

function footer() {
  const W = 900, H = 132, L = 44, R = 856;
  timeline(2.6);
  const g = [];

  g.push(typeOn(T(L, 44, '> LOGOUT', { size: 14, fill: C.bright, weight: 700 }), {
    x: L, y: 28, w: 110, h: 22, begin: 0.3, cps: 26,
  }));
  g.push(at(0.9,
    `<circle cx="${R - 118}" cy="39.5" r="3.6" fill="${C.green}" class="pls"/>` +
    T(R, 44, 'TERMINAL ACTIVE', { size: 11, fill: C.green, anchor: 'end', ls: 0.8 }),
  ));
  g.push(at(1.0, rule(L, R, 62)));
  g.push(at(1.15, T(450, 90, 'ROBCO INDUSTRIES (TM) TERMLINK — UNAUTHORIZED ACCESS WILL BE LOGGED AND PUNISHED', {
    size: 11, fill: C.mid, anchor: 'middle', op: 0.9, ls: 0.4,
  })));
  g.push(at(1.35, T(450, 110, 'FAN TRIBUTE · NOT AFFILIATED WITH BETHESDA SOFTWORKS · ALL TRADEMARKS BELONG TO THEIR OWNERS', {
    size: 9, fill: C.dim, anchor: 'middle', op: 1,
  })));

  return svg(W, H, [
    shell(W, H),
    `<g class="flk" filter="url(#glow)">${g.join('')}</g>`,
    overlay(W, H, { beam: false }),
  ].join(''), {
    label: 'Terminal footer. Fan tribute, not affiliated with Bethesda Softworks.',
    scanOp: 0.22,
  });
}

/* ════════════════════════════════════════════════════════════ BUILD ══ */

console.log('\nROBCO TERMLINK — building panels\n');
emit('01-boot.svg', boot());
emit('02-special.svg', special());
for (const p of PROJECTS) emit(`card-${p.file}.svg`, card(p));
for (const [label] of NAV) emit(`nav-${label.toLowerCase()}.svg`, navButton(label));
emit('05-termlink.svg', hack());
emit('06-footer.svg', footer());
console.log('\ndone.\n');

export { PROJECTS, NAV };
