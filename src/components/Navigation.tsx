import React, { useState, useEffect } from 'react';
import { Home, Heart, Search, LogOut, Menu, X, User, Sun, Moon, Languages, Film } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAnalytics } from '../hooks/useAnalytics';

interface NavigationProps {
  currentPage: 'home' | 'search' | 'favorites';
  onNavigate: (page: 'home' | 'search' | 'favorites') => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPage, onNavigate }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { trackNavigation } = useAnalytics();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home' as const, label: t.nav.home, icon: Home },
    { id: 'search' as const, label: t.nav.search, icon: Search },
    { id: 'favorites' as const, label: t.nav.favorites, icon: Heart },
  ];

  const handleNavigate = (page: 'home' | 'search' | 'favorites') => {
    trackNavigation(currentPage, page);
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <motion.nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border-b border-zinc-200/50 dark:border-white/10 shadow-lg shadow-zinc-900/5 dark:shadow-black/20' 
          : 'bg-white/70 dark:bg-zinc-900/70 backdrop-blur-lg border-b border-zinc-200/30 dark:border-white/5'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-red-800 dark:from-red-600 dark:to-red-800">
              <Film className="h-6 w-6 text-white" />
            </div>
            <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-xl tracking-tight text-transparent dark:from-red-500 dark:to-red-700">
              MovieExplorer
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`relative flex items-center gap-2 rounded-lg px-4 py-2.5 font-medium transition-all ${
                    isActive
                      ? 'text-white shadow-lg'
                      : 'text-zinc-700 hover:text-zinc-900 dark:text-zinc-200 dark:hover:text-white hover:bg-zinc-100/80 dark:hover:bg-white/10'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-red-600 to-red-700 shadow-lg shadow-red-500/50"
                      layoutId="activeNav"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon className="h-5 w-5 relative z-10" />
                  <span className="relative z-10">{item.label}</span>
                </motion.button>
              );
            })}
          </div>

          {/* User Menu */}
          <div className="hidden items-center gap-2 md:flex">
            {/* Language Switcher */}
            <motion.button
              onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
              className="flex h-9 w-14 items-center justify-center rounded-lg border border-zinc-300/50 bg-zinc-50/50 text-xs text-zinc-900 backdrop-blur-sm transition-all hover:border-zinc-400/50 hover:bg-zinc-100/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-white/20 dark:hover:bg-white/10"
              title={t.common.language}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="uppercase">{language}</span>
            </motion.button>

            {/* Theme Switcher */}
            <motion.button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300/50 bg-zinc-50/50 text-zinc-900 backdrop-blur-sm transition-all hover:border-zinc-400/50 hover:bg-zinc-100/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-white/20 dark:hover:bg-white/10"
              title={theme === 'dark' ? t.common.lightMode : t.common.darkMode}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </motion.button>

            {/* User Profile */}
            <div className="ml-2 flex items-center gap-2 rounded-lg border border-zinc-300/50 bg-zinc-50/50 px-3 py-1.5 backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
              <User className="h-4 w-4 text-zinc-900 dark:text-white" />
              <span className="max-w-24 truncate text-sm text-zinc-900 dark:text-white">{user?.name}</span>
            </div>

            {/* Logout Button */}
            <motion.button
              onClick={logout}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-red-600 to-red-700 px-4 py-2 text-sm text-white shadow-lg shadow-red-500/30 transition-all hover:shadow-red-500/50 dark:shadow-red-500/20 dark:hover:shadow-red-500/40"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <LogOut className="h-4 w-4" />
              <span>{t.nav.logout}</span>
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-zinc-300/50 bg-zinc-50/50 p-2 text-zinc-900 backdrop-blur-sm hover:border-zinc-400/50 hover:bg-zinc-100/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-white/20 dark:hover:bg-white/10 md:hidden"
            whileTap={{ scale: 0.95 }}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="border-t border-zinc-200/50 bg-white/50 py-4 backdrop-blur-lg dark:border-white/10 dark:bg-zinc-900/50 md:hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-500/30'
                        : 'text-zinc-700 hover:bg-zinc-100/80 hover:text-zinc-900 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-white'
                    }`}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </motion.button>
                );
              })}
              <div className="mt-4 space-y-2 border-t border-zinc-200/50 pt-4 dark:border-white/10">
                {/* Language Switcher */}
                <button
                  onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
                  className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-zinc-700 transition-all hover:bg-zinc-100/80 hover:text-zinc-900 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <Languages className="h-5 w-5" />
                  <span>{t.common.language}: {language === 'en' ? 'English' : 'Bahasa Indonesia'}</span>
                </button>

                {/* Theme Switcher */}
                <button
                  onClick={toggleTheme}
                  className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-zinc-700 transition-all hover:bg-zinc-100/80 hover:text-zinc-900 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                  <span>{theme === 'dark' ? t.common.lightMode : t.common.darkMode}</span>
                </button>

                <div className="flex items-center gap-3 px-4 py-3 text-zinc-700 dark:text-zinc-200">
                  <User className="h-5 w-5" />
                  <span className="truncate">{user?.name}</span>
                </div>

                <button
                  onClick={logout}
                  className="flex w-full items-center gap-3 rounded-lg bg-gradient-to-r from-red-600 to-red-700 px-4 py-3 text-white shadow-lg shadow-red-500/30 transition-all hover:shadow-red-500/50"
                >
                  <LogOut className="h-5 w-5" />
                  <span>{t.nav.logout}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
