"use client";

import Heading from "@atlaskit/heading";
import { Episode } from "@/types/tv-show";
import { EpisodeCard } from "../EpisodeCard";

interface EpisodeListProps {
  episodes: Episode[];
}

export function EpisodeList({ episodes }: EpisodeListProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <Heading size="large">Episodes</Heading>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {episodes.map((episode) => (
          <EpisodeCard key={episode.id} episode={episode} />
        ))}
      </div>
    </div>
  );
}
