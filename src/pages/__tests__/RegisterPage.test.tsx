import React from 'react';
import { render, screen, fireEvent, waitFor } from '../../test-utils';
import { RegisterPage } from '../RegisterPage';

// Mock SocialLoginButton
jest.mock('../../components/SocialLoginButton', () => ({
  SocialLoginButton: ({ provider, onClick }: any) => (
    <button onClick={onClick}>Continue with {provider}</button>
  ),
}));

describe('RegisterPage', () => {
  const mockOnSwitchToLogin = jest.fn();
  const mockRegister = jest.fn();
  const mockLoginWithGoogle = jest.fn();
  const mockLoginWithFacebook = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders registration form with all fields', () => {
    render(<RegisterPage onSwitchToLogin={mockOnSwitchToLogin} />);

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument();
  });

  it('renders social login buttons', () => {
    render(<RegisterPage onSwitchToLogin={mockOnSwitchToLogin} />);

    expect(screen.getByText(/continue with google/i)).toBeInTheDocument();
    expect(screen.getByText(/continue with facebook/i)).toBeInTheDocument();
  });

  it('renders link to login page', () => {
    render(<RegisterPage onSwitchToLogin={mockOnSwitchToLogin} />);

    const loginLink = screen.getByText(/sign in/i);
    expect(loginLink).toBeInTheDocument();
  });

  it('calls onSwitchToLogin when login link is clicked', () => {
    render(<RegisterPage onSwitchToLogin={mockOnSwitchToLogin} />);

    const loginLink = screen.getByText(/sign in/i);
    fireEvent.click(loginLink);

    expect(mockOnSwitchToLogin).toHaveBeenCalled();
  });

  it('validates required fields', async () => {
    render(<RegisterPage onSwitchToLogin={mockOnSwitchToLogin} />);

    const submitButton = screen.getByRole('button', { name: /create account/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/password is required/i)).toBeInTheDocument();
    });
  });

  it('validates email format', async () => {
    render(<RegisterPage onSwitchToLogin={mockOnSwitchToLogin} />);

    const emailInput = screen.getByLabelText(/email/i);
    const submitButton = screen.getByRole('button', { name: /create account/i });

    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
    });
  });

  it('validates password length', async () => {
    render(<RegisterPage onSwitchToLogin={mockOnSwitchToLogin} />);

    const passwordInput = screen.getByLabelText('Password');
    const submitButton = screen.getByRole('button', { name: /create account/i });

    fireEvent.change(passwordInput, { target: { value: '12345' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/password must be at least 6 characters/i)).toBeInTheDocument();
    });
  });

  it('validates password confirmation match', async () => {
    render(<RegisterPage onSwitchToLogin={mockOnSwitchToLogin} />);

    const passwordInput = screen.getByLabelText('Password');
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i);
    const submitButton = screen.getByRole('button', { name: /create account/i });

    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.change(confirmPasswordInput, { target: { value: 'password456' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
    });
  });

  it('submits form with valid data', async () => {
    render(<RegisterPage onSwitchToLogin={mockOnSwitchToLogin} />, {
      authValue: { register: mockRegister },
    });

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText('Password');
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i);
    const submitButton = screen.getByRole('button', { name: /create account/i });

    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.change(confirmPasswordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith('John Doe', 'john@example.com', 'password123');
    });
  });

  it('calls loginWithGoogle when Google button is clicked', async () => {
    render(<RegisterPage onSwitchToLogin={mockOnSwitchToLogin} />, {
      authValue: { loginWithGoogle: mockLoginWithGoogle },
    });

    const googleButton = screen.getByText(/continue with google/i);
    fireEvent.click(googleButton);

    await waitFor(() => {
      expect(mockLoginWithGoogle).toHaveBeenCalled();
    });
  });

  it('calls loginWithFacebook when Facebook button is clicked', async () => {
    render(<RegisterPage onSwitchToLogin={mockOnSwitchToLogin} />, {
      authValue: { loginWithFacebook: mockLoginWithFacebook },
    });

    const facebookButton = screen.getByText(/continue with facebook/i);
    fireEvent.click(facebookButton);

    await waitFor(() => {
      expect(mockLoginWithFacebook).toHaveBeenCalled();
    });
  });

  it('displays error message on registration failure', async () => {
    const errorMessage = 'Email already exists';
    mockRegister.mockRejectedValue(new Error(errorMessage));

    render(<RegisterPage onSwitchToLogin={mockOnSwitchToLogin} />, {
      authValue: { register: mockRegister },
    });

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText('Password');
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i);
    const submitButton = screen.getByRole('button', { name: /create account/i });

    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'existing@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.change(confirmPasswordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });

  it('disables submit button while loading', () => {
    render(<RegisterPage onSwitchToLogin={mockOnSwitchToLogin} />, {
      authValue: { isLoading: true },
    });

    const submitButton = screen.getByRole('button', { name: /create account/i });
    expect(submitButton).toBeDisabled();
  });
});
