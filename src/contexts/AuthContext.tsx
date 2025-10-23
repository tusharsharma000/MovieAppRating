import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { User, LoginCredentials, RegisterCredentials, SocialLoginProvider, AuthState } from '../types';
import { isValidEmail, isValidPassword, hashPassword, generateToken, createUser } from '../utils/auth';
import { storage, KEYS } from '../utils/storage';
import { logAnalyticsEvent, AnalyticsEvents } from '../utils/firebase';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; error?: string }>;
  register: (credentials: RegisterCredentials) => Promise<{ success: boolean; error?: string }>;
  socialLogin: (provider: SocialLoginProvider) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

interface StoredUser {
  email: string;
  hashedPassword: string;
  user: User;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize with localStorage immediately - no loading state
  const [authState, setAuthState] = useState<AuthState>(() => {
    // Try to get auth state from localStorage immediately
    try {
      const token = storage.get<string>(KEYS.AUTH_TOKEN);
      const user = storage.get<User>(KEYS.USER_DATA);

      if (token && user) {
        return {
          user,
          token,
          isAuthenticated: true,
        };
      }
    } catch (error) {
      console.error('Error loading auth state from localStorage:', error);
    }
    
    return {
      user: null,
      token: null,
      isAuthenticated: false,
    };
  });

  // Login function using localStorage
  const login = async (credentials: LoginCredentials): Promise<{ success: boolean; error?: string }> => {
    // Validate credentials
    if (!isValidEmail(credentials.email)) {
      return { success: false, error: 'Invalid email format' };
    }

    if (!isValidPassword(credentials.password)) {
      return { success: false, error: 'Password must be at least 6 characters' };
    }

    try {
      const usersDb = storage.get<Record<string, StoredUser>>(KEYS.USERS_DB) || {};
      const storedUser = usersDb[credentials.email];

      if (!storedUser) {
        return { success: false, error: 'User not found. Please register first.' };
      }

      const hashedPassword = hashPassword(credentials.password);
      if (storedUser.hashedPassword !== hashedPassword) {
        return { success: false, error: 'Incorrect password' };
      }

      const token = generateToken();
      storage.set(KEYS.AUTH_TOKEN, token);
      storage.set(KEYS.USER_DATA, storedUser.user);

      setAuthState({
        user: storedUser.user,
        token,
        isAuthenticated: true,
      });

      logAnalyticsEvent(AnalyticsEvents.LOGIN, { method: 'email', user_id: storedUser.user.id });
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  // Register function using localStorage
  const register = async (credentials: RegisterCredentials): Promise<{ success: boolean; error?: string }> => {
    // Validate credentials
    if (!isValidEmail(credentials.email)) {
      return { success: false, error: 'Invalid email format' };
    }

    if (!isValidPassword(credentials.password)) {
      return { success: false, error: 'Password must be at least 6 characters' };
    }

    if (credentials.password !== credentials.confirmPassword) {
      return { success: false, error: 'Passwords do not match' };
    }

    if (!credentials.name || credentials.name.trim().length === 0) {
      return { success: false, error: 'Name is required' };
    }

    try {
      const usersDb = storage.get<Record<string, StoredUser>>(KEYS.USERS_DB) || {};

      // Check if user already exists
      if (usersDb[credentials.email]) {
        return { success: false, error: 'User already exists. Please login instead.' };
      }

      // Create new user
      const hashedPassword = hashPassword(credentials.password);
      const user = createUser({
        email: credentials.email,
        name: credentials.name,
        provider: 'email',
      });

      // Store user in database
      usersDb[credentials.email] = {
        email: credentials.email,
        hashedPassword,
        user,
      };

      storage.set(KEYS.USERS_DB, usersDb);

      // Generate token and log user in
      const token = generateToken();
      storage.set(KEYS.AUTH_TOKEN, token);
      storage.set(KEYS.USER_DATA, user);

      setAuthState({
        user,
        token,
        isAuthenticated: true,
      });

      logAnalyticsEvent(AnalyticsEvents.SIGNUP, { method: 'email', user_id: user.id });
      return { success: true };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'Registration failed. Please try again.' };
    }
  };

  // Social login function using localStorage
  const socialLogin = async (providerData: SocialLoginProvider): Promise<{ success: boolean; error?: string }> => {
    try {
      const usersDb = storage.get<Record<string, StoredUser>>(KEYS.USERS_DB) || {};

      // Check if user already exists
      let storedUser = usersDb[providerData.email];

      if (!storedUser) {
        // Create new user for social login
        const user = createUser({
          email: providerData.email,
          name: providerData.name || `${providerData.provider} User`,
          provider: providerData.provider,
        });

        storedUser = {
          email: providerData.email,
          hashedPassword: '', // No password for social logins
          user,
        };

        usersDb[providerData.email] = storedUser;
        storage.set(KEYS.USERS_DB, usersDb);

        logAnalyticsEvent(AnalyticsEvents.SIGNUP, {
          method: providerData.provider,
          user_id: user.id,
        });
      }

      // Generate token and log user in
      const token = generateToken();
      storage.set(KEYS.AUTH_TOKEN, token);
      storage.set(KEYS.USER_DATA, storedUser.user);

      setAuthState({
        user: storedUser.user,
        token,
        isAuthenticated: true,
      });

      logAnalyticsEvent(AnalyticsEvents.SOCIAL_LOGIN, {
        method: providerData.provider,
        user_id: storedUser.user.id,
      });

      return { success: true };
    } catch (error) {
      console.error('Social login error:', error);
      return { success: false, error: 'Social login failed. Please try again.' };
    }
  };

  // Logout function
  const logout = async () => {
    try {
      // Log analytics event before logout
      if (authState.user) {
        logAnalyticsEvent(AnalyticsEvents.LOGOUT, {
          user_id: authState.user.id,
        });
      }

      // Clear localStorage
      storage.remove(KEYS.AUTH_TOKEN);
      storage.remove(KEYS.USER_DATA);

      // Update state
      setAuthState({
        user: null,
        token: null,
        isAuthenticated: false,
      });
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        register,
        socialLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
