import React from 'react';
import { render, screen, fireEvent, waitFor } from '../../test-utils';
import { SearchBar } from '../SearchBar';

describe('SearchBar', () => {
  const mockOnSearch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('renders search input with placeholder', () => {
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText(/search movies/i);
    expect(input).toBeInTheDocument();
  });

  it('updates input value when user types', () => {
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText(/search movies/i) as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Inception' } });

    expect(input.value).toBe('Inception');
  });

  it('calls onSearch with debounced value after typing', async () => {
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText(/search movies/i);
    fireEvent.change(input, { target: { value: 'Inception' } });

    // Should not call immediately
    expect(mockOnSearch).not.toHaveBeenCalled();

    // Fast-forward time
    jest.advanceTimersByTime(500);

    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledWith('Inception');
    });
  });

  it('debounces multiple rapid changes', async () => {
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText(/search movies/i);

    fireEvent.change(input, { target: { value: 'I' } });
    jest.advanceTimersByTime(100);

    fireEvent.change(input, { target: { value: 'In' } });
    jest.advanceTimersByTime(100);

    fireEvent.change(input, { target: { value: 'Inc' } });
    jest.advanceTimersByTime(100);

    fireEvent.change(input, { target: { value: 'Ince' } });
    jest.advanceTimersByTime(100);

    fireEvent.change(input, { target: { value: 'Incep' } });

    // Should not have called yet
    expect(mockOnSearch).not.toHaveBeenCalled();

    // Fast-forward to complete debounce
    jest.advanceTimersByTime(500);

    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledTimes(1);
      expect(mockOnSearch).toHaveBeenCalledWith('Incep');
    });
  });

  it('clears search when clear button is clicked', async () => {
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText(/search movies/i) as HTMLInputElement;

    // Type something
    fireEvent.change(input, { target: { value: 'Inception' } });
    expect(input.value).toBe('Inception');

    // Click clear button
    const clearButton = screen.getByRole('button', { name: /clear/i });
    fireEvent.click(clearButton);

    expect(input.value).toBe('');

    // Fast-forward timers
    jest.advanceTimersByTime(500);

    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledWith('');
    });
  });

  it('only shows clear button when input has value', () => {
    render(<SearchBar onSearch={mockOnSearch} />);

    // Initially no clear button
    expect(screen.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument();

    const input = screen.getByPlaceholderText(/search movies/i);
    fireEvent.change(input, { target: { value: 'Test' } });

    // Clear button should appear
    expect(screen.getByRole('button', { name: /clear/i })).toBeInTheDocument();
  });

  it('renders search icon', () => {
    const { container } = render(<SearchBar onSearch={mockOnSearch} />);

    const searchIcon = container.querySelector('svg');
    expect(searchIcon).toBeInTheDocument();
  });

  it('handles empty string search', async () => {
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText(/search movies/i);

    // Type and then delete
    fireEvent.change(input, { target: { value: 'Test' } });
    fireEvent.change(input, { target: { value: '' } });

    jest.advanceTimersByTime(500);

    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledWith('');
    });
  });

  it('trims whitespace from search query', async () => {
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText(/search movies/i);
    fireEvent.change(input, { target: { value: '  Inception  ' } });

    jest.advanceTimersByTime(500);

    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledWith('Inception');
    });
  });
});
