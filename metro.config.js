const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add 'db', 'sqlite', and 'wasm' so Metro bundles the pre-packaged SQLite database asset and web WebAssembly worker
config.resolver.assetExts.push('db', 'sqlite', 'wasm');

module.exports = config;
