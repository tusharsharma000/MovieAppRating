import React from 'react';
import { render, screen, fireEvent, waitFor } from '../../test-utils';
import { LoginPage } from '../LoginPage';

// Mock SocialLoginButton
jest.mock('../../components/SocialLoginButton', () => ({
  SocialLoginButton: ({ provider, onClick }: any) => (
    <button onClick={onClick}>Continue with {provider}</button>
  ),
}));

describe('LoginPage', () => {
  const mockOnSwitchToRegister = jest.fn();
  const mockLogin = jest.fn();
  const mockLoginWithGoogle = jest.fn();
  const mockLoginWithFacebook = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders login form with all fields', () => {
    render(<LoginPage onSwitchToRegister={mockOnSwitchToRegister} />);

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('renders social login buttons', () => {
    render(<LoginPage onSwitchToRegister={mockOnSwitchToRegister} />);

    expect(screen.getByText(/continue with google/i)).toBeInTheDocument();
    expect(screen.getByText(/continue with facebook/i)).toBeInTheDocument();
  });

  it('renders link to registration page', () => {
    render(<LoginPage onSwitchToRegister={mockOnSwitchToRegister} />);

    const registerLink = screen.getByText(/sign up/i);
    expect(registerLink).toBeInTheDocument();
  });

  it('calls onSwitchToRegister when register link is clicked', () => {
    render(<LoginPage onSwitchToRegister={mockOnSwitchToRegister} />);

    const registerLink = screen.getByText(/sign up/i);
    fireEvent.click(registerLink);

    expect(mockOnSwitchToRegister).toHaveBeenCalled();
  });

  it('validates email format', async () => {
    render(<LoginPage onSwitchToRegister={mockOnSwitchToRegister} />);

    const emailInput = screen.getByLabelText(/email/i);
    const submitButton = screen.getByRole('button', { name: /sign in/i });

    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
    });
  });

  it('validates required fields', async () => {
    render(<LoginPage onSwitchToRegister={mockOnSwitchToRegister} />);

    const submitButton = screen.getByRole('button', { name: /sign in/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/password is required/i)).toBeInTheDocument();
    });
  });

  it('submits form with valid credentials', async () => {
    render(<LoginPage onSwitchToRegister={mockOnSwitchToRegister} />, {
      authValue: { login: mockLogin },
    });

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', { name: /sign in/i });

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'password123');
    });
  });

  it('calls loginWithGoogle when Google button is clicked', async () => {
    render(<LoginPage onSwitchToRegister={mockOnSwitchToRegister} />, {
      authValue: { loginWithGoogle: mockLoginWithGoogle },
    });

    const googleButton = screen.getByText(/continue with google/i);
    fireEvent.click(googleButton);

    await waitFor(() => {
      expect(mockLoginWithGoogle).toHaveBeenCalled();
    });
  });

  it('calls loginWithFacebook when Facebook button is clicked', async () => {
    render(<LoginPage onSwitchToRegister={mockOnSwitchToRegister} />, {
      authValue: { loginWithFacebook: mockLoginWithFacebook },
    });

    const facebookButton = screen.getByText(/continue with facebook/i);
    fireEvent.click(facebookButton);

    await waitFor(() => {
      expect(mockLoginWithFacebook).toHaveBeenCalled();
    });
  });

  it('displays error message on login failure', async () => {
    const errorMessage = 'Invalid credentials';
    mockLogin.mockRejectedValue(new Error(errorMessage));

    render(<LoginPage onSwitchToRegister={mockOnSwitchToRegister} />, {
      authValue: { login: mockLogin },
    });

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', { name: /sign in/i });

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });

  it('disables submit button while loading', async () => {
    render(<LoginPage onSwitchToRegister={mockOnSwitchToRegister} />, {
      authValue: { isLoading: true },
    });

    const submitButton = screen.getByRole('button', { name: /sign in/i });
    expect(submitButton).toBeDisabled();
  });

  it('shows password field as password type', () => {
    render(<LoginPage onSwitchToRegister={mockOnSwitchToRegister} />);

    const passwordInput = screen.getByLabelText(/password/i);
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('renders app branding', () => {
    render(<LoginPage onSwitchToRegister={mockOnSwitchToRegister} />);

    expect(screen.getByText('MovieExplorer')).toBeInTheDocument();
  });
});
