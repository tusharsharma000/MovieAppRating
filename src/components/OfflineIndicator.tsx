import React, { useState, useEffect } from 'react';
import { WifiOff, Wifi } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { isOnline, setupConnectionListeners } from '../utils/pwa';

export const OfflineIndicator: React.FC = () => {
  const [online, setOnline] = useState(isOnline());
  const [showOfflineMessage, setShowOfflineMessage] = useState(false);
  const [showOnlineMessage, setShowOnlineMessage] = useState(false);

  useEffect(() => {
    const cleanup = setupConnectionListeners(
      () => {
        setOnline(true);
        setShowOnlineMessage(true);
        setTimeout(() => setShowOnlineMessage(false), 3000);
      },
      () => {
        setOnline(false);
        setShowOfflineMessage(true);
      }
    );

    return cleanup;
  }, []);

  return (
    <>
      {/* Persistent offline banner */}
      <AnimatePresence>
        {!online && showOfflineMessage && (
          <motion.div
            className="fixed left-0 right-0 top-16 z-40 bg-yellow-600/95 px-4 py-2 text-center text-white backdrop-blur-sm"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
          >
            <div className="flex items-center justify-center gap-2">
              <WifiOff className="h-4 w-4" />
              <span className="text-sm">You're offline. Some features may be limited.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back online notification */}
      <AnimatePresence>
        {showOnlineMessage && (
          <motion.div
            className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-green-600 px-4 py-2 text-white shadow-lg"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
          >
            <div className="flex items-center gap-2">
              <Wifi className="h-4 w-4" />
              <span className="text-sm">Back online!</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
