const { Resvg } = require('@resvg/resvg-js');
const fs = require('fs');
const svg = fs.readFileSync(process.argv[2] || 'pelican-bicycle.svg', 'utf8');
const r = new Resvg(svg, { fitTo: { mode: 'width', value: Number(process.argv[4] || 1200) }, background: 'white' });
fs.writeFileSync(process.argv[3] || 'pelican-bicycle.png', r.render().asPng());
console.log('rendered ->', process.argv[3] || 'pelican-bicycle.png');
