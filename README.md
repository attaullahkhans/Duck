# Ducktrail

Ducktrail is a Capacitor Android rhythm game with an illustrated Quranic stories roadmap. The app source and Android build workflows are in this repository.

## Android test APK

Pushes to `main`, `master`, and `codex/*` run **Build Ducktrail Test APK**. The workflow uses Google's sample ad units in test mode. Open **Actions → Build Ducktrail Test APK** and download the `Ducktrail-Test-APK` artifact after the run succeeds.

## Signed Play Store release

The manual **Build Play Store release** workflow creates a signed Android App Bundle (`Ducktrail.aab`), device-test APK, and source archive. Before running it, follow [PLAY-STORE-RELEASE.md](PLAY-STORE-RELEASE.md) to set the AdMob IDs and upload-key values as repository Actions secrets, and register the signing certificate in Firebase. The workflow does not submit the app to Google Play.

## Quran story roadmap

Choose **Quran Prophets → واقعات کا راستہ** to explore numbered story stops. Each opens an Urdu summary and links to its Quran references. The app avoids depicting prophets and marks interpretive details as Quran based summaries.

