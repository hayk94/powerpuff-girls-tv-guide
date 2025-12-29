"use client";

import { Episode } from "@/types/tv-show";
import { stripHtml } from "@/lib/utils";
import { BackButton } from "./BackButton";
import { EpisodeHeader } from "./EpisodeHeader";
import { EpisodeCoverImage } from "./EpisodeCoverImage";
import { EpisodeSummary } from "./EpisodeSummary";
import { FavoriteButton } from "../FavoriteButton";
import { useFavorites } from "@/hooks/useFavorites";
import { useState, useEffect } from "react";

interface EpisodeDetailsProps {
  episode: Episode;
}

export function EpisodeDetails({ episode }: EpisodeDetailsProps) {
  const [isMounted, setIsMounted] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  // Prevent hydration mismatch by only showing localStorage values after mount
  // This is a legitimate use of setState in useEffect for detecting client-side hydration.
  // See: https://react.dev/reference/react/useEffect#displaying-different-content-on-the-server-and-the-client
  // And: https://medium.com/@dimterion/using-local-storage-in-next-js-application-b1557c69e152
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <BackButton />
        <FavoriteButton
          isFavorite={isMounted ? isFavorite(episode.id) : false}
          onToggle={() => toggleFavorite(episode.id)}
        />
      </div>

      <EpisodeHeader
        season={episode.season}
        number={episode.number}
        name={episode.name}
        airdate={episode.airdate}
        runtime={episode.runtime}
      />

      {episode.image && (
        <EpisodeCoverImage src={episode.image.original} alt={episode.name} />
      )}

      {episode.summary && (
        <EpisodeSummary summary={stripHtml(episode.summary)} />
      )}
    </>
  );
}
