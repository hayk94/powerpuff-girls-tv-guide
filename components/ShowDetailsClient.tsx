"use client";

import { Box, Stack } from "@atlaskit/primitives";
import { Show, Episode } from "@/types/tv-show";
import { ShowHeader } from "@/components/ShowHeader";
import { EpisodeList } from "@/components/EpisodeList";

interface ShowDetailsClientProps {
  show: Show;
  episodes: Episode[];
}

export function ShowDetailsClient({ show, episodes }: ShowDetailsClientProps) {
  return (
    <Box padding="space.600">
      <Stack space="space.600">
        <ShowHeader show={show} />
        <EpisodeList episodes={episodes} />
      </Stack>
    </Box>
  );
}
