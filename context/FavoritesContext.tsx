// context/FavoritesContext.tsx

import React, { createContext, useContext, useEffect, useState } from 'react';
import { loadFavoriteIds, saveFavoriteIds } from '../services/storage';

type FavoritesContextValue = {
  favoriteIds: string[];
  isLoading: boolean;
  isFavorite: (idMeal: string) => boolean;
  toggleFavorite: (idMeal: string) => void;
};

// Creato con undefined come default: costringe a usare sempre il Provider
const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Caricamento iniziale, una sola volta, al mount del Provider
  useEffect(() => {
    (async () => {
      const ids = await loadFavoriteIds();
      console.log('❤️ [Context] Preferiti caricati:', ids);
      setFavoriteIds(ids);
      setIsLoading(false);
    })();
  }, []);

  const isFavorite = (idMeal: string) => favoriteIds.includes(idMeal);

  const toggleFavorite = (idMeal: string) => {
    setFavoriteIds(prev => {
      const next = prev.includes(idMeal)
        ? prev.filter(id => id !== idMeal)
        : [...prev, idMeal];
      saveFavoriteIds(next); // persisti subito, senza bloccare la UI
      return next;
    });
  };

  return (
    <FavoritesContext.Provider value={{ favoriteIds, isLoading, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

// Hook di comodo: così nei componenti scrivi useFavorites() invece di useContext(FavoritesContext)
export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites deve essere usato dentro <FavoritesProvider>');
  }
  return ctx;
}