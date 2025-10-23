// PWA utilities for service worker registration and app install

export const registerServiceWorker = async (): Promise<void> => {
  // Don't attempt to register service worker in unsupported environments
  if (!('serviceWorker' in navigator)) {
    console.log('Service Workers are not supported in this browser');
    return;
  }

  // Check if we're in an environment that supports service workers properly
  // Skip registration in iframe previews or development environments where sw.js might not be accessible
  if (window.location.hostname.includes('figma') || 
      window.location.hostname.includes('localhost') && !window.location.protocol.startsWith('https')) {
    console.log('Service Worker registration skipped in this environment');
    return;
  }

  try {
    // First check if the service worker file exists
    const swCheck = await fetch('/sw.js', { method: 'HEAD' }).catch(() => null);
    
    if (!swCheck || !swCheck.ok) {
      console.log('Service Worker file not found. PWA features will be limited.');
      return;
    }

    const registration = await navigator.serviceWorker.register('/sw.js', {
      scope: '/',
    });

    console.log('Service Worker registered successfully:', registration.scope);

    // Check for updates periodically
    const updateInterval = setInterval(() => {
      registration.update();
    }, 60 * 60 * 1000); // Check every hour

    // Clean up interval on page unload
    window.addEventListener('beforeunload', () => {
      clearInterval(updateInterval);
    });

    // Handle updates
    registration.addEventListener('updatefound', () => {
      const newWorker = registration.installing;
      if (newWorker) {
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            // New service worker available, show update prompt
            if (window.confirm('New version available! Reload to update?')) {
              window.location.reload();
            }
          }
        });
      }
    });
  } catch (error) {
    // Silently fail - service worker is an enhancement, not a requirement
    console.log('Service Worker registration skipped:', error instanceof Error ? error.message : 'Unknown error');
  }
};

export const unregisterServiceWorker = async (): Promise<void> => {
  if ('serviceWorker' in navigator) {
    const registrations = await navigator.serviceWorker.getRegistrations();
    for (const registration of registrations) {
      await registration.unregister();
    }
    console.log('Service Worker unregistered');
  }
};

// Check if app is running as PWA
export const isPWA = (): boolean => {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as any).standalone === true ||
    document.referrer.includes('android-app://')
  );
};

// Install prompt handling
let deferredPrompt: any = null;

export const setupInstallPrompt = (onInstallable: () => void): void => {
  // Only setup if beforeinstallprompt is supported
  if (!('onbeforeinstallprompt' in window)) {
    console.log('Install prompt not supported in this environment');
    return;
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    onInstallable();
  });

  window.addEventListener('appinstalled', () => {
    console.log('PWA installed successfully');
    deferredPrompt = null;
  });
};

export const showInstallPrompt = async (): Promise<boolean> => {
  if (!deferredPrompt) {
    console.log('Install prompt not available');
    return false;
  }

  try {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    console.log(`User ${outcome === 'accepted' ? 'accepted' : 'dismissed'} the install prompt`);
    deferredPrompt = null;
    
    return outcome === 'accepted';
  } catch (error) {
    console.log('Install prompt error:', error);
    return false;
  }
};

// Request notification permission
export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!('Notification' in window)) {
    console.log('Notifications not supported');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    try {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    } catch (error) {
      console.log('Notification permission error:', error);
      return false;
    }
  }

  return false;
};

// Show local notification
export const showNotification = async (
  title: string,
  options?: NotificationOptions
): Promise<void> => {
  if (!('Notification' in window)) {
    console.log('Notifications not supported');
    return;
  }

  if (Notification.permission !== 'granted') {
    console.log('Notification permission not granted');
    return;
  }

  try {
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
      const registration = await navigator.serviceWorker.ready;
      await registration.showNotification(title, {
        icon: '/icons/icon-192x192.png',
        badge: '/icons/icon-72x72.png',
        ...options,
      });
    } else {
      // Fallback to regular notification if service worker not available
      new Notification(title, options);
    }
  } catch (error) {
    console.log('Notification error:', error);
  }
};

// Background sync for offline actions
export const registerBackgroundSync = async (tag: string): Promise<void> => {
  if (!('serviceWorker' in navigator)) {
    console.log('Service Workers not supported');
    return;
  }

  if (!('sync' in (ServiceWorkerRegistration.prototype as any))) {
    console.log('Background Sync not supported');
    return;
  }

  try {
    const registration = await navigator.serviceWorker.ready;
    await (registration as any).sync.register(tag);
    console.log(`Background sync registered: ${tag}`);
  } catch (error) {
    console.log('Background sync registration failed:', error);
  }
};

// Check if online
export const isOnline = (): boolean => {
  return navigator.onLine;
};

// Setup online/offline listeners
export const setupConnectionListeners = (
  onOnline: () => void,
  onOffline: () => void
): () => void => {
  window.addEventListener('online', onOnline);
  window.addEventListener('offline', onOffline);

  return () => {
    window.removeEventListener('online', onOnline);
    window.removeEventListener('offline', onOffline);
  };
};

// Get install status
export const getInstallStatus = (): {
  isInstallable: boolean;
  isInstalled: boolean;
  isStandalone: boolean;
} => {
  return {
    isInstallable: deferredPrompt !== null,
    isInstalled: isPWA(),
    isStandalone: isPWA(),
  };
};
