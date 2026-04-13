import { useState, useEffect } from 'react';
import { Network } from '@capacitor/network';
import { Capacitor } from '@capacitor/core';

export function useNetworkStatus() {
  const [isOnline, setIsOnline] = useState(true); // optimistic default

  useEffect(() => {
    if (Capacitor.isNativePlatform()) {
      // --- Android / iOS: Use Capacitor Network plugin ---
      // Get current status immediately
      Network.getStatus().then((status) => {
        setIsOnline(status.connected);
      });

      // Listen for future changes
      const listenerPromise = Network.addListener('networkStatusChange', (status) => {
        setIsOnline(status.connected);
      });

      // Cleanup listener on unmount
      return () => {
        listenerPromise.then((handle) => handle.remove());
      };
    } else {
      // --- Web Browser: Use native browser events ---
      setIsOnline(navigator.onLine);

      const handleOnline = () => setIsOnline(true);
      const handleOffline = () => setIsOnline(false);

      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);

      return () => {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
      };
    }
  }, []);

  return isOnline;
}
