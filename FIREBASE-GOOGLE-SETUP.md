# Firebase Google sign-in

The game now has Google sign-in in the login screen. Browser builds use Firebase's Google popup flow. Android APK builds use the native Firebase Authentication plugin and pass the Google ID token to the existing Firebase JavaScript Auth session, so Realtime Database continues to use the signed-in player.

## Enable native sign-in in APK builds

1. In Firebase Console, open **Project settings → General → Your apps → Android Ducktrail** for package `com.ducktrail.game`.
2. Download `google-services.json` and put it in this project directory beside `index.html` and `build.yml`. Without this file, Android Google sign-in is disabled by the build.
3. In **Authentication → Sign-in method**, enable Google. For web builds, add the website's host name under **Authentication → Settings → Authorized domains**.
4. Confirm Firebase has an Android OAuth client for package `com.ducktrail.game` and the SHA-1 of the certificate that signs the APK you install. The checked-in config currently has only the web OAuth client, so Google sign-in on Android will keep failing until this Android client is created. Add the signing SHA-1 in **Project settings → Your apps → Android Ducktrail → SHA certificate fingerprints**; then download a fresh `google-services.json`. A SHA-256 hash of an APK is not the signing certificate SHA-1.
5. If you publish through Google Play, register both the upload-key SHA-1 and the Play App Signing SHA-1, then download `google-services.json` again. Debug/test APKs use their own signing key and need that certificate registered too if you want Google sign-in in those builds.
6. Run the APK workflow. It copies the Firebase file into the generated Android app, bundles the Capacitor plugin bridge, and enables Google's native auth library.

The downloaded config file is app configuration, not a service account key. Do not substitute a Firebase Admin SDK or service-account credential file.

## Realtime leaderboard and profile data

The app uses Firebase Realtime Database at the project URL in `index.html`. Public leaderboard rows live under `scores/{uid}` and contain each player's opted-in name, country, best score, level, badge, equipped effect, short bio, and banner. Likes are stored as one-time votes at `scores/{targetUid}/likesBy/{likerUid}`. Private account profile and cloud game state live under `users/{uid}`; game state includes coins, cleared levels/stars, quiz progress, profile customization, and settings. The app hydrates from Firebase after authentication and keeps a local-device save if the network/database is unavailable. Turning off leaderboard visibility removes that player's public score row.

`firebase.json`, `.firebaserc`, and `database.rules.json` configure the project's database rules. The rules let signed-in (including anonymous-auth) players read public scores, only let each player write their own score/profile, and let an authenticated player add one like vote to someone else's public row. Review and deploy them from this project directory with `firebase deploy --only database` after signing in to the Firebase CLI. They are included in the project ZIP; this workflow does not deploy rules to Firebase automatically.

