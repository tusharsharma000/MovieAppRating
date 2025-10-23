import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useForm } from '../hooks/useForm';
import { SocialLoginButton } from '../components/SocialLoginButton';
import { isValidEmail } from '../utils/auth';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';

interface RegisterPageProps {
  onNavigateToLogin: () => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ onNavigateToLogin }) => {
  const { register, socialLogin } = useAuth();
  const { t } = useLanguage();
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const { fields, handleChange, handleBlur, validate, getValues } = useForm({
    name: {
      initialValue: '',
      validation: {
        required: true,
        minLength: 2,
      },
    },
    email: {
      initialValue: '',
      validation: {
        required: true,
        custom: isValidEmail,
      },
    },
    password: {
      initialValue: '',
      validation: {
        required: true,
        minLength: 6,
      },
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validate()) {
      return;
    }

    setLoading(true);
    const values = getValues();
    const result = await register({
      name: values.name,
      email: values.email,
      password: values.password,
    });

    setLoading(false);

    if (!result.success) {
      setError(result.error || 'Registration failed');
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook' | 'apple') => {
    setError('');
    setLoading(true);

    // Simulate social login with mock data
    const mockEmail = `user@${provider}.com`;
    const mockName = `${provider.charAt(0).toUpperCase()}${provider.slice(1)} User`;

    const result = await socialLogin({
      provider,
      email: mockEmail,
      name: mockName,
    });

    setLoading(false);

    if (!result.success) {
      setError(result.error || 'Social login failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 px-4 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 light:from-zinc-100 light:via-zinc-50 light:to-zinc-100">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600">
            <span className="text-3xl">🎬</span>
          </div>
          <h1 className="mb-2 min-h-[3rem] bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            {t.auth.createAccount}
          </h1>
          <p className="min-h-[1.5rem] text-zinc-600 dark:text-zinc-400">{t.auth.registerSubtitle}</p>
        </div>

        <div className="rounded-xl bg-white/80 p-8 shadow-lg backdrop-blur-sm dark:bg-zinc-800/50">
          {/* Social Login Buttons */}
          <div className="mb-6 space-y-3">
            <SocialLoginButton provider="google" onClick={() => handleSocialLogin('google')} />
            <SocialLoginButton provider="facebook" onClick={() => handleSocialLogin('facebook')} />
            <SocialLoginButton provider="apple" onClick={() => handleSocialLogin('apple')} />
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-300 dark:border-zinc-700"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="min-w-[150px] bg-white px-4 text-center text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">{t.auth.orContinueWith}</span>
            </div>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name" className="block min-h-[1.5rem] text-zinc-700 dark:text-zinc-300">
                {t.auth.name}
              </Label>
              <Input
                id="name"
                type="text"
                value={fields.name.value}
                onChange={handleChange('name')}
                onBlur={handleBlur('name')}
                className="mt-1 bg-zinc-50 text-zinc-900 dark:bg-zinc-900 dark:text-white"
                placeholder="John Doe"
              />
              {fields.name.error && fields.name.touched && (
                <p className="mt-1 text-red-400">{fields.name.error}</p>
              )}
            </div>

            <div>
              <Label htmlFor="email" className="block min-h-[1.5rem] text-zinc-700 dark:text-zinc-300">
                {t.auth.email}
              </Label>
              <Input
                id="email"
                type="email"
                value={fields.email.value}
                onChange={handleChange('email')}
                onBlur={handleBlur('email')}
                className="mt-1 bg-zinc-50 text-zinc-900 dark:bg-zinc-900 dark:text-white"
                placeholder="you@example.com"
              />
              {fields.email.error && fields.email.touched && (
                <p className="mt-1 text-red-400">{fields.email.error}</p>
              )}
            </div>

            <div>
              <Label htmlFor="password" className="block min-h-[1.5rem] text-zinc-700 dark:text-zinc-300">
                {t.auth.password}
              </Label>
              <Input
                id="password"
                type="password"
                value={fields.password.value}
                onChange={handleChange('password')}
                onBlur={handleBlur('password')}
                className="mt-1 bg-zinc-50 text-zinc-900 dark:bg-zinc-900 dark:text-white"
                placeholder="••••••••"
              />
              {fields.password.error && fields.password.touched && (
                <p className="mt-1 text-red-400">{fields.password.error}</p>
              )}
            </div>

            {error && (
              <div className="rounded-lg bg-red-900/20 p-3 text-red-400">{error}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[48px] rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 text-white transition-all hover:from-blue-700 hover:to-purple-700 disabled:opacity-50"
            >
              {loading ? `${t.common.loading}` : t.auth.registerButton}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="min-h-[1.5rem] text-zinc-600 dark:text-zinc-400">
              {t.auth.hasAccount}{' '}
              <button
                onClick={onNavigateToLogin}
                className="text-blue-400 transition-colors hover:text-blue-300"
              >
                {t.auth.signIn}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
