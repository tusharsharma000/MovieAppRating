// Authentication utility functions
import type { User, LoginCredentials, RegisterCredentials, SocialLoginProvider } from '../types';

// Simple hash function for password (for demo purposes only - not cryptographically secure)
export const hashPassword = (password: string): string => {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
};

// Generate a simple token
export const generateToken = (): string => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};

// Generate user ID
export const generateUserId = (): string => {
  return `user_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
};

// Validate email format
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate password (minimum 6 characters)
export const isValidPassword = (password: string): boolean => {
  return password.length >= 6;
};

// Create user object
export const createUser = (
  credentials: RegisterCredentials | SocialLoginProvider,
  provider: 'email' | 'google' | 'facebook' | 'apple'
): User => {
  return {
    id: generateUserId(),
    email: credentials.email,
    name: credentials.name,
    provider,
    createdAt: new Date().toISOString(),
  };
};
