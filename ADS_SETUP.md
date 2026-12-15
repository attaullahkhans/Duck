# AdMob ads

Players do not get an Ads setting. Ads are integrated into the game; the Settings page only exposes the privacy choices form when a player needs to revisit consent.

## Test build

The `Build Ducktrail Test APK` workflow uses Google's sample ad IDs with test mode enabled. Do not publish or click live ads from a development build.

## Play Store release build

The `Build Play Store release` workflow refuses to build unless all four real AdMob values are configured as GitHub repository secrets:

- `ADMOB_APP_ID` — Android app ID, format `ca-app-pub-…~…`
- `ADMOB_BANNER_ID` — banner ad unit ID
- `ADMOB_INTERSTITIAL_ID` — interstitial ad unit ID
- `ADMOB_REWARDED_ID` — rewarded ad unit ID

Create the Ducktrail app and the three ad units in your AdMob account. The release workflow embeds their IDs and requests production ads. Never substitute Google's sample IDs for these account-issued IDs.

New AdMob apps can have limited ad serving until they are publicly listed, linked in AdMob, and approved in AdMob's app readiness review. Creating the IDs alone does not guarantee ads will be served.

The app requests consent through Google's UMP flow before requesting ads. Configure the required privacy messages in AdMob's Privacy & messaging page.

