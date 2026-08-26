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

## 🤖 3. Automated GitHub Actions CI/CD (Android Release & PWA)

The repository is configured with automated GitHub Actions workflows:

### A. Android Release Workflow ([`eas-release.yml`](file:///.github/workflows/eas-release.yml))
Triggered automatically on every version tag (e.g. `v1.2.0`) or via manual trigger:
1. **Ubuntu Runner**: Compiles `Holy-Bible-KJV.apk` (Android APK) via local EAS CLI runner.
2. **Release Publisher**: Publishes a new **GitHub Release** and attaches `Holy-Bible-KJV.apk` with auto-generated release notes.

### B. Progressive Web App (PWA) Deployment ([`deploy-pwa.yml`](file:///.github/workflows/deploy-pwa.yml))
Triggered on every push to `main`:
1. Compiles the web build with SQLite WebAssembly (`wa-sqlite`).
2. Deploys live to **GitHub Pages** (`https://jjacobo-00.github.io/kjv-app/`).
3. iOS and desktop users can install the app with 1 tap via Safari **"Add to Home Screen"** for free without certificate expiration.

