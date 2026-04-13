import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ludoara.app',
  appName: 'Ludoara',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    hostname: 'ludoara.app'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: '#09090b',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
    GoogleAuth: {
      scopes: ['profile', 'email'],
      // ⚠️ Replace with your Web Client ID from Google Cloud Console
      // Firebase Console → Project Settings → General → Web App → apiKey se nahi,
      // Google Cloud Console → APIs & Services → Credentials → OAuth 2.0 Client IDs (Web type)
      serverClientId: '70699628848-crnon49td9dqb5o5j3l714aal9baccg7.apps.googleusercontent.com',
      forceCodeForRefreshToken: true,
    }
  }
};

export default config;
