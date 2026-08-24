const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function run() {
  const assetsDir = path.join(__dirname, '..', 'assets');
  const sourcePath = path.join(assetsDir, 'holy bible.png');

  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Source image not found at ${sourcePath}`);
  }

  console.log(`Loading source image: ${sourcePath}`);
  const bgThemeColor = { r: 15, g: 23, b: 42, alpha: 1 }; // #0F172A

  // 1. App Icon (1024x1024, opaque background #0F172A, Bible scaled to ~820x820)
  console.log('Generating app icon (1024x1024)...');
  const iconBibleBuffer = await sharp(sourcePath)
    .resize(820, 820, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();

  await sharp({
    create: {
      width: 1024,
      height: 1024,
      channels: 4,
      background: bgThemeColor,
    },
  })
    .composite([{ input: iconBibleBuffer, gravity: 'center' }])
    .flatten({ background: '#0F172A' })
    .removeAlpha()
    .png()
    .toFile(path.join(assetsDir, 'icon.png'));
  console.log('  -> Saved assets/icon.png');

  // 2. Android Adaptive Icon Foreground (1024x1024, transparent, safe-zone scaled to ~680x680)
  console.log('Generating Android adaptive foreground (1024x1024)...');
  const fgBibleBuffer = await sharp(sourcePath)
    .resize(680, 680, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();

  await sharp({
    create: {
      width: 1024,
      height: 1024,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: fgBibleBuffer, gravity: 'center' }])
    .png()
    .toFile(path.join(assetsDir, 'android-icon-foreground.png'));
  console.log('  -> Saved assets/android-icon-foreground.png');

  // 3. Android Adaptive Icon Background (1024x1024, solid #0F172A)
  console.log('Generating Android adaptive background (1024x1024)...');
  await sharp({
    create: {
      width: 1024,
      height: 1024,
      channels: 4,
      background: bgThemeColor,
    },
  })
    .flatten({ background: '#0F172A' })
    .png()
    .toFile(path.join(assetsDir, 'android-icon-background.png'));
  console.log('  -> Saved assets/android-icon-background.png');

  // 4. Splash Icon (512x512, transparent, Bible scaled to ~440x440)
  console.log('Generating Splash icon (512x512)...');
  const splashBibleBuffer = await sharp(sourcePath)
    .resize(440, 440, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();

  await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: splashBibleBuffer, gravity: 'center' }])
    .png()
    .toFile(path.join(assetsDir, 'splash-icon.png'));
  console.log('  -> Saved assets/splash-icon.png');

  // 5. Favicon (64x64, transparent, sharpened)
  console.log('Generating Favicon (64x64)...');
  const faviconBibleBuffer = await sharp(sourcePath)
    .resize(58, 58, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .sharpen()
    .toBuffer();

  await sharp({
    create: {
      width: 64,
      height: 64,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: faviconBibleBuffer, gravity: 'center' }])
    .png()
    .toFile(path.join(assetsDir, 'favicon.png'));
  console.log('  -> Saved assets/favicon.png');

  console.log('\nAll icons successfully generated from assets/holy bible.png!');
}

run().catch((err) => {
  console.error('Error generating icons:', err);
  process.exit(1);
});
