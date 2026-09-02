# 📖 Holy Bible (KJV) — Offline-First Mobile & Web App

A blazing-fast, 100% offline-first **King James Version (KJV) Bible** application built with React Native and Expo. Designed with a clean, distraction-free reading experience, deep spiritual journaling tools, and senior-friendly accessibility for readers ages 8 to 80.

---

## 📱 Features

### 📜 Offline Scripture & Reader Experience
- **100% Offline Database**: Complete 66 canonical books, 1,189 chapters, and 31,102 verses pre-bundled in SQLite (`kjv.db`).
- **Zero-Lag Fluid Scrolling**: Powered by `@shopify/flash-list` for smooth 60/120fps chapter reading.
- **Archaic Word Lexicon**: Tap archaic words (*begotten, beseech, betwixt, wot, bewray, firkin*) to view Webster 1828 definitions and Strong's Concordance cross-references.
- **Customizable Underlines**: Toggle archaic word underlines on or off in Appearance settings for a clean, book-like reading view.
- **Words of Christ in Red**: Toggle red-letter text for the words spoken by Jesus.
- **Offline Text-to-Speech (TTS)**: Hands-free chapter listening with real-time spoken verse highlighting, custom voice pitch, rate, and device voice selector.

### ✍️ Personal Devotions & Spiritual Journal
- **Verse-Level Devotions**: Select any verse to capture personal reflections, insights, and life application notes.
- **Connected Scriptures**: Link cross-reference verses (e.g. connecting *Jer 29:11* to *Phil 4:6*) with real-time scripture search and preview.
- **Custom Tags & Themes**: Add custom tags (`#Healing`, `#Family`, `#Patience`, `#Promises`) or choose from preset themes.
- **In-Reader Devotional Journal**: 1-tap `✍️` button in the Reader header opens your searchable, filterable journal with 1-tap navigation directly to any passage.
- **Rich Devotional Sharing**: Export and share formatted quiet time notes, scripture quotes, reflections, and connected cross-references.

### 🎨 Eye-Care Themes & Senior-Friendly Typography
- **7 Calibrated Color Palettes**:
  - ☀️ **Light** (Crisp clean day reading)
  - 📜 **Warm Sepia** (Soft paper tone)
  - 🏛️ **Parchment** (Classic antique book tone)
  - 🌙 **Dark Slate** (Low-glare night reading)
  - 🌿 **Olive Forest** (Gentle eye-care green tone)
  - 🌌 **Sinai Blue** (Deep midnight indigo)
  - 🖤 **OLED Midnight** (True black battery saver)
- **Accessible Typography**: Dynamic font sizing (14–32pt), line-height scaling (1.4x–2.2x), and Serif (Classic) vs. Sans-Serif (Modern) font toggle.

### 🔍 Smart Search & Passage Navigation
- **3-Step Passage Selector**: Fast Book → Chapter → Verse drill-down with devotion indicator badges.
- **Smart Reference Jumper**: Instantly jump to any reference like `Ps 119:105`, `John 3:16`, or `2 Cor 5:17`.
- **Biblical Topical Themes**: 15 curated categories (*Peace, Strength, Hope, Salvation, Faith, Comfort, Love, Wisdom, Gratitude, Overcoming Anxiety...*).
- **SQLite FTS5 Full-Text Search**: Instant indexed keyword search across all 31,100+ verses.

### 📚 Library & Reading Progress
- **5-Color Highlights**: Yellow, Green, Blue, Pink, and Purple with 1-tap removal.
- **Bookmarks & Saved Passages**: Save favorite verses with timestamps.
- **Daily Reading Streaks**: Automatic daily streak tracking and motivational reading stats.

---

## 🎯 Target Platforms

| Platform | Status | Distribution |
| :--- | :---: | :--- |
| 🤖 **Android** | ✅ Active | APK / Google Play (`com.holybible.kjv`) |
| 🌐 **Web / PWA** | ✅ Active | Progressive Web App via **GitHub Pages** |
| 🍎 **iOS** | 📋 Tracked | Full design & architectural parity (`com.holybible.kjv`) |

---

## 🌐 Progressive Web App (PWA) Deployment

The web build is automatically deployed to **GitHub Pages** on every push to `main` via GitHub Actions.

- **Live PWA URL**: `https://jjacobo-00.github.io/kjv-app/`
- **Installable**: Supports offline PWA installation on Chrome, Edge, Safari (iOS/macOS), and Android browsers.

---

## 🛠️ Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. (Optional) Recompile Complete Scripture Database
```bash
node scripts/build-full-db.js
```

### 3. Start Development Server
```bash
npm start
```
- **Android Device**: Scan the QR code using **Expo Go** on Android.
- **Web Browser**: Press `w` in the terminal to launch the web version in your browser.
- **Android Emulator**: Press `a` in the terminal.

---

## 🏗️ Architecture & Tech Stack

- **Framework**: React Native & Expo SDK 57 (TypeScript)
- **Database**: `expo-sqlite` (embedded pre-bundled SQLite database + FTS5 Full-Text Search)
- **Fast List Engine**: `@shopify/flash-list`
- **State Management**: `zustand` + `@react-native-async-storage/async-storage` (Offline-first persistent storage)
- **Speech & Haptics**: `expo-speech`, `expo-haptics`
- **Icons**: `lucide-react-native`
- **CI/CD**: GitHub Actions (Android release builds & automated GitHub Pages PWA deployment)
