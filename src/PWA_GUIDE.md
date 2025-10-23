# Progressive Web App (PWA) Setup Guide

MovieExplorer is now a fully-featured Progressive Web App! This guide explains the PWA features and how to use them.

> **Note:** PWA features require HTTPS and proper hosting. They will not work in preview/iframe environments like Figma. Deploy to a proper web server (Vercel, Netlify, etc.) for full PWA functionality.

## Features

### ✅ Offline Support
- **Service Worker Caching**: Static assets and previously viewed content are cached for offline access
- **Runtime Caching**: Movie data from TMDB API is cached for offline viewing
- **Smart Cache Strategy**: Network-first for API requests, cache-first for static assets

### ✅ App Installation
- **Install Prompt**: Users can install the app to their home screen
- **Standalone Mode**: Runs like a native app without browser chrome
- **App Shortcuts**: Quick access to Search and Favorites from home screen icon

### ✅ Offline Indicators
- **Connection Status**: Visual feedback when offline/online
- **Graceful Degradation**: App continues to work with cached content when offline

### ✅ Background Sync
- **Favorite Sync**: Favorite actions are queued and synced when back online
- **Auto-retry**: Failed network requests are automatically retried

### ✅ Push Notifications (Ready)
- Infrastructure ready for push notifications
- Notification permission handling
- Custom notification actions

## Installation

### Desktop (Chrome/Edge)
1. Visit the MovieExplorer website
2. Look for the install icon in the address bar
3. Click "Install" to add to your desktop

### Mobile (Android)
1. Open MovieExplorer in Chrome/Edge
2. Tap the menu (three dots)
3. Select "Add to Home screen"
4. Tap "Install" on the prompt

### Mobile (iOS)
1. Open MovieExplorer in Safari
2. Tap the Share button
3. Scroll and tap "Add to Home Screen"
4. Tap "Add"

## PWA Assets Needed

To complete the PWA setup, add these icon files to `/public/icons/`:

- `icon-72x72.png` (72x72px)
- `icon-96x96.png` (96x96px)
- `icon-128x128.png` (128x128px)
- `icon-144x144.png` (144x144px)
- `icon-152x152.png` (152x152px)
- `icon-192x192.png` (192x192px)
- `icon-384x384.png` (384x384px)
- `icon-512x512.png` (512x512px)

### Icon Requirements
- **Format**: PNG with transparency
- **Content**: MovieExplorer logo/branding
- **Safe Area**: Keep important content within 80% of the icon
- **Background**: Use solid color or simple gradient

## HTML Meta Tags

Add these meta tags to your `index.html`:

```html
<!-- PWA Meta Tags -->
<meta name="theme-color" content="#e50914">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="MovieExplorer">
<link rel="manifest" href="/manifest.json">
<link rel="apple-touch-icon" href="/icons/icon-192x192.png">

<!-- Splash Screens for iOS (Optional) -->
<link rel="apple-touch-startup-image" href="/splash/iphone5.png" media="(device-width: 320px) and (device-height: 568px)">
<link rel="apple-touch-startup-image" href="/splash/iphone6.png" media="(device-width: 375px) and (device-height: 667px)">
```

## Service Worker Configuration

### Cache Strategy
```javascript
// Static assets: Cache-first
- HTML, CSS, JS files
- Icons and images
- Manifest file

// API requests: Network-first
- TMDB API calls
- User data
- Real-time content
```

### Cache Versioning
The service worker uses versioned caches:
- `movieexplorer-v1` - Static cache
- `movieexplorer-runtime` - Runtime cache

When updating the app, increment the version number in `/public/sw.js`:
```javascript
const CACHE_NAME = 'movieexplorer-v2'; // Increment version
```

## Testing PWA Features

### Local Testing
1. Build the production version
2. Serve with HTTPS (required for service workers)
3. Open DevTools > Application > Service Workers
4. Check "Update on reload" for development

### Lighthouse Audit
1. Open Chrome DevTools
2. Go to Lighthouse tab
3. Select "Progressive Web App"
4. Run audit
5. Address any issues identified

### Testing Offline
1. Open the app in Chrome
2. Go to DevTools > Network tab
3. Select "Offline" from the throttling dropdown
4. Refresh and test app functionality

## Browser Support

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Service Worker | ✅ | ✅ | ✅ | ✅ |
| Add to Home Screen | ✅ | ✅ | ✅ | ✅ |
| Push Notifications | ✅ | ✅ | ✅* | ✅ |
| Background Sync | ✅ | ❌ | ❌ | ✅ |
| App Shortcuts | ✅ | ❌ | ❌ | ✅ |

*Safari iOS 16.4+

## Troubleshooting

### Service Worker Not Registering
- Ensure HTTPS is enabled (required except on localhost)
- Check browser console for errors
- Verify `/sw.js` is accessible

### Install Prompt Not Showing
- App must meet PWA criteria (HTTPS, manifest, service worker)
- User must interact with the site first
- Prompt may be delayed (5 seconds in our implementation)

### Offline Mode Not Working
- Clear cache and re-register service worker
- Check DevTools > Application > Cache Storage
- Ensure service worker is activated

### Icons Not Displaying
- Verify icon files exist in `/public/icons/`
- Check manifest.json paths are correct
- Ensure proper sizes and format (PNG)

## Performance Tips

1. **Keep Cache Small**: Don't cache everything, be selective
2. **Update Strategy**: Implement update notifications for users
3. **Lazy Loading**: Cache assets as they're accessed
4. **Compression**: Use compressed assets for faster caching
5. **Analytics**: Track offline usage and cache hit rates

## Security Considerations

- Service workers only work on HTTPS
- Regularly update cached content
- Validate cached data before use
- Implement cache expiration strategies
- Be mindful of sensitive data in cache

## Future Enhancements

- [ ] Push notification system for new movies
- [ ] Background sync for advanced offline features
- [ ] Share API integration
- [ ] App shortcuts customization
- [ ] Periodic background sync
- [ ] Badge API for notification counts

## Resources

- [MDN PWA Guide](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [Google PWA Checklist](https://web.dev/pwa-checklist/)
- [Service Worker Cookbook](https://serviceworke.rs/)
- [PWA Builder](https://www.pwabuilder.com/)

## License

MovieExplorer PWA implementation follows the same license as the main application.
