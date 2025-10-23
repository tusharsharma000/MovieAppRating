import React, { useState, useEffect } from 'react';
import { MovieCard } from '../components/MovieCard';
import { useFavorites } from '../hooks/useFavorites';
import { useLanguage } from '../contexts/LanguageContext';
import { useAnalytics } from '../hooks/useAnalytics';
import { tmdbFetch, tmdbEndpoints } from '../utils/tmdb';
import type { Movie } from '../types';

interface FavoritesPageProps {
  onSelectMovie: (movieId: number) => void;
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({ onSelectMovie }) => {
  const { t } = useLanguage();
  const { trackPageView } = useAnalytics();
  const { favorites, isFavorite, toggleFavorite, getFavoriteIds } = useFavorites();
  const [favoriteMovies, setFavoriteMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Track page view
  useEffect(() => {
    trackPageView('favorites');
  }, [trackPageView]);

  useEffect(() => {
    const fetchFavoriteMovies = async () => {
      const favoriteIds = getFavoriteIds();

      if (favoriteIds.length === 0) {
        setFavoriteMovies([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const moviePromises = favoriteIds.map((id) =>
          tmdbFetch<Movie>(tmdbEndpoints.movieDetails(id))
        );
        const movies = await Promise.all(moviePromises);
        setFavoriteMovies(movies);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load favorite movies');
      } finally {
        setLoading(false);
      }
    };

    fetchFavoriteMovies();
  }, [favorites, getFavoriteIds]);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black pb-12 pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl text-zinc-900 dark:text-white">
            {t.favorites.title}
          </h1>
          <p className="min-h-[1.5rem] text-zinc-600 dark:text-zinc-400">
            {favorites.length} {favorites.length === 1 ? t.search.movie : t.search.movies} {t.favorites.subtitle.toLowerCase()}
          </p>
        </div>

        {error && (
          <div className="rounded-lg bg-red-900/20 p-4 text-red-400">
            {t.common.error}: {error}
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {Array.from({ length: favorites.length || 6 }).map((_, index) => (
              <div
                key={index}
                className="aspect-[2/3] shimmer rounded-md bg-zinc-300 dark:bg-zinc-800"
              />
            ))}
          </div>
        )}

        {!loading && favoriteMovies.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="mb-4 text-6xl opacity-50">❤️</div>
            <h2 className="mb-2 min-h-[2.5rem] text-xl text-zinc-900 dark:text-white">{t.favorites.empty}</h2>
            <p className="min-h-[1.5rem] text-zinc-600 dark:text-zinc-400">{t.favorites.startAdding}</p>
          </div>
        )}

        {!loading && favoriteMovies.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {favoriteMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onSelect={onSelectMovie}
                isFavorite={isFavorite(movie.id)}
                onToggleFavorite={(id) => toggleFavorite(id, movie.title)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
