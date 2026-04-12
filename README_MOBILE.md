# Ludoara - Mobile & VS Code Setup Guide

This guide explains how to set up and run Ludoara on Android (via Android Studio) and in VS Code.

## 1. VS Code Setup

1.  **Open the project**: Open this folder in VS Code.
2.  **Install Dependencies**: Run `npm install` in the terminal.
3.  **Run Development Server**: Run `npm run dev`.
4.  **Linting**: Run `npm run lint` to check for TypeScript errors.

## 2. Android Setup (Android Studio)

### Prerequisites
- [Android Studio](https://developer.android.com/studio) installed.
- [Node.js](https://nodejs.org/) installed.

### Steps to Build for Android

1.  **Build the Web Project**:
    ```bash
    npm run build
    ```

2.  **Sync with Capacitor**:
    ```bash
    npm run cap:sync
    ```

3.  **Open in Android Studio**:
    ```bash
    npm run cap:open:android
    ```

4.  **Run on Device/Emulator**:
    - In Android Studio, wait for Gradle to finish syncing.
    - Select your device or emulator.
    - Click the **Run** (green play) button.

## 3. Key Mobile Features
- **Responsive Design**: The UI automatically adjusts for mobile screens.
- **Offline Support**: Works as a PWA and native app.
- **Haptic Feedback**: Vibration support for dice rolls (if enabled in settings).

## 4. Environment Variables
Ensure you have your Firebase configuration in `firebase-applet-config.json` for the app to work correctly on mobile.
