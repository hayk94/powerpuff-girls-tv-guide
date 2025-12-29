"use client";

import { Episode } from "@/types/tv-show";
import { EpisodeCard } from "../EpisodeCard";

interface EpisodeListProps {
  episodes: Episode[];
}

export function EpisodeList({ episodes }: EpisodeListProps) {
  return (
    <section aria-labelledby="episodes-heading" className="flex flex-col gap-6">
      <h2 id="episodes-heading" className="text-3xl font-bold m-0">
        Episodes
      </h2>

      <div className="flex flex-col gap-2" role="list" aria-label="Episode list">
        {episodes.map((episode) => (
          <div key={episode.id} role="listitem">
            <EpisodeCard episode={episode} />
          </div>
        ))}
      </div>
    </section>
  );
}
