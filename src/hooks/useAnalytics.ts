import { useCallback } from 'react';
import { logAnalyticsEvent, AnalyticsEvents } from '../utils/firebase';
import { useAuth } from '../contexts/AuthContext';

export const useAnalytics = () => {
  const { user } = useAuth();

  const trackPageView = useCallback((pageName: string) => {
    logAnalyticsEvent(AnalyticsEvents.PAGE_VIEW, {
      page_name: pageName,
      user_id: user?.id,
    });
  }, [user]);

  const trackMovieView = useCallback((movieId: number, movieTitle: string) => {
    logAnalyticsEvent(AnalyticsEvents.VIEW_MOVIE, {
      movie_id: movieId,
      movie_title: movieTitle,
      user_id: user?.id,
    });
  }, [user]);

  const trackAddFavorite = useCallback((movieId: number, movieTitle: string) => {
    logAnalyticsEvent(AnalyticsEvents.ADD_FAVORITE, {
      movie_id: movieId,
      movie_title: movieTitle,
      user_id: user?.id,
    });
  }, [user]);

  const trackRemoveFavorite = useCallback((movieId: number, movieTitle: string) => {
    logAnalyticsEvent(AnalyticsEvents.REMOVE_FAVORITE, {
      movie_id: movieId,
      movie_title: movieTitle,
      user_id: user?.id,
    });
  }, [user]);

  const trackSearch = useCallback((searchQuery: string, resultsCount: number) => {
    logAnalyticsEvent(AnalyticsEvents.SEARCH_MOVIE, {
      search_term: searchQuery,
      results_count: resultsCount,
      user_id: user?.id,
    });
  }, [user]);

  const trackNavigation = useCallback((fromPage: string, toPage: string) => {
    logAnalyticsEvent(AnalyticsEvents.NAVIGATE, {
      from_page: fromPage,
      to_page: toPage,
      user_id: user?.id,
    });
  }, [user]);

  return {
    trackPageView,
    trackMovieView,
    trackAddFavorite,
    trackRemoveFavorite,
    trackSearch,
    trackNavigation,
  };
};
