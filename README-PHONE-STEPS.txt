BUILD A PLAY STORE RELEASE FROM GITHUB

1. Open github.com in your phone browser and create a free account.
2. Tap + > New repository. Name it ducktrail. Choose Public. Tap Create.
3. Extract Ducktrail-Project.zip. Upload the project files, including google-services.json,
   native-auth-entry.js, admob-entry.js, and both workflow files under .github/workflows.
   Commit the uploaded files to the repository.
4. Add the AdMob IDs and upload-keystore values listed in PLAY-STORE-RELEASE.md as repository secrets.
5. Tap Actions > Build Play Store release > Run workflow. Download Ducktrail.aab for Play Console,
   Ducktrail.apk for device testing, or the source ZIP containing both release files.

If the run shows a red cross, open it, copy the error text and send it to me.
The workflow creates release files; complete the Play Console and AdMob setup in PLAY-STORE-RELEASE.md before submitting.

