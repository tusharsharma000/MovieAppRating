# MovieExplorer 🎬

A modern, client-side movie exploration application built with React and TypeScript, powered by The Movie Database (TMDB) API.

## Features

### Authentication & User Management
- ✅ **Social Login Support**: Simulated login with Google, Facebook, and Apple
- ✅ **Email/Password Registration & Login**: Traditional authentication flow
- ✅ **Client-side Validation**: Form validation for email and password
- ✅ **Persistent Sessions**: Login state maintained using Local Storage
- ✅ **Secure Logout**: Clear session mechanism

### Movie Discovery & Browsing
- ✅ **Curated Lists**: Popular, Now Playing, Upcoming, and Top-Rated movies
- ✅ **Search Functionality**: Find movies by title with real-time search
- ✅ **Movie Details**: Comprehensive information including:
  - Title, poster, and backdrop images
  - Release year, runtime, and genres
  - Synopsis and tagline
  - TMDB rating and vote count
  - Cast and crew information
  - Official trailers (when available)

### Favorites Management
- ✅ **Add to Favorites**: Save movies to your personal collection
- ✅ **View Favorites**: Dedicated page to browse saved movies
- ✅ **Remove Favorites**: Easy removal from your collection
- ✅ **Persistent Storage**: Favorites saved to Local Storage per user

### Technical Highlights
- ✨ **TypeScript**: Full type safety across the entire codebase
- ✨ **Custom Hooks**: Reusable hooks for forms, local storage, and TMDB API
- ✨ **Component Architecture**: Modular, reusable React components
- ✨ **Responsive Design**: Optimized for mobile and desktop
- ✨ **Performance Optimized**: Lazy loading, debounced search, and efficient rendering
- ✨ **Modern UI**: Clean, gradient-based design with smooth animations

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- A TMDB API Key (see setup instructions below)

### TMDB API Key Setup

1. Go to [The Movie Database (TMDB)](https://www.themoviedb.org/)
2. Create a free account or log in
3. Navigate to Settings → API
4. Request an API key (it's free!)
5. Copy your API key

### Installation

1. Open the file `/utils/tmdb.ts`
2. Replace `'YOUR_TMDB_API_KEY_HERE'` with your actual TMDB API key:

```typescript
const TMDB_API_KEY = 'your_actual_api_key_here';
```

3. Save the file and the application is ready to use!

## Usage

### First Time Users

1. **Register an Account**:
   - Click "Sign up" on the login page
   - Choose social login (Google/Facebook/Apple) for quick access
   - Or register with email and password (minimum 6 characters)

2. **Browse Movies**:
   - Explore curated lists on the home page
   - Click on any movie to view detailed information
   - Add movies to favorites by clicking the heart icon

3. **Search Movies**:
   - Navigate to the Search page
   - Type in a movie title
   - Results appear automatically as you type

4. **Manage Favorites**:
   - Navigate to the Favorites page
   - View all your saved movies
   - Remove movies by clicking the heart icon

### Returning Users

- Simply log in with your credentials
- Your favorites are automatically loaded from Local Storage

## Project Structure

```
├── App.tsx                 # Main application component
├── components/             # Reusable UI components
│   ├── MovieCard.tsx
│   ├── MovieList.tsx
│   ├── Navigation.tsx
│   ├── SearchBar.tsx
│   └── SocialLoginButton.tsx
├── pages/                  # Page components
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── HomePage.tsx
│   ├── SearchPage.tsx
│   ├── FavoritesPage.tsx
│   └── MovieDetailPage.tsx
├── contexts/               # React contexts
│   └── AuthContext.tsx
├── hooks/                  # Custom React hooks
│   ├── useForm.ts
│   ├── useLocalStorage.ts
│   ├── useTMDB.ts
│   └── useFavorites.ts
├── utils/                  # Utility functions
│   ├── auth.ts
│   ├── storage.ts
│   └── tmdb.ts
└── types/                  # TypeScript type definitions
    └── index.ts
```

## Key Technologies

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Motion (Framer Motion)**: Smooth animations and micro-interactions
- **TMDB API**: Movie data source
- **Local Storage**: Client-side data persistence
- **Lucide React**: Beautiful icon library
- **Progressive Web App (PWA)**: Offline support and installable app

## PWA Features

MovieExplorer is a Progressive Web App with enhanced capabilities:

- 📱 **Installable**: Add to home screen on mobile and desktop
- 🔄 **Offline Support**: Browse cached movies without internet
- 🚀 **Fast Loading**: Service worker caching for instant loads
- 🔔 **Notifications**: Ready for push notifications (when deployed)

> **Note:** PWA features require HTTPS and are only available when deployed to a proper hosting environment (Vercel, Netlify, etc.). They will not work in development preview or iframe environments.

For complete PWA setup instructions, see [PWA_GUIDE.md](./PWA_GUIDE.md)

## Architecture Highlights

### Custom Hooks
- `useForm`: Form state management with validation
- `useLocalStorage`: Type-safe Local Storage wrapper
- `useTMDB`: TMDB API integration with loading states
- `useFavorites`: Favorites management with persistence

### Authentication Flow
- User registration stores hashed passwords in Local Storage
- Social login creates/retrieves user accounts
- Session tokens maintain login state
- Per-user data isolation for favorites

### State Management
- Context API for global auth state
- Local component state for UI interactions
- Local Storage for data persistence
- No external state management libraries required

## Performance Optimizations

- **Code Organization**: Modular components for easy maintenance
- **Debounced Search**: Reduces API calls during typing
- **Lazy Loading**: Efficient data fetching
- **Memoization**: Prevents unnecessary re-renders
- **Responsive Images**: Optimized image loading from TMDB

## Design Features

- **Gradient Accents**: Modern blue-to-purple gradients
- **Dark Theme**: Eye-friendly dark color scheme
- **Smooth Animations**: Hover effects and transitions
- **Responsive Layout**: Mobile-first design
- **Accessible UI**: Proper ARIA labels and semantic HTML

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Important Notes

⚠️ **Development Use Only**: This application uses simulated authentication and is not suitable for production use or storing sensitive data.

⚠️ **API Key Security**: The TMDB API key is exposed in the frontend code. For production applications, use a backend proxy to secure API keys.

⚠️ **Local Storage**: All data is stored locally in the browser. Clearing browser data will delete all user accounts and favorites.

## Future Enhancements

Potential features to add:
- Dark/Light mode toggle
- Internationalization (i18n) support
- Progressive Web App (PWA) features
- User profile customization
- Movie recommendations
- Watch lists and custom collections
- Advanced filtering and sorting

## License

This project is created for educational and demonstration purposes.

## Credits

- Movie data provided by [The Movie Database (TMDB)](https://www.themoviedb.org/)
- Icons by [Lucide](https://lucide.dev/)
- UI components built with [Tailwind CSS](https://tailwindcss.com/)
