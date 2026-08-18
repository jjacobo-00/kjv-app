# Holy Bible (KJV) - Offline-First Mobile App

A blazing-fast, 100% offline-first King James Version (KJV) Bible mobile application built with React Native and Expo. Designed with senior-friendly accessibility for readers ages 8 to 80.

---

## 📱 Features

- **100% Offline Scripture**: Complete 66 canonical books, 1,189 chapters, and 31,100 verses pre-bundled in SQLite (`kjv.db`).
- **Zero-Lag Reader**: Powered by `@shopify/flash-list` for smooth 60/120fps scrolling.
- **Archaic Dictionary**: Tap archaic King James words (*begotten, beseech, betwixt, wot, bewray, firkin*) to open the Webster 1828 definition sheet with Strong's Concordance cross-references.
- **Eye-Care Themes**: 4 calibrated palettes (Light, Warm Sepia/Parchment, Dark Slate, OLED Midnight).
- **Accessible Typography**: Dynamic font scaling (14–32pt), line-height scaling, Serif/Sans-serif toggle, and Red-Letter words of Christ.
- **Offline Audio TTS**: Hands-free listening with real-time spoken verse highlighting (`expo-speech`).
- **Multi-Tier Search**: Scripture reference jumper (`Jn 3:16`, `Gen 1:1`), 15 curated topical themes, and instant SQLite FTS5 Full-Text Search.
- **Library & Bookmarks**: 5-color highlights, bookmarks with notes, daily reading streaks, and future Neon Serverless Postgres sync adapter.

---

## 🎯 Target Platforms

1. **Android (Active Priority)**:
   - Package: `com.holybible.kjv`
   - Optimized for budget to flagship Android hardware.
2. **iOS (Tracked Target)**:
   - Bundle Identifier: `com.holybible.kjv`
   - Maintained with full design & architectural parity.
   - See [PLATFORM_TARGETS.md](./PLATFORM_TARGETS.md) for full roadmap.

---

## 🛠️ Getting Started (Android First)

### 1. Install Dependencies
```powershell
npm.cmd install
```

### 2. (Optional) Recompile Complete Database
```powershell
node scripts/build-full-db.js
```

### 3. Start Development Server
```powershell
npm.cmd start
```

- **Run on Android Phone**: Scan the QR code using the **Expo Go** app on your Android device.
- **Run on Android Emulator**: Press `a` in the Expo terminal.

---

## 🏗️ Architecture & Tech Stack

- **Framework**: React Native & Expo SDK 57 (TypeScript)
- **Database**: `expo-sqlite` (new async API) + FTS5 Full Text Search
- **List Engine**: `@shopify/flash-list`
- **State Management**: `zustand` + `@react-native-async-storage/async-storage`
- **Audio & Accessibility**: `expo-speech`, `expo-haptics`, `react-native-safe-area-context`
- **Cloud Readiness**: `syncEngine.ts` outbox adapter ready for Neon Postgres / REST backend
