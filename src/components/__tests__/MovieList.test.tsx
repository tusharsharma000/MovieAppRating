import React from 'react';
import { render, screen } from '../../test-utils';
import { MovieList } from '../MovieList';
import { Movie } from '../../types';

// Mock the MovieCard component
jest.mock('../MovieCard', () => ({
  MovieCard: ({ movie, onClick }: any) => (
    <div data-testid={`movie-card-${movie.id}`} onClick={() => onClick(movie)}>
      {movie.title}
    </div>
  ),
}));

const mockMovies: Movie[] = [
  {
    id: 1,
    title: 'Movie 1',
    overview: 'Overview 1',
    poster_path: '/poster1.jpg',
    backdrop_path: '/backdrop1.jpg',
    release_date: '2024-01-01',
    vote_average: 8.5,
    vote_count: 1000,
    popularity: 100,
    genre_ids: [1, 2],
    adult: false,
    original_language: 'en',
    original_title: 'Movie 1',
    video: false,
  },
  {
    id: 2,
    title: 'Movie 2',
    overview: 'Overview 2',
    poster_path: '/poster2.jpg',
    backdrop_path: '/backdrop2.jpg',
    release_date: '2024-02-01',
    vote_average: 7.5,
    vote_count: 500,
    popularity: 80,
    genre_ids: [3, 4],
    adult: false,
    original_language: 'en',
    original_title: 'Movie 2',
    video: false,
  },
];

describe('MovieList', () => {
  const mockOnMovieClick = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders all movies in the list', () => {
    render(<MovieList movies={mockMovies} onMovieClick={mockOnMovieClick} />);

    expect(screen.getByTestId('movie-card-1')).toBeInTheDocument();
    expect(screen.getByTestId('movie-card-2')).toBeInTheDocument();
    expect(screen.getByText('Movie 1')).toBeInTheDocument();
    expect(screen.getByText('Movie 2')).toBeInTheDocument();
  });

  it('renders empty state when no movies provided', () => {
    render(<MovieList movies={[]} onMovieClick={mockOnMovieClick} />);

    // The component should render but with no movie cards
    expect(screen.queryByTestId(/movie-card-/)).not.toBeInTheDocument();
  });

  it('passes onClick handler to MovieCard components', () => {
    render(<MovieList movies={mockMovies} onMovieClick={mockOnMovieClick} />);

    const firstMovie = screen.getByTestId('movie-card-1');
    firstMovie.click();

    expect(mockOnMovieClick).toHaveBeenCalledWith(mockMovies[0]);
  });

  it('renders correct number of movie cards', () => {
    render(<MovieList movies={mockMovies} onMovieClick={mockOnMovieClick} />);

    const movieCards = screen.getAllByTestId(/movie-card-/);
    expect(movieCards).toHaveLength(2);
  });

  it('handles single movie correctly', () => {
    render(<MovieList movies={[mockMovies[0]]} onMovieClick={mockOnMovieClick} />);

    expect(screen.getByTestId('movie-card-1')).toBeInTheDocument();
    expect(screen.queryByTestId('movie-card-2')).not.toBeInTheDocument();
  });

  it('maintains proper grid layout structure', () => {
    const { container } = render(<MovieList movies={mockMovies} onMovieClick={mockOnMovieClick} />);

    const grid = container.firstChild;
    expect(grid).toHaveClass('grid');
  });
});
