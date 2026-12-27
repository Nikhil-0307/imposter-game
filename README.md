# Imposter Offline Game

## Features
- Offline-only pass-and-play on one phone.
- 3–15 players; 1–14 imposters, with at least one normal player.
- 25 categories, 300 related word-pairs per category (7,500 pairs total).
- Imposters receive a different but related word.
- Optional player names, private reveal, discussion, private voting, vote tally, and round results.
- No Firebase, accounts, server, or internet connection needed for gameplay.

## Run on your computer
Open this folder in VS Code. In Terminal:
```powershell
npm install
npm run start
```
Open the local URL printed in the terminal. You can also open `www/index.html` directly in a browser.

## Build an Android APK
Install Node.js and Android Studio first. In this project folder:
```powershell
npm install
npx cap add android
npx cap sync android
npx cap open android
```
In Android Studio choose **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
The APK output will be shown by Android Studio. Install it on each phone. The game itself works offline; playing together requires players to be physically together and pass one phone around.

## Notes
- This project is an offline pass-and-play game, not online multiplayer.
- The 300 entries in each category are formed from 30 curated related word pairs combined with 10 category-appropriate descriptors. This provides 300 selectable word pairs per category, but some share the same base concepts.
- The APK is not precompiled; build it using Android Studio.
