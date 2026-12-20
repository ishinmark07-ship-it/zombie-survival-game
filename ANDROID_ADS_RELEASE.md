# SPACE IMPACT — Android release and ads checklist

## Current state

- The game remains a browser-first HTML/Canvas + Three.js game.
- GitHub Pages hosts the playable web version.
- A web app manifest, SVG app icon, and service worker are included for Android browser installation and app-shell caching.
- The game auto-pauses when the browser/app is sent to the background.
- The unfinished SPI wallet preview is hidden in the public game UI for the first release.
- **AdMob is not integrated yet.** GitHub Pages/PWA pages cannot use the native AdMob SDK directly.

## What is still required before a Play Store release with ads

1. Create a Google AdMob account and add a new Android app entry for SPACE IMPACT.
2. Obtain the AdMob **App ID** and ad unit IDs (banner and optionally rewarded).
3. Wrap the game in a native Android container, recommended: Capacitor.
4. Integrate the maintained `@capacitor-community/admob` plugin and collect required consent before requesting ads.
5. Add the AdMob App ID to Android's manifest/resources. Do not confuse the App ID with an ad unit ID.
6. Use Google's demo ad units and test on a real Android device first. Never click your own live ads.
7. Build a signed Android App Bundle (AAB), complete Play Console app content/data safety/ads declarations, and submit for review.

## Current AdMob integration reference

The current `@capacitor-community/admob` 9.x plugin targets Capacitor 9 and Android API 26 or later. If the project uses Capacitor 8, use the plugin's 8.x major instead. Follow the plugin's current installation, consent, testing, banner, and rewarded-ad documentation:

- https://www.npmjs.com/package/@capacitor-community/admob
- https://github.com/capacitor-community/admob

Google's Android test banner unit ID (testing only):
`ca-app-pub-3940256099942544/6300978111`

The test ad unit is not an earning ad unit. Replace it only after the app is approved and configured correctly.

## Important release safeguards

- Do not show an ad over the joystick, action buttons, or active gameplay.
- Use a banner only in a reserved menu area; use rewarded ads only after a player explicitly chooses to watch one.
- Do not grant gameplay rewards based on a client-side ad callback alone if those rewards have cash or crypto value.
- Publish a privacy policy and complete Google's consent and data disclosures accurately.
- Keep the game playable if an ad fails to load.
- Keep SPI rewards and USDC purchases disabled until the token and reward system are independently reviewed.

## Android install test (web/PWA)

Open the GitHub Pages URL in Chrome on Android, open the browser menu, and choose **Install app** or **Add to Home screen** if offered. This installs the web version only; it does not add AdMob or publish the game to Google Play.
