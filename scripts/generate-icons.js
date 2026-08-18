const { generateImageAsync } = require('@expo/image-utils');
const fs = require('fs');
const path = require('path');

async function run() {
  const rawPngPath = path.join(__dirname, '..', 'assets', 'logo_raw.png');
  const inputBuffer = fs.readFileSync(rawPngPath);

  console.log('Generating app icon (1024x1024)...');
  const iconResult = await generateImageAsync(
    { projectRoot: path.join(__dirname, '..') },
    {
      src: rawPngPath,
      name: 'icon.png',
      width: 1024,
      height: 1024,
      resizeMode: 'contain',
      backgroundColor: '#0F172A',
    }
  );
  fs.writeFileSync(path.join(__dirname, '..', 'assets', 'icon.png'), iconResult.source);
  console.log('Saved assets/icon.png');

  console.log('Generating Android adaptive foreground (1024x1024)...');
  const fgResult = await generateImageAsync(
    { projectRoot: path.join(__dirname, '..') },
    {
      src: rawPngPath,
      name: 'android-icon-foreground.png',
      width: 1024,
      height: 1024,
      resizeMode: 'contain',
      backgroundColor: 'transparent',
    }
  );
  fs.writeFileSync(path.join(__dirname, '..', 'assets', 'android-icon-foreground.png'), fgResult.source);
  console.log('Saved assets/android-icon-foreground.png');

  console.log('Generating Splash icon (512x512)...');
  const splashResult = await generateImageAsync(
    { projectRoot: path.join(__dirname, '..') },
    {
      src: rawPngPath,
      name: 'splash-icon.png',
      width: 512,
      height: 512,
      resizeMode: 'contain',
      backgroundColor: 'transparent',
    }
  );
  fs.writeFileSync(path.join(__dirname, '..', 'assets', 'splash-icon.png'), splashResult.source);
  console.log('Saved assets/splash-icon.png');

  console.log('Generating Favicon (64x64)...');
  const faviconResult = await generateImageAsync(
    { projectRoot: path.join(__dirname, '..') },
    {
      src: rawPngPath,
      name: 'favicon.png',
      width: 64,
      height: 64,
      resizeMode: 'contain',
      backgroundColor: 'transparent',
    }
  );
  fs.writeFileSync(path.join(__dirname, '..', 'assets', 'favicon.png'), faviconResult.source);
  console.log('Saved assets/favicon.png');

  console.log('All icons generated successfully from new Gemini logo!');
}

run().catch((err) => {
  console.error('Error generating icons:', err);
  process.exit(1);
});
