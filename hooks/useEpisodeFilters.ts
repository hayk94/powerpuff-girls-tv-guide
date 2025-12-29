import { useMemo } from "react";
import { Episode } from "@/types/tv-show";

interface UseEpisodeFiltersProps {
  episodes: Episode[];
  searchQuery: string;
  showFavoritesOnly: boolean;
  isFavorite: (episodeId: number) => boolean;
}

export function useEpisodeFilters({
  episodes,
  searchQuery,
  showFavoritesOnly,
  isFavorite,
}: UseEpisodeFiltersProps) {
  return useMemo(() => {
    let filtered = episodes;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter((episode) =>
        episode.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Filter by favorites
    if (showFavoritesOnly) {
      filtered = filtered.filter((episode) => isFavorite(episode.id));
    }

    return filtered;
  }, [episodes, searchQuery, showFavoritesOnly, isFavorite]);
}
