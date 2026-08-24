# Platform Roadmap & Target Specifications

This document defines the platform strategy and tracks parity across **Android** and **iOS**.

---

## 🤖 1. Android Target

### Build & Package Details
- **Package Name**: `com.holybible.kjv`
- **Version / Code**: `1.2.0` (VersionCode `21`)
- **Min SDK**: API 24 (Android 7.0+)
- **Target SDK**: API 34+ (Android 14)
- **Supported Architectures**: `arm64-v8a`, `armeabi-v7a`, `x86_64`

### Android Specific Optimizations Implemented
- **Hardware Acceleration**: `@shopify/flash-list` recycling tuned for smooth 60fps/120fps scrolling.
- **Audio Focus & Text-to-Speech**: Configured `expo-speech` with Android TTS engine and `MODIFY_AUDIO_SETTINGS` permission.
- **Adaptive Icon**: Fully configured in `app.json` with dark slate `#0F172A` background and monochromatic icon layer.
- **Back Navigation**: Android hardware back button integrates seamlessly with modals (BookPicker, Typography, Dictionary sheet) and tab state.
- **Memory & Storage Footprint**: Pre-compiled `assets/databases/kjv.db` (15.8 MB) unpacked into internal sandbox (`FileSystem.documentDirectory + 'SQLite/kjv_v21.db'`).

### How to Run & Build Android
- **Expo Go (Physical Device)**: `npm.cmd start` and scan QR code in Expo Go app.
- **Local Emulator**: `npm.cmd run android`
- **EAS APK Build (Internal)**: `npx.cmd eas-cli build --platform android --profile preview`
- **EAS Play Store Bundle (AAB)**: `npx.cmd eas-cli build --platform android --profile production`

---

## 🍏 2. iOS Target

### Build & Package Details
- **Bundle Identifier**: `com.holybible.kjv`
- **Build Number**: `1`
- **Deployment Target**: iOS 15.0+
- **iPad Support**: `supportsTablet: true` (Split-view and full screen scaling ready)
- **Export Compliance**: `ITSAppUsesNonExemptEncryption: false` (Configured in `app.json`)
- **Background Audio**: `UIBackgroundModes: ["audio"]` (Configured in `app.json`)

### iOS Optimizations & Parity Checklist
- [x] **Safe Area Insets**: Handled globally with `react-native-safe-area-context` to accommodate Dynamic Island, status bar, and Home Indicator.
- [x] **Typography & System Fonts**: Configured to fall back to `Georgia` (Classic Serif) and `San Francisco / System` (Sans-Serif).
- [x] **Modal & Sheet Interactions**: Native-feel bottom sheet transitions and swipe-to-dismiss gesture compatibility (`react-native-gesture-handler` & `react-native-reanimated`).
- [x] **Haptic Feedback**: `expo-haptics` hooks configured for verse selection and bookmark toggling.
- [x] **Speech Synthesis (TTS)**: iOS native `AVSpeechSynthesizer` integration via `expo-speech`, with Apple voice recognition (`Daniel`, `Arthur`, `Oliver`, `Samantha`, `Serena`, etc.).
- [x] **1024x1024 App Store Icon**: Configured in `assets/icon.png` (opaque `#0F172A`, no alpha channel).
- [x] **SQLite Database Sandbox**: `assets/databases/kjv.db` unpacked into internal iOS container directory.

---

## 🚀 How to Run & Build iOS

Since development is performed on Windows, iOS builds are performed via **Expo Go** (instant local testing) or **EAS Build** (cloud macOS compilation).

### Option A: Physical iPhone / iPad with Expo Go (No Mac / No Apple Developer Account Needed)
1. Install **Expo Go** from the App Store on your iPhone or iPad.
2. In your Windows terminal, run:
   ```powershell
   npm.cmd start
   ```
3. Open the iOS **Camera app**, point it at the terminal QR code, and tap the banner to open the project in Expo Go.

---

### Option B: EAS iOS Simulator Build (No Apple Developer Account Needed)
Generates a `.tar.gz` / `.app` binary that can be dragged into Xcode Simulator on any Mac:
```powershell
npx.cmd eas-cli build --platform ios --profile preview-simulator
```

---

### Option C: EAS Ad-Hoc / Internal Physical Device Build (Requires Apple Developer Account)
Generates an `.ipa` registered to your test device UDIDs:
```powershell
npx.cmd eas-cli build --platform ios --profile preview
```

---

### Option D: EAS Production / TestFlight / App Store Build (Requires Apple Developer Account)
Generates an `.ipa` for TestFlight beta testing and App Store submission:
```powershell
npx.cmd eas-cli build --platform ios --profile production
```
*(Optionally submit directly to App Store Connect with `npx.cmd eas-cli submit --platform ios`)*

---

## 🤖🍏 3. Automated GitHub Actions CI/CD (Multi-Platform Releases)

The repository is configured with [`.github/workflows/eas-release.yml`](file:///.github/workflows/eas-release.yml) to automatically compile and release **both Android and iOS** simultaneously on GitHub without exhausting EAS build limits.

### How to Trigger an Automated Release:
1. Create and push a version tag:
   ```powershell
   git tag v1.2.0
   git push origin v1.2.0
   ```
2. Alternatively, go to the **GitHub Actions** tab in your repository, select **"Build & Publish Multi-Platform Release (Android & iOS)"**, and click **"Run workflow"**.

### What GitHub Actions Automatically Does:
1. **Ubuntu Runner**: Compiles `Holy-Bible-KJV.apk` (Android).
2. **macOS Runner**: Compiles `Holy-Bible-KJV-iOS-Simulator.tar.gz` (iOS Simulator).
3. **Release Publisher**: Bundles both binaries into a published **GitHub Release** with auto-generated changelogs.

