import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MovieCard } from './MovieCard';
import { MovieCardSkeleton } from './MovieCardSkeleton';
import { useLanguage } from '../contexts/LanguageContext';
import type { Movie } from '../types';

interface MovieListProps {
  title: string;
  movies: Movie[];
  onSelectMovie: (movieId: number) => void;
  isFavorite?: (movieId: number) => boolean;
  onToggleFavorite?: (movieId: number) => void;
  loading?: boolean;
  error?: string | null;
}

export const MovieList: React.FC<MovieListProps> = ({
  title,
  movies,
  onSelectMovie,
  isFavorite,
  onToggleFavorite,
  loading = false,
  error = null,
}) => {
  const { t } = useLanguage();
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
      const newScrollLeft =
        direction === 'left'
          ? scrollContainerRef.current.scrollLeft - scrollAmount
          : scrollContainerRef.current.scrollLeft + scrollAmount;

      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth',
      });
    }
  };

  if (error) {
    return (
      <div className="mb-12">
        <h2 className="mb-4 text-xl text-white">{title}</h2>
        <div className="rounded-lg bg-red-900/20 p-4 text-red-400">
          {t.common.error}: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="group/list relative mb-12">
      <motion.h2
        className="mb-4 min-h-[2rem] text-xl text-zinc-900 dark:text-white"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        {title}
      </motion.h2>

      <div className="relative">
        <AnimatePresence>
          {showLeftArrow && !loading && movies.length > 0 && (
            <motion.button
              onClick={() => scroll('left')}
              className="absolute -left-4 top-1/2 z-20 flex h-16 w-12 -translate-y-1/2 items-center justify-center rounded-r-md bg-black/80 opacity-0 backdrop-blur-sm transition-all hover:bg-black/90 group-hover/list:opacity-100"
              aria-label="Scroll left"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft className="h-8 w-8 text-white" />
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showRightArrow && !loading && movies.length > 0 && (
            <motion.button
              onClick={() => scroll('right')}
              className="absolute -right-4 top-1/2 z-20 flex h-16 w-12 -translate-y-1/2 items-center justify-center rounded-l-md bg-black/80 opacity-0 backdrop-blur-sm transition-all hover:bg-black/90 group-hover/list:opacity-100"
              aria-label="Scroll right"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight className="h-8 w-8 text-white" />
            </motion.button>
          )}
        </AnimatePresence>

        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide sm:gap-3"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {loading ? (
            Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="w-36 flex-shrink-0 sm:w-48">
                <MovieCardSkeleton />
              </div>
            ))
          ) : movies.length > 0 ? (
            movies.map((movie, index) => (
              <motion.div
                key={movie.id}
                className="w-36 flex-shrink-0 sm:w-48"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <MovieCard
                  movie={movie}
                  onSelect={onSelectMovie}
                  isFavorite={isFavorite?.(movie.id)}
                  onToggleFavorite={onToggleFavorite}
                  showFavorite={!!onToggleFavorite}
                />
              </motion.div>
            ))
          ) : (
            <div className="text-zinc-400">{t.search.noResults}</div>
          )}
        </div>
      </div>
    </div>
  );
};
