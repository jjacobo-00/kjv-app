const fs = require('fs');
const path = require('path');

const targetFile = path.join(
  __dirname,
  '..',
  'node_modules',
  'expo-modules-jsi',
  'apple',
  'Sources',
  'ExpoModulesJSI-Cxx',
  'include',
  'RuntimeScheduler.h'
);

if (fs.existsSync(targetFile)) {
  let content = fs.readFileSync(targetFile, 'utf8');
  if (content.includes('SWIFT_RETURNS_RETAINED RuntimeScheduler')) {
    content = content.replace(/SWIFT_RETURNS_RETAINED\s+RuntimeScheduler\(/g, 'RuntimeScheduler(');
    content = content.replace(/SWIFT_RETURNS_RETAINED\s+RuntimeScheduler\(\)/g, 'RuntimeScheduler()');
    fs.writeFileSync(targetFile, content, 'utf8');
    console.log('[patch-expo-modules-jsi] Successfully patched RuntimeScheduler.h (removed invalid constructor annotations)');
  } else {
    console.log('[patch-expo-modules-jsi] RuntimeScheduler.h already patched or clean');
  }
} else {
  console.log('[patch-expo-modules-jsi] target file not found, skipping');
}
