# Panel generator

`README.md` at the repo root **is** the GitHub profile. Everything in `assets/`
is generated output — edit `tools/build.mjs`, never the SVGs.

```
node tools/build.mjs
```

`tools/preview.html` renders every panel the way GitHub does — as `<img>`, which
means no scripts, no external fonts, no interactivity — with theme and
narrow-column toggles. Open it directly in a browser. Images animate once per
load, so hit **replay** to watch the boot sequence again.

## Where to change things

| What | Where |
| --- | --- |
| Boot lines, tagline, dossier rows | `BOOT` / `TAGLINE` / `DOSSIER` in `build.mjs` |
| Skill letters and ratings | `SPECIAL` in `build.mjs` |
| Project cards | `PROJECTS` in `build.mjs` — `url: null` renders the card as `[ ENCRYPTED ]` |
| Words hidden in the hack screen | `WORDS` inside `hack()` |
| Colours, glow, scanlines, bezel | `C` and `defs()` in `lib.mjs` |

Adding or removing a project also means editing the card grid and the plain-text
table in `README.md` — the cards are laid out with `<br>` rather than a `<table>`
so GitHub doesn't draw cell borders through the artwork.

## Two constraints worth knowing before editing `lib.mjs`

**Every animated attribute gets exactly one `<animate>`.** The tempting pattern —
a delayed `<animate begin="2s">` plus a second one pinning the element hidden
until then — silently fails: Blink resolves the SMIL sandwich by document order,
not by "whichever began most recently", so the pinning animation never yields.
`sched()` bakes the delay into `keyTimes` of a single animation instead. A
side benefit is that the base attribute can hold the *finished* value, so a
renderer that ignores SMIL shows a completed panel rather than a blank one.

**A CSS animation outranks SMIL on the same attribute.** `.cur`, `.pls` and
`.flk` all animate `opacity`, so they must never sit on the same element that
`at()` is revealing — put them on a child. Otherwise the element ignores its
reveal and is visible from the first frame.
