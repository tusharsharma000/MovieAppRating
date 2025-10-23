import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  placeholder,
  className = '',
}) => {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const onSearchRef = useRef(onSearch);

  // Keep the ref updated with the latest callback
  useEffect(() => {
    onSearchRef.current = onSearch;
  }, [onSearch]);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Trigger search when debounced query changes
  useEffect(() => {
    onSearchRef.current(debouncedQuery);
  }, [debouncedQuery]);

  const handleClear = useCallback(() => {
    setQuery('');
  }, []);

  return (
    <div className={`relative ${className}`}>
      <motion.div
        className={`relative flex items-center rounded-md border transition-all duration-200 ${
          isFocused
            ? 'border-zinc-400 bg-zinc-100 dark:border-white/40 dark:bg-black/60'
            : 'border-zinc-300 bg-zinc-50 dark:border-white/20 dark:bg-black/40'
        }`}
        animate={{ scale: isFocused ? 1.02 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <Search className={`absolute left-4 h-5 w-5 transition-colors ${
          isFocused ? 'text-zinc-900 dark:text-white' : 'text-zinc-500 dark:text-zinc-400'
        }`} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder || t.search.placeholder}
          className="w-full bg-transparent py-3 pl-12 pr-12 text-zinc-900 placeholder-zinc-500 outline-none dark:text-white dark:placeholder-zinc-400"
        />
        <AnimatePresence>
          {query && (
            <motion.button
              onClick={handleClear}
              className="absolute right-3 rounded-full p-1.5 transition-colors hover:bg-zinc-200 dark:hover:bg-white/20"
              aria-label={t.common.clear}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
