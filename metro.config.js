const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add 'db' and 'sqlite' so Metro bundles the pre-packaged SQLite database asset in standalone APK builds
config.resolver.assetExts.push('db', 'sqlite');

module.exports = config;
