import React from 'react';
import { motion } from 'motion/react';

export const MovieCardSkeleton: React.FC = () => {
  return (
    <div className="relative overflow-hidden rounded-md bg-zinc-900">
      <div className="aspect-[2/3] w-full shimmer bg-zinc-800" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-3">
        <div className="shimmer mb-2 h-4 w-3/4 rounded bg-zinc-700" />
        <div className="shimmer h-3 w-1/2 rounded bg-zinc-700" />
      </div>
    </div>
  );
};

interface MovieGridSkeletonProps {
  count?: number;
}

export const MovieGridSkeleton: React.FC<MovieGridSkeletonProps> = ({ count = 20 }) => {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {Array.from({ length: count }).map((_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          <MovieCardSkeleton />
        </motion.div>
      ))}
    </div>
  );
};
