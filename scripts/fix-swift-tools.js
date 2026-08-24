const fs = require('fs');
const path = require('path');

const filesToPatch = [
  'node_modules/expo-modules-jsi/apple/Package.swift',
  'node_modules/@expo/expo-modules-macros-plugin/apple/Package.swift',
];

for (const relPath of filesToPatch) {
  const fullPath = path.join(__dirname, '..', relPath);
  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');
    if (content.includes('swift-tools-version: 6.2')) {
      content = content.replace(/swift-tools-version:\s*6\.2/g, 'swift-tools-version: 6.0');
      fs.writeFileSync(fullPath, content, 'utf8');
      console.log(`[fix-swift-tools] Patched ${relPath} to swift-tools-version: 6.0`);
    } else {
      console.log(`[fix-swift-tools] ${relPath} already compatible`);
    }
  }
}
