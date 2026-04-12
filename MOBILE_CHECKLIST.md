# Ludoara Mobile Setup Checklist

Follow these steps to ensure your Android APK works perfectly with Firebase and the Ludoara branding.

## 1. Firebase Console Setup (CRITICAL)
- [ ] Go to [Firebase Console](https://console.firebase.google.com/).
- [ ] Select your project.
- [ ] Click **Add app** > **Android**.
- [ ] **Package Name:** `com.ludoara.app` (This MUST match exactly).
- [ ] **App Nickname:** `Ludoara`.
- [ ] **SHA-1 Fingerprint:** (Get from Android Studio `signingReport`).
- [ ] **SHA-256 Fingerprint:** (Get from Android Studio `signingReport`).
- [ ] Click **Register app**.
- [ ] **Download `google-services.json`**.
- [ ] **IMPORTANT:** Place the new `google-services.json` in the `android/app/` directory of your project (Replace the old one if it exists).

## 2. Authorized Domains
- [ ] In Firebase Console, go to **Authentication** > **Settings** > **Authorized domains**.
- [ ] Add `localhost`.
- [ ] Add `ludoara.app` (This is the new domain for mobile).

## 3. Local Project Sync
- [ ] Run `npm run build` to build the web project.
- [ ] Run `npx cap sync android` to sync the build to the Android project.
- [ ] In Android Studio, click **Sync Project with Gradle Files**.

## 4. Master Prompt for Google Antigravity
If you ever need to re-sync the project or if a new AI session starts, use this prompt:

> "Please ensure the Ludoara app is correctly configured for Android. 
> 1. The package name must be `com.ludoara.app` in `capacitor.config.ts`, `android/app/build.gradle`, and `MainActivity.java`.
> 2. The app name must be `Ludoara` in `strings.xml` and `capacitor.config.ts`.
> 3. Firebase Auth must use `signInWithRedirect` and `getRedirectResult` for mobile platforms (Capacitor.isNativePlatform()).
> 4. Ensure `RecaptchaVerifier` is set up for Phone Login on mobile.
> 5. All instances of 'LudoLink' or 'com.ludolink.app' must be removed."

## 5. Final Build
- [ ] In Android Studio, go to **Build** > **Build Bundle(s) / APK(s)** > **Build APK(s)**.
- [ ] Install the APK on your phone and test the login.
