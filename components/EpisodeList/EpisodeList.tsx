"use client";

import { Episode } from "@/types/tv-show";
import { EpisodeCard } from "../EpisodeCard";

interface EpisodeListProps {
  episodes: Episode[];
}

export function EpisodeList({ episodes }: EpisodeListProps) {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-3xl font-bold m-0">Episodes</h2>

      <div className="flex flex-col gap-2">
        {episodes.map((episode) => (
          <EpisodeCard key={episode.id} episode={episode} />
        ))}
      </div>
    </div>
  );
}
