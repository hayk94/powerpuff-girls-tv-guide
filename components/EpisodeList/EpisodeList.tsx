"use client";

import { Episode } from "@/types/tv-show";
import { EpisodeCard } from "../EpisodeCard";
import { EpisodeGridCard } from "../EpisodeCard/EpisodeGridCard";
import { useState, useEffect } from "react";
import { useFavorites } from "@/hooks/useFavorites";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useEpisodeFilters } from "@/hooks/useEpisodeFilters";
import { SearchInput } from "../SearchInput";
import { ViewToggle, ViewMode } from "../ViewToggle";
import { FavoritesFilter } from "../FavoritesFilter";

interface EpisodeListProps {
  episodes: Episode[];
}

export function EpisodeList({ episodes }: EpisodeListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { toggleFavorite, isFavorite, favoritesCount } = useFavorites();
  const [viewMode, setViewMode] = useLocalStorage<ViewMode>("viewMode", "grid");

  // Prevent hydration mismatch by only showing localStorage values after mount
  // This is a legitimate use of setState in useEffect for detecting client-side hydration.
  // See: https://react.dev/reference/react/useEffect#displaying-different-content-on-the-server-and-the-client
  // And: https://medium.com/@dimterion/using-local-storage-in-next-js-application-b1557c69e152
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  const filteredEpisodes = useEpisodeFilters({
    episodes,
    searchQuery,
    showFavoritesOnly,
    isFavorite,
  });

  const toggleViewMode = () => {
    setViewMode(viewMode === "list" ? "grid" : "list");
  };

  const isGridView = (isMounted ? viewMode : "list") === "grid";
  const containerClass = isGridView
    ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
    : "flex flex-col gap-2";

  return (
    <section aria-labelledby="episodes-heading" className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 id="episodes-heading" className="text-3xl font-bold m-0">
          Episodes ({filteredEpisodes.length})
        </h2>

        <div className="flex flex-col sm:flex-row gap-2">
          <ViewToggle
            viewMode={isMounted ? viewMode : "list"}
            onToggle={toggleViewMode}
          />
          <FavoritesFilter
            isActive={showFavoritesOnly}
            count={isMounted ? favoritesCount : 0}
            onToggle={() => setShowFavoritesOnly(!showFavoritesOnly)}
          />
        </div>
      </div>

      <SearchInput
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search episodes..."
      />

      {filteredEpisodes.length === 0 ? (
        <p className="text-gray-600 text-center py-8">
          {showFavoritesOnly
            ? "No favorite episodes yet. Click the ❤️ on episodes to add them!"
            : "No episodes found matching your search."}
        </p>
      ) : (
        <div className={containerClass} role="list" aria-label="Episode list">
          {filteredEpisodes.map((episode) => (
            <div key={episode.id} role="listitem">
              {isGridView ? (
                <EpisodeGridCard
                  episode={episode}
                  isFavorite={isMounted ? isFavorite(episode.id) : false}
                  onToggleFavorite={toggleFavorite}
                />
              ) : (
                <EpisodeCard
                  episode={episode}
                  isFavorite={isMounted ? isFavorite(episode.id) : false}
                  onToggleFavorite={toggleFavorite}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
