import React, { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { setupInstallPrompt, showInstallPrompt, isPWA } from '../utils/pwa';

export const InstallPrompt: React.FC = () => {
  const [showPrompt, setShowPrompt] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Don't show if already installed or dismissed
    if (isPWA() || dismissed) {
      return;
    }

    // Don't show in environments where PWA isn't supported
    if (window.location.hostname.includes('figma') || 
        window.location.hostname.includes('iframe')) {
      return;
    }

    // Check if user has dismissed the prompt before
    const hasDeclined = localStorage.getItem('pwa-install-declined');
    if (hasDeclined) {
      const declineDate = new Date(hasDeclined);
      const now = new Date();
      // Check if 7 days have passed
      if (now < declineDate) {
        setDismissed(true);
        return;
      } else {
        // Clear old dismissal
        localStorage.removeItem('pwa-install-declined');
      }
    }

    setupInstallPrompt(() => {
      // Show prompt after a delay to not interrupt the user immediately
      setTimeout(() => {
        setShowPrompt(true);
      }, 5000);
    });
  }, [dismissed]);

  const handleInstall = async () => {
    const accepted = await showInstallPrompt();
    if (!accepted) {
      localStorage.setItem('pwa-install-declined', 'true');
    }
    setShowPrompt(false);
    setDismissed(true);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    setDismissed(true);
    // Remember dismissal for 7 days
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 7);
    localStorage.setItem('pwa-install-declined', expiryDate.toISOString());
  };

  if (!showPrompt || isPWA()) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-4 md:w-96"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 100 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="relative rounded-lg border border-white/10 bg-gradient-to-br from-zinc-900 to-black p-4 shadow-2xl backdrop-blur-xl">
          <button
            onClick={handleDismiss}
            className="absolute right-2 top-2 rounded-full p-1 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-red-800">
              <Download className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-white">Install MovieExplorer</h3>
              <p className="text-sm text-zinc-400">Get quick access to movies</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-start gap-2 text-sm text-zinc-400">
              <span className="text-green-500">✓</span>
              <span>Works offline with cached content</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-zinc-400">
              <span className="text-green-500">✓</span>
              <span>Fast and native app experience</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-zinc-400">
              <span className="text-green-500">✓</span>
              <span>No app store required</span>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <motion.button
              onClick={handleInstall}
              className="flex-1 rounded-lg bg-gradient-to-r from-red-600 to-red-800 px-4 py-2 text-white transition-all hover:from-red-700 hover:to-red-900"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Install Now
            </motion.button>
            <motion.button
              onClick={handleDismiss}
              className="rounded-lg border border-white/20 px-4 py-2 text-zinc-400 transition-all hover:bg-white/10 hover:text-white"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Later
            </motion.button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
