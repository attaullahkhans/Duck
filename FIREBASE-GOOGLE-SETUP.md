# Firebase Google sign-in

The game now has Google sign-in in the login screen. Browser builds use Firebase's Google popup flow. Android APK builds use the native Firebase Authentication plugin and pass the Google ID token to the existing Firebase JavaScript Auth session, so Realtime Database continues to use the signed-in player.

## Enable native sign-in in APK builds

1. In Firebase Console, open **Project settings → General → Your apps → Android Ducktrail** for package `com.ducktrail.game`.
2. Download `google-services.json` and put it in this project directory beside `index.html` and `build.yml`. Without this file, Android Google sign-in is disabled by the build.
3. In **Authentication → Sign-in method**, enable Google. For web builds, add the website's host name under **Authentication → Settings → Authorized domains**.
4. The refreshed `google-services.json` in this project includes Android OAuth clients for `com.ducktrail.game`. Firebase has the approved certificate SHA-1 and the Play upload-key SHA-1. The latter matches the signed APK produced by the Play Store workflow.
5. For Play installs, add the separate **Play App Signing SHA-1** from Play Console → App integrity to Firebase too, then download the config again. A debug/test APK uses a different signing key and needs that key registered if you want Google sign-in in that test build. An APK's SHA-256 is not its signing certificate SHA-1.
6. Run the APK workflow. It copies the Firebase file into the generated Android app, bundles the Capacitor plugin bridge, and enables Google's native auth library.

The downloaded config file is app configuration, not a service account key. Do not substitute a Firebase Admin SDK or service-account credential file.

## Realtime leaderboard and profile data

The app uses Firebase Realtime Database at the project URL in `index.html`. Public leaderboard rows live under `scores/{uid}` and contain each player's opted-in name, country, best score, level, badge, equipped effect, short bio, and banner. Likes are stored as one-time votes at `scores/{targetUid}/likesBy/{likerUid}`. Private account profile and cloud game state live under `users/{uid}`; game state includes coins, cleared levels/stars, quiz progress, profile customization, and settings. The app hydrates from Firebase after authentication and keeps a local-device save if the network/database is unavailable. Turning off leaderboard visibility removes that player's public score row.

`firebase.json`, `.firebaserc`, and `database.rules.json` configure the database rules. The project rules support signed-in players reading the public leaderboard, owners updating their own score, non-anonymous players liking another player's row once, private per-account game saves, and invite claims. The APK workflow does not deploy database rules. Before running `firebase deploy --only database`, compare the rules with the live Firebase console; deployment replaces the active rule set.

## What syncs

The game saves state locally immediately and queues Firebase Realtime Database updates after the signed-in account has loaded its cloud save. The cloud snapshot includes Duck Coins, cleared levels and stars, quiz progress, profile fields, purchased/equipped banners and effects, and interface/sound settings. Public leaderboard rows are posted after scored play and profile changes. When offline or signed out, progress continues on the device and is not guaranteed to appear on another device until Firebase sign-in and sync succeed.

Uploaded custom music and animal audio files are kept in IndexedDB on the current device. The selected audio mode and volume settings sync, but the audio file bytes do not: Firebase Storage upload and cross-device audio sync are not configured by this project.

