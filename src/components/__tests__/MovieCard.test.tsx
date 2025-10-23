import React from 'react';
import { render, screen, fireEvent } from '../../test-utils';
import { MovieCard } from '../MovieCard';
import { Movie } from '../../types';
import * as useFavoritesHook from '../../hooks/useFavorites';

// Mock the hooks
jest.mock('../../hooks/useFavorites');
jest.mock('../../hooks/useAnalytics', () => ({
  useAnalytics: () => ({
    trackMovieView: jest.fn(),
  }),
}));

const mockMovie: Movie = {
  id: 1,
  title: 'Test Movie',
  overview: 'This is a test movie overview',
  poster_path: '/test-poster.jpg',
  backdrop_path: '/test-backdrop.jpg',
  release_date: '2024-01-01',
  vote_average: 8.5,
  vote_count: 1000,
  popularity: 100,
  genre_ids: [1, 2, 3],
  adult: false,
  original_language: 'en',
  original_title: 'Test Movie',
  video: false,
};

describe('MovieCard', () => {
  const mockOnClick = jest.fn();
  const mockToggleFavorite = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useFavoritesHook.useFavorites as jest.Mock).mockReturnValue({
      favorites: [],
      toggleFavorite: mockToggleFavorite,
      isFavorite: jest.fn().mockReturnValue(false),
    });
  });

  it('renders movie information correctly', () => {
    render(<MovieCard movie={mockMovie} onClick={mockOnClick} />);

    expect(screen.getByText('Test Movie')).toBeInTheDocument();
    expect(screen.getByText('8.5')).toBeInTheDocument();
    expect(screen.getByText('2024')).toBeInTheDocument();
  });

  it('displays poster image with correct src', () => {
    render(<MovieCard movie={mockMovie} onClick={mockOnClick} />);

    const image = screen.getByAltText('Test Movie');
    expect(image).toHaveAttribute('src', 'https://image.tmdb.org/t/p/w500/test-poster.jpg');
  });

  it('calls onClick when card is clicked', () => {
    render(<MovieCard movie={mockMovie} onClick={mockOnClick} />);

    const card = screen.getByRole('button', { name: /test movie/i });
    fireEvent.click(card);

    expect(mockOnClick).toHaveBeenCalledWith(mockMovie);
  });

  it('toggles favorite when heart button is clicked', () => {
    render(<MovieCard movie={mockMovie} onClick={mockOnClick} />);

    const favoriteButton = screen.getByRole('button', { name: /add to favorites/i });
    fireEvent.click(favoriteButton);

    expect(mockToggleFavorite).toHaveBeenCalledWith(mockMovie);
    expect(mockOnClick).not.toHaveBeenCalled();
  });

  it('shows filled heart icon when movie is favorited', () => {
    (useFavoritesHook.useFavorites as jest.Mock).mockReturnValue({
      favorites: [mockMovie],
      toggleFavorite: mockToggleFavorite,
      isFavorite: jest.fn().mockReturnValue(true),
    });

    render(<MovieCard movie={mockMovie} onClick={mockOnClick} />);

    const favoriteButton = screen.getByRole('button', { name: /remove from favorites/i });
    expect(favoriteButton).toBeInTheDocument();
  });

  it('handles missing poster_path gracefully', () => {
    const movieWithoutPoster = { ...mockMovie, poster_path: null };
    render(<MovieCard movie={movieWithoutPoster} onClick={mockOnClick} />);

    expect(screen.getByText('Test Movie')).toBeInTheDocument();
  });

  it('displays "N/A" for missing release year', () => {
    const movieWithoutDate = { ...mockMovie, release_date: '' };
    render(<MovieCard movie={movieWithoutDate} onClick={mockOnClick} />);

    expect(screen.getByText('N/A')).toBeInTheDocument();
  });

  it('formats vote average to one decimal place', () => {
    const movieWithVote = { ...mockMovie, vote_average: 7.89 };
    render(<MovieCard movie={movieWithVote} onClick={mockOnClick} />);

    expect(screen.getByText('7.9')).toBeInTheDocument();
  });
});
