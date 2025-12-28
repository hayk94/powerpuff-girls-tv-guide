"use client";

import { Box, Stack } from "@atlaskit/primitives";
import { Episode } from "@/types/tv-show";
import { stripHtml } from "@/lib/utils";
import { BackButton } from "./BackButton";
import { EpisodeHeader } from "./EpisodeHeader";
import { EpisodeCoverImage } from "./EpisodeCoverImage";
import { EpisodeSummary } from "./EpisodeSummary";

interface EpisodeDetailsProps {
  episode: Episode;
}

export function EpisodeDetails({ episode }: EpisodeDetailsProps) {
  return (
    <Box padding="space.600">
      <Stack space="space.600">
        <Box>
          <BackButton />
        </Box>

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
      </Stack>
    </Box>
  );
}
