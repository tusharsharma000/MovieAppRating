import React from 'react';
import { render, screen, fireEvent, waitFor } from '../../test-utils';
import { SocialLoginButton } from '../SocialLoginButton';

describe('SocialLoginButton', () => {
  const mockOnClick = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders Google button with correct styling', () => {
    render(<SocialLoginButton provider="google" onClick={mockOnClick} />);

    const button = screen.getByRole('button', { name: /continue with google/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Continue with Google');
  });

  it('renders Facebook button with correct styling', () => {
    render(<SocialLoginButton provider="facebook" onClick={mockOnClick} />);

    const button = screen.getByRole('button', { name: /continue with facebook/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Continue with Facebook');
  });

  it('calls onClick when button is clicked', () => {
    render(<SocialLoginButton provider="google" onClick={mockOnClick} />);

    const button = screen.getByRole('button', { name: /continue with google/i });
    fireEvent.click(button);

    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it('shows loading state when isLoading is true', () => {
    render(<SocialLoginButton provider="google" onClick={mockOnClick} isLoading />);

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('disables button when disabled prop is true', () => {
    render(<SocialLoginButton provider="google" onClick={mockOnClick} disabled />);

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('does not call onClick when button is disabled', () => {
    render(<SocialLoginButton provider="google" onClick={mockOnClick} disabled />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(mockOnClick).not.toHaveBeenCalled();
  });

  it('does not call onClick when button is loading', () => {
    render(<SocialLoginButton provider="google" onClick={mockOnClick} isLoading />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(mockOnClick).not.toHaveBeenCalled();
  });

  it('applies correct hover styles for Google button', () => {
    render(<SocialLoginButton provider="google" onClick={mockOnClick} />);

    const button = screen.getByRole('button', { name: /continue with google/i });
    expect(button).toHaveClass('hover:bg-zinc-100');
  });

  it('applies correct hover styles for Facebook button', () => {
    render(<SocialLoginButton provider="facebook" onClick={mockOnClick} />);

    const button = screen.getByRole('button', { name: /continue with facebook/i });
    expect(button).toHaveClass('hover:bg-blue-700');
  });

  it('shows correct icon for Google provider', () => {
    const { container } = render(<SocialLoginButton provider="google" onClick={mockOnClick} />);

    const googleIcon = container.querySelector('svg');
    expect(googleIcon).toBeInTheDocument();
  });

  it('shows correct icon for Facebook provider', () => {
    const { container } = render(<SocialLoginButton provider="facebook" onClick={mockOnClick} />);

    const facebookIcon = container.querySelector('svg');
    expect(facebookIcon).toBeInTheDocument();
  });

  it('handles rapid clicks gracefully', async () => {
    render(<SocialLoginButton provider="google" onClick={mockOnClick} />);

    const button = screen.getByRole('button', { name: /continue with google/i });

    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);

    expect(mockOnClick).toHaveBeenCalledTimes(3);
  });

  it('maintains button accessibility', () => {
    render(<SocialLoginButton provider="google" onClick={mockOnClick} />);

    const button = screen.getByRole('button', { name: /continue with google/i });
    expect(button).toHaveAttribute('type', 'button');
  });
});
