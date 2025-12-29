import { useState, useCallback } from "react";

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<number>>(() => {
    try {
      const saved = localStorage.getItem("favorites");
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch (error) {
      console.error("Error loading favorites:", error);
      return new Set();
    }
  });

  const toggleFavorite = useCallback((episodeId: number) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(episodeId)) {
        newFavorites.delete(episodeId);
      } else {
        newFavorites.add(episodeId);
      }

      try {
        localStorage.setItem("favorites", JSON.stringify([...newFavorites]));
      } catch (error) {
        console.error("Error saving favorites:", error);
      }

      return newFavorites;
    });
  }, []);

  const isFavorite = useCallback(
    (episodeId: number) => favorites.has(episodeId),
    [favorites],
  );

  return {
    favorites,
    toggleFavorite,
    isFavorite,
    favoritesCount: favorites.size,
  };
}
