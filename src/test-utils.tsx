import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { AuthContext, AuthContextType } from './contexts/AuthContext';
import { ThemeContext, ThemeContextType } from './contexts/ThemeContext';
import { LanguageContext, LanguageContextType } from './contexts/LanguageContext';
import { translations } from './utils/translations';

// Mock context values
export const mockAuthContext: AuthContextType = {
  user: {
    id: '1',
    name: 'Test User',
    email: 'test@example.com',
  },
  login: jest.fn(),
  register: jest.fn(),
  logout: jest.fn(),
  loginWithGoogle: jest.fn(),
  loginWithFacebook: jest.fn(),
  isLoading: false,
};

export const mockThemeContext: ThemeContextType = {
  theme: 'light',
  toggleTheme: jest.fn(),
};

export const mockLanguageContext: LanguageContextType = {
  language: 'en',
  setLanguage: jest.fn(),
  t: translations.en,
};

interface AllTheProvidersProps {
  children: React.ReactNode;
  authValue?: Partial<AuthContextType>;
  themeValue?: Partial<ThemeContextType>;
  languageValue?: Partial<LanguageContextType>;
}

const AllTheProviders: React.FC<AllTheProvidersProps> = ({
  children,
  authValue = {},
  themeValue = {},
  languageValue = {},
}) => {
  return (
    <AuthContext.Provider value={{ ...mockAuthContext, ...authValue }}>
      <ThemeContext.Provider value={{ ...mockThemeContext, ...themeValue }}>
        <LanguageContext.Provider value={{ ...mockLanguageContext, ...languageValue }}>
          {children}
        </LanguageContext.Provider>
      </ThemeContext.Provider>
    </AuthContext.Provider>
  );
};

interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  authValue?: Partial<AuthContextType>;
  themeValue?: Partial<ThemeContextType>;
  languageValue?: Partial<LanguageContextType>;
}

const customRender = (
  ui: ReactElement,
  options?: CustomRenderOptions
) => {
  const { authValue, themeValue, languageValue, ...renderOptions } = options || {};

  return render(ui, {
    wrapper: ({ children }) => (
      <AllTheProviders
        authValue={authValue}
        themeValue={themeValue}
        languageValue={languageValue}
      >
        {children}
      </AllTheProviders>
    ),
    ...renderOptions,
  });
};

export * from '@testing-library/react';
export { customRender as render };
