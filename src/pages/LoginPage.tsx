import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Film } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useForm } from '../hooks/useForm';
import { SocialLoginButton } from '../components/SocialLoginButton';
import { isValidEmail } from '../utils/auth';
import { storage } from '../utils/storage';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';

interface LoginPageProps {
  onNavigateToRegister: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onNavigateToRegister }) => {
  const { login, socialLogin } = useAuth();
  const { t } = useLanguage();
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const { fields, handleChange, handleBlur, validate, getValues } = useForm({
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
    const result = await login({
      email: values.email,
      password: values.password,
    });

    setLoading(false);

    if (!result.success) {
      setError(result.error || 'Login failed');
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook' | 'apple') => {
    setError('');
    setLoading(true);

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

  const handleClearCache = () => {
    if (window.confirm('This will clear all app data and reload the page. Continue?')) {
      storage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4">
      {/* Cinematic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-black to-black" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />

      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Logo and Title */}
        <div className="mb-8 text-center">
          <motion.div
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-red-800"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          >
            <Film className="h-8 w-8 text-white" />
          </motion.div>
          <motion.h1
            className="mb-2 min-h-[3rem] bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-3xl text-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {t.auth.welcomeBack}
          </motion.h1>
          <motion.p
            className="min-h-[1.5rem] text-zinc-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {t.auth.loginSubtitle}
          </motion.p>
        </div>

        {/* Login Form Card */}
        <motion.div
          className="rounded-xl border border-white/10 bg-zinc-900/80 p-8 shadow-2xl backdrop-blur-xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          {/* Social Login Buttons */}
          <div className="mb-6 space-y-3">
            <SocialLoginButton provider="google" onClick={() => handleSocialLogin('google')} />
            <SocialLoginButton provider="facebook" onClick={() => handleSocialLogin('facebook')} />
            <SocialLoginButton provider="apple" onClick={() => handleSocialLogin('apple')} />
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="min-w-[150px] bg-zinc-900 px-4 text-center text-zinc-500">{t.auth.orContinueWith}</span>
            </div>
          </div>

          {/* Email/Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email" className="block min-h-[1.5rem] text-zinc-300">
                {t.auth.email}
              </Label>
              <Input
                id="email"
                type="email"
                value={fields.email.value}
                onChange={handleChange('email')}
                onBlur={handleBlur('email')}
                className="mt-1 border-white/10 bg-black/40 text-white placeholder-zinc-500 focus:border-red-600"
                placeholder="you@example.com"
              />
              {fields.email.error && fields.email.touched && (
                <motion.p
                  className="mt-1 text-red-400"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {fields.email.error}
                </motion.p>
              )}
            </div>

            <div>
              <Label htmlFor="password" className="block min-h-[1.5rem] text-zinc-300">
                {t.auth.password}
              </Label>
              <Input
                id="password"
                type="password"
                value={fields.password.value}
                onChange={handleChange('password')}
                onBlur={handleBlur('password')}
                className="mt-1 border-white/10 bg-black/40 text-white placeholder-zinc-500 focus:border-red-600"
                placeholder="••••••••"
              />
              {fields.password.error && fields.password.touched && (
                <motion.p
                  className="mt-1 text-red-400"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {fields.password.error}
                </motion.p>
              )}
            </div>

            {error && (
              <motion.div
                className="rounded-lg bg-red-900/20 p-3 text-red-400"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                {error}
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              className="w-full min-h-[48px] rounded-lg bg-gradient-to-r from-red-600 to-red-800 px-4 py-3 text-white transition-all hover:from-red-700 hover:to-red-900 disabled:opacity-50"
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
            >
              {loading ? `${t.common.loading}` : t.auth.loginButton}
            </motion.button>
          </form>

          {/* Footer Links */}
          <div className="mt-6 space-y-3 text-center">
            <p className="min-h-[1.5rem] text-zinc-400">
              {t.auth.noAccount}{' '}
              <button
                onClick={onNavigateToRegister}
                className="text-red-500 transition-colors hover:text-red-400"
              >
                {t.auth.signUp}
              </button>
            </p>

            <button
              onClick={handleClearCache}
              className="text-xs text-zinc-600 transition-colors hover:text-zinc-500"
              type="button"
            >
              Clear Cache & Reset App
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
