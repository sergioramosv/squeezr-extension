const sharp = require('sharp');
const fs = require('fs');

const svg = fs.readFileSync('media/icon.svg');
sharp(svg)
  .resize(128, 128)
  .png()
  .toFile('media/icon.png')
  .then(info => { console.log('done'); process.exit(0); })
  .catch(e => { console.error(e.message); process.exit(1); });
