import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { HeroSection } from '../components/HeroSection';
import { MovieList } from '../components/MovieList';
import { useTMDB } from '../hooks/useTMDB';
import { useFavorites } from '../hooks/useFavorites';
import { useLanguage } from '../contexts/LanguageContext';
import { useAnalytics } from '../hooks/useAnalytics';

interface HomePageProps {
  onSelectMovie: (movieId: number) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onSelectMovie }) => {
  const { t } = useLanguage();
  const { trackPageView } = useAnalytics();
  const tmdb = useTMDB();
  const { isFavorite, toggleFavorite } = useFavorites();

  const popularMovies = tmdb.usePopularMovies();
  const nowPlayingMovies = tmdb.useNowPlayingMovies();
  const upcomingMovies = tmdb.useUpcomingMovies();
  const topRatedMovies = tmdb.useTopRatedMovies();

  // Track page view
  useEffect(() => {
    trackPageView('home');
  }, [trackPageView]);

  // Get featured movie (first popular movie)
  const featuredMovie = popularMovies.data[0];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      {/* Hero Section */}
      <HeroSection
        movie={featuredMovie}
        onPlayClick={onSelectMovie}
        onInfoClick={onSelectMovie}
      />

      {/* Movie Lists */}
      <motion.div
        className="relative -mt-32 pb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MovieList
            title={t.home.popular}
            movies={popularMovies.data}
            onSelectMovie={onSelectMovie}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            loading={popularMovies.loading}
            error={popularMovies.error}
          />

          <MovieList
            title={t.home.nowPlaying}
            movies={nowPlayingMovies.data}
            onSelectMovie={onSelectMovie}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            loading={nowPlayingMovies.loading}
            error={nowPlayingMovies.error}
          />

          <MovieList
            title={t.home.topRated}
            movies={topRatedMovies.data}
            onSelectMovie={onSelectMovie}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            loading={topRatedMovies.loading}
            error={topRatedMovies.error}
          />

          <MovieList
            title={t.home.upcoming}
            movies={upcomingMovies.data}
            onSelectMovie={onSelectMovie}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            loading={upcomingMovies.loading}
            error={upcomingMovies.error}
          />
        </div>
      </motion.div>
    </div>
  );
};
