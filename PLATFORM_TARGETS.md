# Platform Roadmap & Target Specifications

This document defines the platform strategy and tracks parity across **Android (Current Priority)** and **iOS (Queued Target)**.

---

## 🤖 1. Android Target (Active Priority)

### Build & Package Details
- **Package Name**: `com.holybible.kjv`
- **Version / Code**: `1.0.0` (VersionCode `1`)
- **Min SDK**: API 24 (Android 7.0+)
- **Target SDK**: API 34+ (Android 14)
- **Supported Architectures**: `arm64-v8a`, `armeabi-v7a`, `x86_64`

### Android Specific Optimizations Implemented
- **Hardware Acceleration**: `@shopify/flash-list` recycling tuned for smooth 60fps/120fps scrolling on budget & flagship Android devices.
- **Audio Focus & Text-to-Speech**: Configured `expo-speech` with Android TTS engine and `MODIFY_AUDIO_SETTINGS` permission for uninterrupted background listening.
- **Adaptive Icon**: Fully configured in `app.json` with dark slate `#0F172A` background and monochromatic icon layer.
- **Back Navigation**: Android system back button integrates seamlessly with modals (BookPicker, Typography, Dictionary sheet) and tab state.
- **Memory & Storage Footprint**: Pre-compiled `assets/databases/kjv.db` (15.8 MB) unpacked into internal application sandbox (`FileSystem.documentDirectory + 'SQLite/kjv.db'`).

---

## 🍏 2. iOS Target (Queued & Architecture-Parity Maintained)

> **Notice**: iOS support is planned and actively architected for full cross-platform parity.

### Build & Package Details
- **Bundle Identifier**: `com.holybible.kjv`
- **Build Number**: `1`
- **Deployment Target**: iOS 15.0+
- **iPad Support**: `supportsTablet: true` (Split-view and full screen scaling ready)

### iOS Checklist & Verification Plan
- [x] **Safe Area Insets**: Handled globally with `react-native-safe-area-context` to accommodate Dynamic Island and iPhone bottom home indicator.
- [x] **Typography & System Fonts**: Configured to fall back to `Georgia` (Classic Serif) and `San Francisco / System` (Sans-Serif).
- [x] **Modal & Sheet Interactions**: Native-feel bottom sheet transitions and swipe-to-dismiss gesture compatibility (`react-native-gesture-handler` & `react-native-reanimated`).
- [x] **Haptic Feedback**: `expo-haptics` hooks ready for verse selection and bookmark toggling.
- [ ] **App Store Distribution Prep**: Generate Apple Developer certificates, provisioning profiles, privacy descriptions, and iPad screenshots.

---

## 🚀 How to Run Android Development

### Option A: Physical Android Phone with Expo Go (Recommended)
1. Install **Expo Go** from the Google Play Store on your Android phone.
2. In the terminal, run:
   ```powershell
   npm.cmd start
   ```
3. Scan the generated terminal QR code using your Android camera or the Expo Go app.

### Option B: Android Emulator (Android Studio)
1. Launch your Android Virtual Device (AVD) in Android Studio.
2. In the terminal, run:
   ```powershell
   npm.cmd run android
   ```
