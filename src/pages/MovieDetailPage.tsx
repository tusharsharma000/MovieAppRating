import React, { useMemo, useEffect } from 'react';
import { ArrowLeft, Calendar, Clock, Star, Heart } from 'lucide-react';
import { useTMDB } from '../hooks/useTMDB';
import { useFavorites } from '../hooks/useFavorites';
import { useAnalytics } from '../hooks/useAnalytics';
import { useLanguage } from '../contexts/LanguageContext';
import { getImageUrl } from '../utils/tmdb';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface MovieDetailPageProps {
  movieId: number;
  onBack: () => void;
}

export const MovieDetailPage: React.FC<MovieDetailPageProps> = ({ movieId, onBack }) => {
  const { t } = useLanguage();
  const { trackMovieView, trackPageView } = useAnalytics();
  const tmdb = useTMDB();
  const { isFavorite, toggleFavorite } = useFavorites();

  const movieDetails = tmdb.useMovieDetails(movieId);
  const movieCredits = tmdb.useMovieCredits(movieId);
  const movieVideos = tmdb.useMovieVideos(movieId);

  // Track page view and movie view
  useEffect(() => {
    trackPageView('movie_detail');
    
    if (movieDetails.data) {
      trackMovieView(movieId, movieDetails.data.title);
    }
  }, [trackPageView, trackMovieView, movieId, movieDetails.data]);

  const trailer = useMemo(() => {
    if (!movieVideos.data || movieVideos.data.length === 0) return null;
    return movieVideos.data.find(
      (video) => video.type === 'Trailer' && video.site === 'YouTube' && video.official
    ) || movieVideos.data.find((video) => video.type === 'Trailer' && video.site === 'YouTube');
  }, [movieVideos.data]);

  const formatRuntime = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  if (movieDetails.loading) {
    return (
      <div className="min-h-screen bg-zinc-900 dark:bg-zinc-900 light:bg-zinc-50">
        <div className="animate-pulse">
          <div className="h-96 bg-zinc-800 dark:bg-zinc-800 light:bg-zinc-200" />
          <div className="mx-auto max-w-7xl px-4 py-8">
            <div className="mb-4 h-12 w-3/4 rounded bg-zinc-800 dark:bg-zinc-800 light:bg-zinc-200" />
            <div className="h-6 w-1/4 rounded bg-zinc-800 dark:bg-zinc-800 light:bg-zinc-200" />
          </div>
        </div>
      </div>
    );
  }

  if (movieDetails.error || !movieDetails.data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-900 dark:bg-zinc-900 light:bg-zinc-50">
        <div className="text-center">
          <h2 className="mb-4 text-white dark:text-white light:text-zinc-900">{t.common.error}</h2>
          <button
            onClick={onBack}
            className="rounded-lg bg-blue-600 px-6 py-2 text-white transition-colors hover:bg-blue-700"
          >
            {t.movie.backToHome}
          </button>
        </div>
      </div>
    );
  }

  const movie = movieDetails.data;
  const mainCast = movieCredits.data?.cast.slice(0, 10) || [];
  const director = movieCredits.data?.crew.find((person) => person.job === 'Director');

  return (
    <div className="min-h-screen bg-zinc-900 dark:bg-zinc-900 light:bg-zinc-50">
      {/* Backdrop */}
      <div className="relative h-96 overflow-hidden">
        {movie.backdrop_path && (
          <>
            <ImageWithFallback
              src={getImageUrl(movie.backdrop_path, 'original')}
              alt={movie.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/60 to-transparent" />
          </>
        )}

        <button
          onClick={onBack}
          className="absolute left-4 top-4 flex min-w-[150px] items-center justify-center gap-2 rounded-lg bg-black/60 px-4 py-2 text-white backdrop-blur-sm transition-all hover:bg-black/80"
        >
          <ArrowLeft className="h-5 w-5 flex-shrink-0" />
          <span>{t.movie.backToHome}</span>
        </button>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 pb-12">
        <div className="relative -mt-32 flex flex-col gap-8 md:flex-row">
          {/* Poster */}
          <div className="flex-shrink-0">
            <div className="w-64 overflow-hidden rounded-lg shadow-2xl">
              <ImageWithFallback
                src={getImageUrl(movie.poster_path, 'w500')}
                alt={movie.title}
                className="w-full"
              />
            </div>
          </div>

          {/* Details */}
          <div className="flex-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="mb-2 text-white">{movie.title}</h1>
                {movie.tagline && (
                  <p className="mb-4 italic text-zinc-400">{movie.tagline}</p>
                )}
              </div>
              <button
                onClick={() => toggleFavorite(movie.id, movie.title)}
                className="flex-shrink-0 rounded-full bg-zinc-800 p-3 transition-all hover:bg-zinc-700 dark:bg-zinc-800 light:bg-zinc-200"
                title={isFavorite(movie.id) ? t.movie.removeFromFavorites : t.movie.addToFavorites}
              >
                <Heart
                  className={`h-6 w-6 transition-colors ${
                    isFavorite(movie.id) ? 'fill-red-500 text-red-500' : 'text-white dark:text-white light:text-zinc-900'
                  }`}
                />
              </button>
            </div>

            <div className="mb-6 flex flex-wrap gap-4">
              {movie.release_date && (
                <div className="flex items-center gap-2 text-zinc-400">
                  <Calendar className="h-5 w-5" />
                  <span>{new Date(movie.release_date).getFullYear()}</span>
                </div>
              )}
              {movie.runtime > 0 && (
                <div className="flex items-center gap-2 text-zinc-400">
                  <Clock className="h-5 w-5" />
                  <span>{formatRuntime(movie.runtime)}</span>
                </div>
              )}
              {movie.vote_average > 0 && (
                <div className="flex items-center gap-2 text-zinc-400">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span>{movie.vote_average.toFixed(1)}/10</span>
                  <span className="text-zinc-500">({movie.vote_count} votes)</span>
                </div>
              )}
            </div>

            {movie.genres.length > 0 && (
              <div className="mb-6 flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="rounded-full bg-zinc-800 px-3 py-1 text-zinc-300"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            <div className="mb-6">
              <h2 className="mb-2 text-white">Overview</h2>
              <p className="text-zinc-400">{movie.overview || 'No overview available.'}</p>
            </div>

            {director && (
              <div className="mb-6">
                <h3 className="mb-1 text-white">Director</h3>
                <p className="text-zinc-400">{director.name}</p>
              </div>
            )}

            {/* Trailer */}
            {trailer && (
              <div className="mb-8">
                <h2 className="mb-4 text-white">Trailer</h2>
                <div className="aspect-video overflow-hidden rounded-lg">
                  <iframe
                    src={`https://www.youtube.com/embed/${trailer.key}`}
                    title={trailer.name}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
              </div>
            )}

            {/* Cast */}
            {mainCast.length > 0 && (
              <div>
                <h2 className="mb-4 text-white">Cast</h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {mainCast.map((actor) => (
                    <div key={actor.id} className="overflow-hidden rounded-lg bg-zinc-800">
                      <div className="aspect-[2/3] overflow-hidden bg-zinc-700">
                        {actor.profile_path ? (
                          <ImageWithFallback
                            src={getImageUrl(actor.profile_path, 'w200')}
                            alt={actor.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-4xl text-zinc-600">
                            👤
                          </div>
                        )}
                      </div>
                      <div className="p-3">
                        <p className="truncate text-white">{actor.name}</p>
                        <p className="truncate text-zinc-400">{actor.character}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
