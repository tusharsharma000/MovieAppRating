// Local Storage utility functions with type safety

const STORAGE_KEYS = {
  AUTH_TOKEN: 'tmdb_auth_token',
  USER_DATA: 'tmdb_user_data',
  USERS_DB: 'tmdb_users_db',
  FAVORITES: 'tmdb_favorites',
} as const;

export const storage = {
  // Generic get/set functions
  get: <T,>(key: string): T | null => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error reading from localStorage key "${key}":`, error);
      return null;
    }
  },

  set: <T,>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error);
    }
  },

  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  },

  clear: (): void => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  },
};

export const KEYS = STORAGE_KEYS;
