const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const svgPath = path.join(__dirname, '..', 'assets', 'logo_plain.svg');
const assetsDir = path.join(__dirname, '..', 'assets');

console.log('Reading plain logo from:', svgPath);
const svgBuffer = fs.readFileSync(svgPath);

async function generateAssets() {
  // 1. Splash Icon (512x512 transparent)
  console.log('Generating splash-icon.png (512x512)...');
  await sharp(svgBuffer)
    .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(assetsDir, 'splash-icon.png'));

  // 2. Main App Icon (1024x1024 with background #0F172A)
  console.log('Generating icon.png (1024x1024)...');
  const innerLogo = await sharp(svgBuffer)
    .resize(800, 800, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: 1024,
      height: 1024,
      channels: 4,
      background: '#0F172A',
    },
  })
    .composite([{ input: innerLogo, gravity: 'center' }])
    .png()
    .toFile(path.join(assetsDir, 'icon.png'));

  // 3. Android Adaptive Foreground (432x432 safe zone centered on 512x512)
  console.log('Generating android-icon-foreground.png (512x512)...');
  const fgInner = await sharp(svgBuffer)
    .resize(360, 360, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: fgInner, gravity: 'center' }])
    .png()
    .toFile(path.join(assetsDir, 'android-icon-foreground.png'));

  // 4. Android Adaptive Background (512x512 solid #0F172A)
  console.log('Generating android-icon-background.png (512x512)...');
  await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: '#0F172A',
    },
  })
    .png()
    .toFile(path.join(assetsDir, 'android-icon-background.png'));

  // 5. Android Adaptive Monochrome (512x512)
  console.log('Generating android-icon-monochrome.png (512x512)...');
  await sharp(fgInner)
    .grayscale()
    .toFile(path.join(assetsDir, 'android-icon-monochrome.png'));

  // 6. Favicon (48x48)
  console.log('Generating favicon.png (48x48)...');
  await sharp(svgBuffer)
    .resize(48, 48, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(assetsDir, 'favicon.png'));

  console.log('=======================================================');
  console.log('ALL APP ICONS & SPLASH ASSETS UPDATED FROM logo_plain.svg!');
  console.log('=======================================================');
}

generateAssets().catch(console.error);
