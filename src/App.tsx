import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { HomePage } from './pages/HomePage';
import { SearchPage } from './pages/SearchPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { MovieDetailPage } from './pages/MovieDetailPage';
import { Navigation } from './components/Navigation';
import { InstallPrompt } from './components/InstallPrompt';
import { OfflineIndicator } from './components/OfflineIndicator';
import { registerServiceWorker } from './utils/pwa';

// Suppress Firebase and PWA-related errors in console when not configured
if (typeof window !== 'undefined') {
  const originalError = console.error;
  console.error = (...args: any[]) => {
    const message = args[0]?.toString() || '';
    // Filter out Firebase permission, config errors, and service worker errors
    if (
      message.includes('PERMISSION_DENIED') ||
      message.includes('installations/request-failed') ||
      message.includes('analytics/config-fetch-failed') ||
      message.includes('FirebaseError') ||
      message.includes('Expected first argument to collection()') ||
      message.includes('invalid-argument') ||
      message.includes('Service Worker registration failed') ||
      message.includes('Failed to register a ServiceWorker')
    ) {
      return; // Suppress these errors
    }
    originalError.apply(console, args);
  };

  const originalWarn = console.warn;
  console.warn = (...args: any[]) => {
    const message = args[0]?.toString() || '';
    // Filter out Firebase-related warnings
    if (
      message.includes('Firebase') ||
      message.includes('Firestore') ||
      message.includes('syncing favorites')
    ) {
      return; // Suppress these warnings
    }
    originalWarn.apply(console, args);
  };
}

type Page = 'home' | 'search' | 'favorites' | 'movieDetail';
type AuthPage = 'login' | 'register';

const MainApp: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [authPage, setAuthPage] = useState<AuthPage>('login');
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);

  // Register service worker for PWA functionality
  useEffect(() => {
    // Check if we're in a PWA-compatible environment
    const isProduction = window.location.protocol === 'https:' || 
                        window.location.hostname === 'localhost';
    
    if (!isProduction || window.location.hostname.includes('figma')) {
      console.log(
        '%c🎬 MovieExplorer',
        'font-size: 16px; font-weight: bold; color: #e50914;',
        '\n\n📱 PWA features are available only when deployed to production.\n' +
        'Deploy to Vercel, Netlify, or another HTTPS host to enable:\n' +
        '  • Offline support\n' +
        '  • Install to home screen\n' +
        '  • Push notifications\n\n' +
        'See DEPLOYMENT.md for setup instructions.\n'
      );
      return;
    }

    // Register service worker with error handling
    registerServiceWorker().catch((error) => {
      console.log('PWA features not available:', error);
    });
  }, []);

  const handleSelectMovie = (movieId: number) => {
    setSelectedMovieId(movieId);
    setCurrentPage('movieDetail');
  };

  const handleBackFromDetail = () => {
    setSelectedMovieId(null);
    setCurrentPage('home');
  };

  const handleNavigate = (page: 'home' | 'search' | 'favorites') => {
    setCurrentPage(page);
    setSelectedMovieId(null);
  };

  // Show auth pages if not authenticated
  if (!isAuthenticated) {
    return authPage === 'login' ? (
      <LoginPage onNavigateToRegister={() => setAuthPage('register')} />
    ) : (
      <RegisterPage onNavigateToLogin={() => setAuthPage('login')} />
    );
  }

  // Show main application
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {currentPage !== 'movieDetail' && (
        <Navigation currentPage={currentPage as 'home' | 'search' | 'favorites'} onNavigate={handleNavigate} />
      )}

      {currentPage === 'home' && <HomePage onSelectMovie={handleSelectMovie} />}
      {currentPage === 'search' && <SearchPage onSelectMovie={handleSelectMovie} />}
      {currentPage === 'favorites' && <FavoritesPage onSelectMovie={handleSelectMovie} />}
      {currentPage === 'movieDetail' && selectedMovieId && (
        <MovieDetailPage movieId={selectedMovieId} onBack={handleBackFromDetail} />
      )}

      {/* PWA Components */}
      <InstallPrompt />
      <OfflineIndicator />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <MainApp />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
