const fs = require('fs');
const path = require('path');

const svgPath = path.join(__dirname, '..', 'assets', 'logo.svg');
const svgContent = fs.readFileSync(svgPath, 'utf8');

const match = svgContent.match(/href="data:image\/png;base64,([^"]+)"/);

if (match && match[1]) {
  const base64Data = match[1];
  const buffer = Buffer.from(base64Data, 'base64');
  const rawPngPath = path.join(__dirname, '..', 'assets', 'logo_raw.png');
  fs.writeFileSync(rawPngPath, buffer);
  console.log('Successfully extracted raw PNG from SVG! File size:', buffer.length, 'bytes saved to', rawPngPath);
} else {
  console.error('Could not find base64 PNG data in logo.svg');
}
