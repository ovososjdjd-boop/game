// SVG -> PNG renderer (resvg, no system deps).
// usage: node tools/render.js <input.svg> <output.png> [width]
const fs = require("fs");
const { Resvg } = require("@resvg/resvg-js");

const src = process.argv[2] || "assets/pelican-on-bicycle.svg";
const out = process.argv[3] || "assets/pelican-on-bicycle.png";
const width = parseInt(process.argv[4] || "1400", 10);

const svg = fs.readFileSync(src, "utf8");
const resvg = new Resvg(svg, {
  fitTo: { mode: "width", value: width },
  background: "white",
});
const png = resvg.render().asPng();
fs.writeFileSync(out, png);
console.log(`${src} -> ${out} (${png.length} bytes, ${width}px wide)`);
