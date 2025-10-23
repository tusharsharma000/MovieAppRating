# Deployment Guide

This guide covers deploying MovieExplorer to production environments where all features (including PWA) will work properly.

## Quick Deploy Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Vercel will auto-detect the React app and deploy

**PWA Setup on Vercel:**
- Ensure `/public/sw.js` and `/public/manifest.json` are committed
- Add icon files to `/public/icons/`
- HTTPS is automatic on Vercel
- Service worker will auto-register on first visit

### Netlify

1. Push your code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Click "Add new site"
4. Connect your repository
5. Build command: `npm run build` (or default)
6. Publish directory: `dist` (or your build output)

**PWA Setup on Netlify:**
- Create `netlify.toml` in root:
```toml
[[headers]]
  for = "/sw.js"
  [headers.values]
    Cache-Control = "no-cache"
    
[[headers]]
  for = "/manifest.json"
  [headers.values]
    Content-Type = "application/manifest+json"
```

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```
3. Set homepage in package.json: `"homepage": "https://yourusername.github.io/movieexplorer"`
4. Run: `npm run deploy`

**Note:** GitHub Pages may have limitations with service workers. Vercel/Netlify recommended.

## Environment Variables

If using environment variables for API keys:

1. Create `.env` file (don't commit):
```
VITE_TMDB_API_KEY=your_api_key_here
```

2. Update `/utils/tmdb.ts`:
```typescript
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || 'YOUR_TMDB_API_KEY_HERE';
```

3. Add environment variable to your hosting platform:
   - **Vercel**: Settings → Environment Variables
   - **Netlify**: Site settings → Build & deploy → Environment

## PWA Icon Setup

Before deploying, create PWA icons:

### Using an Icon Generator

1. Visit [PWA Builder](https://www.pwabuilder.com/imageGenerator)
2. Upload your app logo (512x512px recommended)
3. Download the generated icon pack
4. Extract to `/public/icons/`

### Manual Creation

Create these sizes from your logo:
- 72x72, 96x96, 128x128, 144x144
- 152x152, 192x192, 384x384, 512x512

Save as PNG with transparency in `/public/icons/`

## Pre-Deployment Checklist

- [ ] TMDB API key configured
- [ ] PWA icons added to `/public/icons/`
- [ ] manifest.json name/description updated
- [ ] Service worker scope verified
- [ ] Build tested locally (`npm run build`)
- [ ] All tests passing (`npm test`)
- [ ] Environment variables configured on host

## Post-Deployment Verification

### Test PWA Features

1. **Service Worker:**
   - Open DevTools → Application → Service Workers
   - Verify status shows "activated and running"

2. **Manifest:**
   - Application → Manifest
   - Check all fields populated correctly

3. **Installability:**
   - Look for install icon in address bar
   - Install and test standalone mode

4. **Offline Mode:**
   - DevTools → Network → Offline
   - Verify cached content loads

5. **Lighthouse Audit:**
   - DevTools → Lighthouse
   - Run PWA audit
   - Score should be 90+ for PWA

## Troubleshooting

### Service Worker Not Registering

**Issue:** SW registration fails  
**Solution:** 
- Ensure HTTPS (required except localhost)
- Check `/sw.js` is accessible at root
- Clear browser cache and hard reload

### Install Prompt Not Showing

**Issue:** Install banner doesn't appear  
**Solution:**
- Verify PWA criteria met (Lighthouse audit)
- Check manifest.json is valid
- May need user interaction first
- Some browsers delay prompt

### Icons Not Displaying

**Issue:** Default browser icon shown  
**Solution:**
- Verify icon paths in manifest.json
- Check icons exist at specified paths
- Use absolute paths: `/icons/icon-192x192.png`
- Clear cache and reinstall

### Offline Mode Not Working

**Issue:** App doesn't work offline  
**Solution:**
- Check service worker cache strategy
- Verify static assets in cache
- Check console for SW errors
- Try unregister and re-register SW

## Performance Optimization

### Lighthouse Recommendations

1. **Enable compression** (automatic on Vercel/Netlify)
2. **Optimize images** - Use WebP format when possible
3. **Code splitting** - Already handled by Vite
4. **Cache static assets** - Service worker handles this

### Custom Domain (Optional)

#### Vercel
1. Domains → Add domain
2. Enter your domain
3. Follow DNS configuration steps

#### Netlify
1. Domain settings → Add custom domain
2. Enter your domain
3. Configure DNS (A record or CNAME)

## Monitoring

Consider adding analytics:

1. **Google Analytics:**
```typescript
// Add to index.html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
```

2. **Vercel Analytics:**
```bash
npm install @vercel/analytics
```

3. **Error Tracking:**
- Sentry
- LogRocket
- Rollbar

## Security Headers

Add security headers via hosting platform:

**Vercel** (`vercel.json`):
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "origin-when-cross-origin" }
      ]
    }
  ]
}
```

**Netlify** (`netlify.toml`):
```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "origin-when-cross-origin"
```

## Continuous Deployment

Both Vercel and Netlify support automatic deployments:

1. **Main branch**: Auto-deploys to production
2. **Pull requests**: Preview deployments
3. **Other branches**: Development deployments

Configure in your hosting platform's Git settings.

## Support

For deployment issues:
- Vercel: [vercel.com/support](https://vercel.com/support)
- Netlify: [netlify.com/support](https://netlify.com/support)
- GitHub Pages: [GitHub Docs](https://docs.github.com/en/pages)

---

**Remember:** Always test PWA features in production, not in preview environments!
