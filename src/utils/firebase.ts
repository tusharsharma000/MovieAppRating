import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, FacebookAuthProvider, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAnalytics, logEvent as firebaseLogEvent, Analytics, isSupported } from 'firebase/analytics';

// Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyD_QfFUo0_eVrg2ZKq3VUppiIXRK7l9pgA',
  authDomain: 'movie-explorer-app.firebaseapp.com',
  projectId: 'movie-explorer-app',
  storageBucket: 'movie-explorer-app.firebasestorage.app',
  messagingSenderId: '123456789012',
  appId: '1:123456789012:web:abc123def456',
};

// Check if Firebase is properly configured
export const isFirebaseConfigured = () => {
  try {
    // Don't use Firebase with this dummy/test API key
    if (!firebaseConfig.apiKey || 
        firebaseConfig.apiKey === 'YOUR_API_KEY_HERE' ||
        firebaseConfig.apiKey === 'AIzaSyD_QfFUo0_eVrg2ZKq3VUppiIXRK7l9pgA') {
      return false;
    }
    return true;
  } catch {
    return false;
  }
};

// Initialize Firebase only once and only if configured
let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

// Check if Firebase should be initialized
const shouldInitFirebase = isFirebaseConfigured();

if (!shouldInitFirebase) {
  console.info('Firebase not configured - using localStorage fallback mode');
}

// Don't initialize Firebase immediately - do it lazily only if configured
const initFirebase = () => {
  if (!shouldInitFirebase) {
    return; // Don't initialize if config is invalid
  }
  
  if (app) return; // Already initialized
  
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
    auth = getAuth(app);
    db = getFirestore(app);
    console.log('Firebase initialized successfully');
  } catch (error) {
    console.error('Error initializing Firebase:', error);
    console.warn('Continuing with localStorage fallback mode.');
    // Reset to null on error
    app = null;
    auth = null;
    db = null;
  }
};

// Export Firebase services (may be null if not configured)
export { auth, db };

// Initialize Analytics (only in browser environment and if supported)
let analytics: Analytics | null = null;
let analyticsInitialized = false;

const initializeAnalytics = async () => {
  // Don't initialize analytics if Firebase is not properly configured
  if (!isFirebaseConfigured() || !app) {
    return;
  }
  
  if (typeof window !== 'undefined' && !analyticsInitialized) {
    try {
      const supported = await isSupported();
      if (supported) {
        analytics = getAnalytics(app);
        analyticsInitialized = true;
        console.log('Firebase Analytics initialized successfully');
      }
    } catch (error) {
      console.warn('Firebase Analytics is not supported or failed to initialize:', error);
    }
  }
};

// Don't initialize analytics automatically - prevents errors with invalid config

// Auth providers (initialize lazily to avoid errors)
export const googleProvider = (() => {
  try {
    return new GoogleAuthProvider();
  } catch {
    return null;
  }
})();

export const facebookProvider = (() => {
  try {
    return new FacebookAuthProvider();
  } catch {
    return null;
  }
})();

// Analytics helper functions
export const logAnalyticsEvent = (eventName: string, eventParams?: Record<string, any>) => {
  // Silently skip analytics if Firebase is not configured
  if (!isFirebaseConfigured() || !analytics) {
    return;
  }
  
  try {
    firebaseLogEvent(analytics, eventName, eventParams);
  } catch (error) {
    // Silently fail - don't spam console
  }
};

// Predefined analytics events
export const AnalyticsEvents = {
  // Auth events
  LOGIN: 'login',
  SIGNUP: 'sign_up',
  LOGOUT: 'logout',
  SOCIAL_LOGIN: 'social_login',
  
  // Movie events
  VIEW_MOVIE: 'view_movie',
  ADD_FAVORITE: 'add_to_favorites',
  REMOVE_FAVORITE: 'remove_from_favorites',
  SEARCH_MOVIE: 'search_movie',
  
  // Navigation events
  PAGE_VIEW: 'page_view',
  NAVIGATE: 'navigate',
};

export default app;
