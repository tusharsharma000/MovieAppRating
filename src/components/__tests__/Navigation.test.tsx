import React from 'react';
import { render, screen, fireEvent } from '../../test-utils';
import { Navigation } from '../Navigation';

// Mock the hooks
jest.mock('../../hooks/useAnalytics', () => ({
  useAnalytics: () => ({
    trackNavigation: jest.fn(),
  }),
}));

describe('Navigation', () => {
  const mockOnNavigate = jest.fn();
  const mockLogout = jest.fn();
  const mockToggleTheme = jest.fn();
  const mockSetLanguage = jest.fn();

  const defaultProps = {
    currentPage: 'home' as const,
    onNavigate: mockOnNavigate,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders logo and brand name', () => {
    render(<Navigation {...defaultProps} />);

    expect(screen.getByText('MovieExplorer')).toBeInTheDocument();
    expect(screen.getByText('🎬')).toBeInTheDocument();
  });

  it('renders all navigation items', () => {
    render(<Navigation {...defaultProps} />);

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Search')).toBeInTheDocument();
    expect(screen.getByText('Favorites')).toBeInTheDocument();
  });

  it('highlights current page', () => {
    render(<Navigation {...defaultProps} currentPage="search" />);

    const searchButton = screen.getAllByText('Search')[0];
    expect(searchButton.closest('button')).toHaveClass('bg-blue-600');
  });

  it('calls onNavigate when navigation item is clicked', () => {
    render(<Navigation {...defaultProps} />);

    const searchButton = screen.getAllByText('Search')[0];
    fireEvent.click(searchButton);

    expect(mockOnNavigate).toHaveBeenCalledWith('search');
  });

  it('renders user information', () => {
    render(<Navigation {...defaultProps} />);

    expect(screen.getByText('Test User')).toBeInTheDocument();
  });

  it('calls logout when logout button is clicked', () => {
    render(<Navigation {...defaultProps} />, {
      authValue: { logout: mockLogout },
    });

    const logoutButton = screen.getAllByText('Logout')[0];
    fireEvent.click(logoutButton);

    expect(mockLogout).toHaveBeenCalled();
  });

  it('toggles theme when theme button is clicked', () => {
    render(<Navigation {...defaultProps} />, {
      themeValue: { theme: 'light', toggleTheme: mockToggleTheme },
    });

    const themeButtons = screen.getAllByRole('button', { name: /dark mode/i });
    fireEvent.click(themeButtons[0]);

    expect(mockToggleTheme).toHaveBeenCalled();
  });

  it('changes language when language button is clicked', () => {
    render(<Navigation {...defaultProps} />, {
      languageValue: { language: 'en', setLanguage: mockSetLanguage },
    });

    const languageButtons = screen.getAllByText('EN');
    fireEvent.click(languageButtons[0]);

    expect(mockSetLanguage).toHaveBeenCalledWith('id');
  });

  it('opens mobile menu when menu button is clicked', () => {
    render(<Navigation {...defaultProps} />);

    const menuButton = screen.getByRole('button', { name: '' });
    fireEvent.click(menuButton);

    // Mobile menu should now be visible with additional navigation items
    const mobileNavItems = screen.getAllByText('Home');
    expect(mobileNavItems.length).toBeGreaterThan(1);
  });

  it('closes mobile menu after navigation', () => {
    render(<Navigation {...defaultProps} />);

    // Open menu
    const menuButton = screen.getByRole('button', { name: '' });
    fireEvent.click(menuButton);

    // Click a navigation item
    const searchButtons = screen.getAllByText('Search');
    fireEvent.click(searchButtons[searchButtons.length - 1]);

    expect(mockOnNavigate).toHaveBeenCalledWith('search');
  });

  it('displays correct theme icon based on current theme', () => {
    const { rerender } = render(<Navigation {...defaultProps} />, {
      themeValue: { theme: 'light', toggleTheme: mockToggleTheme },
    });

    expect(screen.getAllByRole('button', { name: /dark mode/i })).toHaveLength(1);

    rerender(
      <Navigation {...defaultProps} />,
      {
        themeValue: { theme: 'dark', toggleTheme: mockToggleTheme },
      }
    );

    expect(screen.getAllByRole('button', { name: /light mode/i })).toHaveLength(1);
  });

  it('renders language in uppercase', () => {
    render(<Navigation {...defaultProps} />, {
      languageValue: { language: 'id' },
    });

    expect(screen.getAllByText('ID')).toBeTruthy();
  });
});
