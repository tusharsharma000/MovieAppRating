import React, { useState } from 'react';
import { Heart, Play, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { getImageUrl } from '../utils/tmdb';
import type { Movie } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MovieCardProps {
  movie: Movie;
  onSelect: (movieId: number) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (movieId: number) => void;
  showFavorite?: boolean;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  onSelect,
  isFavorite = false,
  onToggleFavorite,
  showFavorite = true,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite?.(movie.id);
  };

  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';

  return (
    <motion.div
      className="group relative cursor-pointer overflow-hidden rounded-md bg-zinc-900"
      onClick={() => onSelect(movie.id)}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.05, zIndex: 10 }}
    >
      <div className="aspect-[2/3] w-full overflow-hidden bg-zinc-800">
        <ImageWithFallback
          src={getImageUrl(movie.poster_path, 'w500')}
          alt={movie.title}
          className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-50"
        />
      </div>

      {/* Hover overlay with controls */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        initial={false}
        animate={{ opacity: isHovered ? 1 : 0 }}
      >
        <motion.button
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-black transition-all hover:bg-white hover:scale-110"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(movie.id);
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Play className="h-5 w-5 fill-current" />
        </motion.button>

        <div className="flex gap-2">
          {showFavorite && onToggleFavorite && (
            <motion.button
              onClick={handleFavoriteClick}
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/70 bg-black/40 transition-all hover:bg-black/60 hover:border-white"
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Heart
                className={`h-5 w-5 transition-all ${
                  isFavorite ? 'fill-red-500 text-red-500' : 'text-white'
                }`}
              />
            </motion.button>
          )}
          <motion.button
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/70 bg-black/40 transition-all hover:bg-black/60 hover:border-white"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(movie.id);
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Info className="h-5 w-5 text-white" />
          </motion.button>
        </div>
      </motion.div>

      {/* Bottom info - always visible */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-3 opacity-100 transition-opacity duration-300 group-hover:opacity-0">
        <h3 className="line-clamp-1 text-sm text-white">{movie.title}</h3>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-xs text-zinc-400">{releaseYear}</span>
          {movie.vote_average > 0 && (
            <div className="flex items-center gap-1">
              <span className="text-xs text-yellow-400">★</span>
              <span className="text-xs text-zinc-300">{movie.vote_average.toFixed(1)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Favorite badge - top corner when not hovering */}
      {showFavorite && isFavorite && !isHovered && (
        <motion.div
          className="absolute right-2 top-2 rounded-full bg-red-600 p-1.5"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          <Heart className="h-4 w-4 fill-white text-white" />
        </motion.div>
      )}
    </motion.div>
  );
};
