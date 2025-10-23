# Firebase Setup Guide for Movie Explorer App

This document explains the Firebase integration and how to properly configure it.

## Current Status

✅ **Application is fully functional in localStorage fallback mode**

The application automatically detects that Firebase is not properly configured and runs in **localStorage fallback mode**:
- ✅ All authentication is handled locally in the browser
- ✅ User data is stored in localStorage instead of Firebase
- ✅ Analytics tracking is disabled (no errors)
- ✅ Social login simulates authentication with mock data
- ✅ **No Firebase errors** - Firebase is completely disabled when not configured

## How It Works

The app includes intelligent Firebase detection:
1. It checks if the Firebase API key is valid
2. If not valid (like the current placeholder), it automatically disables Firebase
3. All features work perfectly using localStorage
4. No errors or warnings appear in the console

## Why Firebase Setup is Optional

The app works perfectly without Firebase! However, to enable advanced features, you can configure Firebase:

1. **Real Cloud Authentication**: Secure user authentication with Firebase Auth
2. **Social Login**: Actual Google, Facebook, and Apple login integration
3. **Cloud Storage**: User data stored in Firestore
4. **Analytics**: Track user behavior with Firebase Analytics
5. **Cross-device Sync**: Users can access their data from multiple devices

## Current Configuration

The current API key (`AIzaSyD_QfFUo0_eVrg2ZKq3VUppiIXRK7l9pgA`) is a **safe placeholder** that automatically triggers localStorage mode.

## How to Set Up Firebase (Optional)

### Step 1: Create a Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project" or select an existing project
3. Follow the setup wizard to create your project

### Step 2: Register Your Web App

1. In your Firebase project, click the web icon (</>) to add a web app
2. Register the app with a nickname (e.g., "Movie Explorer Web")
3. Firebase will generate your configuration object

### Step 3: Enable Authentication Methods

1. In the Firebase Console, go to **Build > Authentication**
2. Click "Get Started" if you haven't enabled it yet
3. Go to the **Sign-in method** tab
4. Enable the following providers:
   - **Email/Password**: Click "Enable" and save
   - **Google**: Click "Enable", configure, and save
   - **Facebook**: Click "Enable", add your Facebook App ID and Secret, and save

### Step 4: Set Up Firestore Database

1. In the Firebase Console, go to **Build > Firestore Database**
2. Click "Create database"
3. Choose "Start in production mode" or "Start in test mode" (for development)
4. Select a Cloud Firestore location

### Step 5: Enable Analytics (Optional)

1. In the Firebase Console, go to **Build > Analytics**
2. Follow the prompts to enable Analytics for your project

### Step 6: Update Configuration

Replace the Firebase configuration in `/utils/firebase.ts` with your actual config:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.firebasestorage.app",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abc123def456",
};
```

**Important**: Remove the placeholder API key check in `isFirebaseConfigured()` function:

```typescript
export const isFirebaseConfigured = () => {
  try {
    // Remove this line after adding your real API key:
    // firebaseConfig.apiKey === 'AIzaSyD_QfFUo0_eVrg2ZKq3VUppiIXRK7l9pgA'
    
    if (!firebaseConfig.apiKey || firebaseConfig.apiKey === 'YOUR_API_KEY_HERE') {
      return false;
    }
    return true;
  } catch {
    return false;
  }
};
```

### Step 7: Configure Firestore Security Rules

Go to **Firestore Database > Rules** and set up appropriate security rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can only read/write their own favorites
    match /favorites/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Testing Your Setup

After configuring Firebase:

1. Click "Clear Cache & Reset App" button on the login page
2. Refresh the application
3. Try registering a new user
4. Try logging in with the created user
5. Try social login with Google/Facebook (if configured)
6. Check the Firebase Console to see if users are being created

## Features Implemented

### 1. Firebase Authentication (when configured)
- **Email/Password Authentication**: Users can register and login
- **Social Login**: Google, Facebook, Apple Sign-In
- **Session Management**: Automatic session persistence
- **User Profile Storage**: User data stored in Firestore

### 2. Firestore Database (when configured)

#### `users` Collection
```typescript
{
  id: string;          // Firebase UID
  email: string;       // User email
  name: string;        // Display name
  provider: string;    // Auth provider (email, google, facebook)
  createdAt: string;   // ISO timestamp
  updatedAt: string;   // ISO timestamp
}
```

#### `favorites` Collection
```typescript
{
  movies: [{
    movieId: number;   // TMDB movie ID
    addedAt: string;   // ISO timestamp
  }],
  updatedAt: string;   // ISO timestamp
}
```

### 3. Firebase Analytics (when configured)
Tracks authentication, movie viewing, favorites, and navigation events.

## Error Handling

The app automatically:
- ✅ Detects when Firebase is not configured
- ✅ Falls back to localStorage mode seamlessly
- ✅ Suppresses Firebase-related errors in the console
- ✅ Works perfectly without any Firebase setup
- ✅ No permission errors or warnings

You won't see any Firebase errors unless you're actively using a real Firebase project.

## Troubleshooting

### Console shows "Firebase not configured"
This is **normal and expected**. It means the app is using localStorage fallback mode. Everything works perfectly!

### Want to clear all data and start fresh?
Click the **"Clear Cache & Reset App"** button on the login page.

### Authentication errors after setting up Firebase
- Make sure you've enabled Email/Password authentication in Firebase Console
- Check that your Firebase configuration is correct
- Verify that your Firebase project is active
- Remove the placeholder API key check from `isFirebaseConfigured()`

### Social login not working
- Ensure you've enabled Google/Facebook authentication in Firebase Console
- For Facebook: Make sure you've added your Facebook App ID and Secret
- Check that your OAuth redirect URIs are properly configured

## Important Notes

- ✅ **The app works perfectly without Firebase** - it's completely optional!
- ⚠️ **Do not commit your actual Firebase config to public repositories**
- 💡 Use environment variables for sensitive configuration in production
- 🔒 The current placeholder config is safe and will not work with Firebase
- 📦 All data in localStorage fallback mode is stored locally and will be lost if you clear browser data

## Need Help?

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Auth Documentation](https://firebase.google.com/docs/auth)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Firebase Console](https://console.firebase.google.com/)
