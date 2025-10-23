// TMDB API Configuration and Helper Functions

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// TMDB API Key
const TMDB_API_KEY = 'e5c7683dd4ac23c1a315f6d7824fd813';

export const tmdbConfig = {
  baseUrl: TMDB_BASE_URL,
  imageBaseUrl: TMDB_IMAGE_BASE_URL,
  apiKey: TMDB_API_KEY,
};

// Image size helpers
export const getImageUrl = (path: string | null, size: 'w200' | 'w300' | 'w500' | 'w780' | 'original' = 'w500'): string => {
  if (!path) return '/placeholder-movie.png';
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
};

// API request helper
export const tmdbFetch = async <T,>(endpoint: string, params: Record<string, string> = {}): Promise<T> => {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.append('api_key', TMDB_API_KEY);
  
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });

  const response = await fetch(url.toString());
  
  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.statusText}`);
  }

  return response.json();
};

// API endpoints
export const tmdbEndpoints = {
  // Movie lists
  popular: '/movie/popular',
  nowPlaying: '/movie/now_playing',
  upcoming: '/movie/upcoming',
  topRated: '/movie/top_rated',
  
  // Movie details
  movieDetails: (movieId: number) => `/movie/${movieId}`,
  movieCredits: (movieId: number) => `/movie/${movieId}/credits`,
  movieVideos: (movieId: number) => `/movie/${movieId}/videos`,
  
  // Search
  searchMovie: '/search/movie',
  
  // Genres
  genres: '/genre/movie/list',
};
