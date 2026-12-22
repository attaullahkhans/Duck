# Android deliverables

- `Ducktrail-Test-APK.apk` is the latest successful test build from GitHub Actions run 43, built from commit `a3c2523`. It uses demo AdMob units and is not a Play Store release.
- `Ducktrail-Play-Store.aab` is the latest signed Play Store bundle available locally (December 17, 2026). It predates the current source commit; a newer Play Store workflow run failed.
- Android app source and build configuration are in the repository root and `Ducktrail-All-Source-Files.zip`. The workflow generates the native Capacitor `android/` project when building.
