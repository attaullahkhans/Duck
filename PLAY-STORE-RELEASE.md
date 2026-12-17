# Play Store release

The manual GitHub Actions workflow `Build Play Store release` builds a signed Android App Bundle (`.aab`), a signed APK for device testing, and a ZIP containing the source plus both release files. It targets Capacitor 8 / Android API 36 and only uses live AdMob IDs.

## GitHub repository secrets

Set these under **Settings → Secrets and variables → Actions** before running the workflow:

- `ADMOB_APP_ID`
- `ADMOB_BANNER_ID`
- `ADMOB_INTERSTITIAL_ID`
- `ADMOB_REWARDED_ID`
- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

Create one Android upload keystore and keep a secure backup. The workflow signs the AAB with this upload key. Do not send the keystore or its passwords in chat or commit them to GitHub. Enroll in Play App Signing when you create the Play listing; Google uses its app-signing key for Play installs.

## Firebase Google sign-in

The package name is `com.ducktrail.game`. Register the upload-key SHA-1 in Firebase and refresh `google-services.json` before building. After the first Play upload, add the Play App Signing SHA-1 to Firebase too, download the updated config, and rebuild. Google sign-in can fail for Play installs until that Play certificate is registered.

## Before submitting to Play Console

- Create the app listing and confirm `com.ducktrail.game` is available to your developer account.
- Upload `Ducktrail.aab` to an internal testing track first. The APK in the archive is for device testing, not the Play upload.
- Add a public privacy-policy URL and complete Data safety, target-audience, content-rating, app-access, and ads declarations in Play Console. Declare that the app contains ads.
- Configure the required Google UMP privacy messages in AdMob.
- Add a store icon, screenshots, short and full descriptions, contact information, and support URL.
- Complete Play Console testing/review requirements for your developer account.
- Publish the app to a supported public store, link it in AdMob, and wait for the AdMob readiness review. Ads may be limited until approval.

The workflow prepares signed release files; it does not submit the app to Play Console. Store listing, account declarations, reviews, signing enrollment, and AdMob approval must be completed in your accounts.

The Android launcher icon uses the vector assets in android-icon/; the web game continues using duck.png and its in-game duck art.

