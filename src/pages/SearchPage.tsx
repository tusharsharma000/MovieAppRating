import React, { useState, useCallback, useEffect } from 'react';
import { SearchBar } from '../components/SearchBar';
import { MovieCard } from '../components/MovieCard';
import { useTMDB } from '../hooks/useTMDB';
import { useFavorites } from '../hooks/useFavorites';
import { useLanguage } from '../contexts/LanguageContext';
import { useAnalytics } from '../hooks/useAnalytics';
import type { Movie } from '../types';

interface SearchPageProps {
  onSelectMovie: (movieId: number) => void;
}

export const SearchPage: React.FC<SearchPageProps> = ({ onSelectMovie }) => {
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const { t } = useLanguage();
  const { trackPageView, trackSearch } = useAnalytics();
  const tmdb = useTMDB();
  const { isFavorite, toggleFavorite } = useFavorites();

  // Track page view
  useEffect(() => {
    trackPageView('search');
  }, [trackPageView]);

  const handleSearch = useCallback(
    async (query: string) => {
      if (!query.trim()) {
        setSearchResults([]);
        setHasSearched(false);
        setError(null);
        return;
      }

      setLoading(true);
      setHasSearched(true);
      const { results, error } = await tmdb.searchMovies(query);
      setSearchResults(results);
      setError(error);
      setLoading(false);

      // Track search analytics
      if (!error) {
        trackSearch(query, results.length);
      }
    },
    [tmdb, trackSearch]
  );

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black pb-12 pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-6 min-h-[3rem] text-3xl text-zinc-900 dark:text-white">
            {t.search.title}
          </h1>
          <SearchBar onSearch={handleSearch} />
        </div>

        {error && (
          <div className="rounded-lg bg-red-900/20 p-4 text-red-400">
            {t.common.error}: {error}
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {Array.from({ length: 12 }).map((_, index) => (
              <div
                key={index}
                className="aspect-[2/3] shimmer rounded-md bg-zinc-300 dark:bg-zinc-800"
              />
            ))}
          </div>
        )}

        {!loading && hasSearched && searchResults.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="mb-4 text-6xl opacity-50">🔍</div>
            <h2 className="mb-2 min-h-[2.5rem] text-xl text-zinc-900 dark:text-white">{t.search.noResults}</h2>
            <p className="min-h-[1.5rem] text-zinc-600 dark:text-zinc-400">{t.search.tryAgain}</p>
          </div>
        )}

        {!loading && !hasSearched && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="mb-4 text-6xl opacity-50">🎬</div>
            <h2 className="mb-2 min-h-[2.5rem] text-xl text-zinc-900 dark:text-white">{t.search.startSearching}</h2>
            <p className="min-h-[1.5rem] text-zinc-600 dark:text-zinc-400">{t.search.searchForMovies}</p>
          </div>
        )}

        {!loading && searchResults.length > 0 && (
          <div>
            <p className="mb-4 min-h-[1.5rem] text-zinc-600 dark:text-zinc-400">
              {t.search.found} {searchResults.length} {searchResults.length === 1 ? t.search.movie : t.search.movies}
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {searchResults.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onSelect={onSelectMovie}
                  isFavorite={isFavorite(movie.id)}
                  onToggleFavorite={(id) => toggleFavorite(id, movie.title)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
