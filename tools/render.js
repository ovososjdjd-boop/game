// SVG -> PNG renderer based on @resvg/resvg-js (no system deps).
// Usage: node tools/render.js <input.svg> <output.png> [width]
import { readFileSync, writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';

const [, , inPath, outPath, widthArg] = process.argv;
if (!inPath || !outPath) {
  console.error('usage: node tools/render.js <input.svg> <output.png> [width]');
  process.exit(1);
}

const svg = readFileSync(inPath);
const resvg = new Resvg(svg, {
  fitTo: { mode: 'width', value: Number(widthArg ?? 1400) },
  background: 'white',
});
const png = resvg.render().asPng();
writeFileSync(outPath, png);
console.log(`${outPath}  ${png.length} bytes`);
