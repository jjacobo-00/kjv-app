const sharp = require('sharp');
const path = require('path');

async function run() {
  const assetsDir = path.join(__dirname, '..', 'assets');
  console.log('Generating Android adaptive background (1024x1024)...');
  await sharp({
    create: {
      width: 1024,
      height: 1024,
      channels: 4,
      background: { r: 15, g: 23, b: 42, alpha: 1 },
    },
  })
    .flatten({ background: '#0F172A' })
    .removeAlpha()
    .png()
    .toFile(path.join(assetsDir, 'android-icon-background.png'));
  console.log('Saved assets/android-icon-background.png');
}

run().catch((err) => {
  console.error('Error generating bg:', err);
  process.exit(1);
});
