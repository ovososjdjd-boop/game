# game

## Pelican on a bicycle

The task was given as a hex payload:

```
d181d0b4d0b5d0bbd0b0d0b92053564720d0bfd0b5d0bbd0b8d0bad0b0d0bdd0b020d0bdd0b020d0b2d0b5d0bbd0bed181d0b8d0bfd0b5d0b4d0b520d0b820d0bfd0bed0bad0b0d0b6d0b820706e67
```

Decoded as UTF-8 it reads:

> сделай SVG пеликана на велосипеде и покажи png
> ("make an SVG of a pelican on a bicycle and show the PNG")

### Files

| File | Description |
| --- | --- |
| `pelican-bicycle.svg` | The illustration (hand-written SVG, 1000×700 viewBox) |
| `pelican-bicycle.png` | Rendered PNG (1400 px wide) |
| `tools/render.js` | SVG → PNG renderer |

### Re-render the PNG

```bash
cd tools && npm install && npm run render
```

`tools/render.js` uses [`@resvg/resvg-js`](https://www.npmjs.com/package/@resvg/resvg-js),
a self-contained SVG renderer that needs no system libraries:

```bash
node tools/render.js pelican-bicycle.svg pelican-bicycle.png 1400
```
