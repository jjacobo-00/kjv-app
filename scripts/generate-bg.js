const { generateImageAsync } = require('@expo/image-utils');
const fs = require('fs');
const path = require('path');

async function run() {
  const rawPngPath = path.join(__dirname, '..', 'assets', 'logo_raw.png');

  console.log('Generating Android adaptive background (1024x1024)...');
  const bgResult = await generateImageAsync(
    { projectRoot: path.join(__dirname, '..') },
    {
      src: rawPngPath,
      name: 'android-icon-background.png',
      width: 1024,
      height: 1024,
      resizeMode: 'cover',
      backgroundColor: '#0F172A',
    }
  );
  fs.writeFileSync(path.join(__dirname, '..', 'assets', 'android-icon-background.png'), bgResult.source);
  console.log('Saved assets/android-icon-background.png');
}

run().catch((err) => {
  console.error('Error generating bg:', err);
  process.exit(1);
});
