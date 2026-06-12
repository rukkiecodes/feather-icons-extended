# Feather Icons — Extended

The full [Feather](https://feathericons.com) icon set (287 icons) **plus 450 brand-new
line icons** in the same 24×24 stroke style, covering categories Feather doesn't ship:
animals, food & drink, transport, buildings, music, sports, health, clothing, tools,
finance, and more.

## Layout

```
.                     287 original Feather icons (*.svg)
new/                  450 new icons (*.svg)
new/_preview.html     contact sheet — open in a browser to preview all new icons
icon-plan/            the planning list of the 450 new icon names, by category
icon-src/             generator + per-category geometry source
```

## Icon style

Every icon is a 24×24 SVG drawn with strokes (no fills), so they inherit color and
scale cleanly:

```html
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="2"
     stroke-linecap="round" stroke-linejoin="round" class="feather feather-cat">
  ...
</svg>
```

Set `color` in CSS (or the SVG `stroke` attribute) to recolor them.

## The 450 new icons

Grouped into 17 categories — see [`icon-plan/new-icons-list.md`](icon-plan/new-icons-list.md)
for the full list. Highlights: `cat`, `pizza`, `rocket`, `lighthouse`, `guitar`,
`dumbbell`, `stethoscope`, `t-shirt`, `wrench`, `bitcoin`, `padlock`, `hourglass`.

## Building

The new icons are generated from hand-authored geometry in `icon-src/data/*.mjs`:

```bash
node icon-src/build.mjs   # rewrites everything in /new
```

Each data file maps an icon name to its inner SVG markup; `build.mjs` wraps each in the
standard Feather envelope and writes `new/<name>.svg`.

## License

The original Feather icons are © Cole Bemis, [MIT licensed](https://github.com/feathericons/feather/blob/master/LICENSE).
The new icons in `new/` are released under the same MIT license.
