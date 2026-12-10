# Crystal Zoo Beats

This repository contains the GitHub Actions configuration for building the Crystal Zoo Beats Android app.

## Source archive required

Upload the project archive named exactly `NoorTilesAndroid.zip` to the repository root. The archive supplied for this project contains a `NoorTilesAndroid/` folder with:
- `www/index.html` — game UI and gameplay
- `package.json` — Capacitor dependencies
- `capacitor.config.json` — app name and application ID
- `assets/` — app and splash artwork
- `setup.sh` — local Android setup helper

## Build a test APK

1. Upload `NoorTilesAndroid.zip` to the repository root.
2. Open **Actions**.
3. Select **Build Crystal Zoo Beats APK**.
4. Select **Run workflow** on the `main` branch.
5. Download the `Crystal-Zoo-Beats-APK` artifact when the run completes.

The workflow builds a **debug APK for device testing**. It does not create a signed Play Store release or AAB.

## Local data

The project uses on-device storage. It does not require Firebase or a paid cloud database. Local progress is not synchronized between devices and may be lost if app data is cleared or the app is uninstalled.

## Release checklist

Before publishing, set a unique production Android application ID, create your own AdMob app/ad unit IDs if monetizing, review the privacy policy and Data safety declarations, and build a signed release AAB.
