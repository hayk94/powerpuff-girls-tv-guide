"use client";

import { Stack } from "@atlaskit/primitives";
import Heading from "@atlaskit/heading";
import { Episode } from "@/types/tv-show";
import { EpisodeCard } from "../EpisodeCard";

interface EpisodeListProps {
  episodes: Episode[];
}

export function EpisodeList({ episodes }: EpisodeListProps) {
  return (
    <Stack space="space.300">
      <Heading size="large">Episodes</Heading>

      <Stack space="space.200">
        {episodes.map((episode) => (
          <EpisodeCard key={episode.id} episode={episode} />
        ))}
      </Stack>
    </Stack>
  );
}
