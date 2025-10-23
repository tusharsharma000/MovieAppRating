import { useState, useEffect, useCallback } from 'react';
import { tmdbFetch, tmdbEndpoints } from '../utils/tmdb';
import type { Movie, MovieDetails, Credits, Video, TMDBResponse } from '../types';

export const useTMDB = () => {
  // Fetch popular movies
  const usePopularMovies = (page = 1) => {
    const [data, setData] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await tmdbFetch<TMDBResponse<Movie>>(tmdbEndpoints.popular, { page: page.toString() });
          setData(response.results);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to fetch popular movies');
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }, [page]);

    return { data, loading, error };
  };

  // Fetch now playing movies
  const useNowPlayingMovies = (page = 1) => {
    const [data, setData] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await tmdbFetch<TMDBResponse<Movie>>(tmdbEndpoints.nowPlaying, { page: page.toString() });
          setData(response.results);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to fetch now playing movies');
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }, [page]);

    return { data, loading, error };
  };

  // Fetch upcoming movies
  const useUpcomingMovies = (page = 1) => {
    const [data, setData] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await tmdbFetch<TMDBResponse<Movie>>(tmdbEndpoints.upcoming, { page: page.toString() });
          setData(response.results);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to fetch upcoming movies');
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }, [page]);

    return { data, loading, error };
  };

  // Fetch top rated movies
  const useTopRatedMovies = (page = 1) => {
    const [data, setData] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await tmdbFetch<TMDBResponse<Movie>>(tmdbEndpoints.topRated, { page: page.toString() });
          setData(response.results);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to fetch top rated movies');
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }, [page]);

    return { data, loading, error };
  };

  // Fetch movie details
  const useMovieDetails = (movieId: number | null) => {
    const [data, setData] = useState<MovieDetails | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      if (!movieId) {
        setLoading(false);
        return;
      }

      const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await tmdbFetch<MovieDetails>(tmdbEndpoints.movieDetails(movieId));
          setData(response);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to fetch movie details');
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }, [movieId]);

    return { data, loading, error };
  };

  // Fetch movie credits
  const useMovieCredits = (movieId: number | null) => {
    const [data, setData] = useState<Credits | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      if (!movieId) {
        setLoading(false);
        return;
      }

      const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await tmdbFetch<Credits>(tmdbEndpoints.movieCredits(movieId));
          setData(response);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to fetch movie credits');
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }, [movieId]);

    return { data, loading, error };
  };

  // Fetch movie videos
  const useMovieVideos = (movieId: number | null) => {
    const [data, setData] = useState<Video[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      if (!movieId) {
        setLoading(false);
        return;
      }

      const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await tmdbFetch<{ results: Video[] }>(tmdbEndpoints.movieVideos(movieId));
          setData(response.results);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to fetch movie videos');
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }, [movieId]);

    return { data, loading, error };
  };

  // Search movies
  const searchMovies = useCallback(async (query: string, page = 1): Promise<{ results: Movie[]; error: string | null }> => {
    if (!query.trim()) {
      return { results: [], error: null };
    }

    try {
      const response = await tmdbFetch<TMDBResponse<Movie>>(tmdbEndpoints.searchMovie, {
        query,
        page: page.toString(),
      });
      return { results: response.results, error: null };
    } catch (err) {
      return { results: [], error: err instanceof Error ? err.message : 'Failed to search movies' };
    }
  }, []);

  return {
    usePopularMovies,
    useNowPlayingMovies,
    useUpcomingMovies,
    useTopRatedMovies,
    useMovieDetails,
    useMovieCredits,
    useMovieVideos,
    searchMovies,
  };
};
