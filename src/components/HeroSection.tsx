import React, { useEffect, useState } from 'react';
import { Play, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getImageUrl } from '../utils/tmdb';
import type { Movie } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroSectionProps {
  movie?: Movie;
  onPlayClick: (movieId: number) => void;
  onInfoClick: (movieId: number) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  movie,
  onPlayClick,
  onInfoClick,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (movie) {
      setIsLoaded(false);
      const timer = setTimeout(() => setIsLoaded(true), 100);
      return () => clearTimeout(timer);
    }
  }, [movie]);

  if (!movie) {
    return (
      <div className="relative h-[70vh] w-full animate-pulse bg-zinc-900">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div className="relative h-[70vh] w-full overflow-hidden">
      {/* Background Image */}
      <AnimatePresence mode="wait">
        {isLoaded && (
          <motion.div
            key={movie.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <ImageWithFallback
              src={getImageUrl(movie.backdrop_path || movie.poster_path, 'original')}
              alt={movie.title}
              className="h-full w-full object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Title */}
            <motion.h1
              className="mb-4 text-4xl text-white drop-shadow-2xl sm:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {movie.title}
            </motion.h1>

            {/* Meta Information */}
            <motion.div
              className="mb-4 flex items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex items-center gap-1">
                <span className="text-yellow-400">★</span>
                <span className="text-lg text-white">
                  {movie.vote_average.toFixed(1)}
                </span>
              </div>
              {movie.release_date && (
                <span className="text-lg text-zinc-300">
                  {new Date(movie.release_date).getFullYear()}
                </span>
              )}
            </motion.div>

            {/* Overview */}
            <motion.p
              className="mb-6 line-clamp-3 text-base text-zinc-200 drop-shadow-lg sm:text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {movie.overview}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <motion.button
                onClick={() => onPlayClick(movie.id)}
                className="flex items-center gap-2 rounded-md bg-white px-6 py-3 text-black transition-all hover:bg-white/90"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play className="h-5 w-5 fill-current" />
                <span>Play</span>
              </motion.button>

              <motion.button
                onClick={() => onInfoClick(movie.id)}
                className="flex items-center gap-2 rounded-md bg-zinc-600/80 px-6 py-3 text-white transition-all hover:bg-zinc-600"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Info className="h-5 w-5" />
                <span>More Info</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>

    </div>
  );
};
