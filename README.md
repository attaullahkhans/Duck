# Crystal Zoo Beats

Android cloud-build setup is included in this repository.

## Build APK

The GitHub Actions workflow is at `.github/workflows/android-apk.yml`.

1. Upload the game source archive to the repository root with this exact filename:
   `Crystal_Zoo_Beats_Free_Local_Database.zip`
2. Open the **Actions** tab.
3. Select **Build Crystal Zoo Beats APK**.
4. Choose **Run workflow** (or push the source ZIP to the `main` branch).
5. When the run finishes, download the `Crystal-Zoo-Beats-APK` artifact.

The workflow currently produces a **debug APK for testing**, not a signed release APK or Play Store AAB.

## Data storage

The intended game source uses on-device IndexedDB storage. It does not require Firebase or a paid cloud database. Local data is not synchronized between devices and may be lost if app data is cleared or the app is uninstalled.

## Important

The source ZIP is not yet present in this repository. Add it before starting the workflow; otherwise the build will stop at the source-archive check.
