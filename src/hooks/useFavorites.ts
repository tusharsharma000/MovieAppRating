import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { storage, KEYS } from '../utils/storage';
import { db, logAnalyticsEvent, AnalyticsEvents, isFirebaseConfigured } from '../utils/firebase';
import type { FavoriteMovie } from '../types';

// Dynamically import Firestore functions only when needed
let firestoreFunctions: any = null;
try {
  const firestore = require('firebase/firestore');
  firestoreFunctions = firestore;
} catch (error) {
  // Firestore not available
}

export const useFavorites = () => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<FavoriteMovie[]>([]);

  // Load favorites from Firestore and localStorage on mount and when user changes
  useEffect(() => {
    const loadFavorites = async () => {
      if (!user) {
        setFavorites([]);
        return;
      }

      // Always load from localStorage first for immediate display
      const userFavoritesKey = `${KEYS.FAVORITES}_${user.id}`;
      const storedFavorites = storage.get<FavoriteMovie[]>(userFavoritesKey) || [];
      setFavorites(storedFavorites);

      // Only try to sync with Firestore if it's properly configured
      if (isFirebaseConfigured() && db && firestoreFunctions) {
        try {
          const favoritesRef = firestoreFunctions.doc(db, 'favorites', user.id);
          const favoritesDoc = await firestoreFunctions.getDoc(favoritesRef);
          
          if (favoritesDoc.exists()) {
            const firestoreFavorites = favoritesDoc.data().movies || [];
            setFavorites(firestoreFavorites);
            
            // Update localStorage with Firestore data
            storage.set(userFavoritesKey, firestoreFavorites);
          } else if (storedFavorites.length > 0) {
            // If no Firestore data but we have localStorage data, save to Firestore
            await firestoreFunctions.setDoc(favoritesRef, { 
              movies: storedFavorites,
              updatedAt: new Date().toISOString()
            });
          }
        } catch (error) {
          // Silently fail - already using localStorage data
        }
      }
    };

    loadFavorites();
  }, [user]);

  // Save favorites to both Firestore and localStorage
  const saveFavorites = useCallback(async (newFavorites: FavoriteMovie[]) => {
    if (!user) return;

    // Always save to localStorage immediately
    const userFavoritesKey = `${KEYS.FAVORITES}_${user.id}`;
    storage.set(userFavoritesKey, newFavorites);
    setFavorites(newFavorites);

    // Only try to save to Firestore if it's properly configured
    if (isFirebaseConfigured() && db && firestoreFunctions) {
      try {
        const favoritesRef = firestoreFunctions.doc(db, 'favorites', user.id);
        await firestoreFunctions.setDoc(favoritesRef, { 
          movies: newFavorites,
          updatedAt: new Date().toISOString()
        });
      } catch (error) {
        // Silently fail - data is already saved to localStorage
      }
    }
  }, [user]);

  // Check if a movie is favorited
  const isFavorite = useCallback((movieId: number): boolean => {
    return favorites.some(fav => fav.movieId === movieId);
  }, [favorites]);

  // Add a movie to favorites
  const addFavorite = useCallback((movieId: number, movieTitle?: string) => {
    if (!user) return;

    if (isFavorite(movieId)) return;

    const newFavorite: FavoriteMovie = {
      movieId,
      addedAt: new Date().toISOString(),
    };

    const newFavorites = [...favorites, newFavorite];
    saveFavorites(newFavorites);

    // Track analytics event
    logAnalyticsEvent(AnalyticsEvents.ADD_FAVORITE, {
      movie_id: movieId,
      movie_title: movieTitle || 'Unknown',
      user_id: user.id,
    });
  }, [user, favorites, isFavorite, saveFavorites]);

  // Remove a movie from favorites
  const removeFavorite = useCallback((movieId: number, movieTitle?: string) => {
    if (!user) return;

    const newFavorites = favorites.filter(fav => fav.movieId !== movieId);
    saveFavorites(newFavorites);

    // Track analytics event
    logAnalyticsEvent(AnalyticsEvents.REMOVE_FAVORITE, {
      movie_id: movieId,
      movie_title: movieTitle || 'Unknown',
      user_id: user.id,
    });
  }, [user, favorites, saveFavorites]);

  // Toggle favorite status
  const toggleFavorite = useCallback((movieId: number, movieTitle?: string) => {
    if (isFavorite(movieId)) {
      removeFavorite(movieId, movieTitle);
    } else {
      addFavorite(movieId, movieTitle);
    }
  }, [isFavorite, addFavorite, removeFavorite]);

  // Get favorite movie IDs
  const getFavoriteIds = useCallback((): number[] => {
    return favorites.map(fav => fav.movieId);
  }, [favorites]);

  return {
    favorites,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    getFavoriteIds,
  };
};
