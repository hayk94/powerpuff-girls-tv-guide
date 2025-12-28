"use client";

import { Box, Stack } from "@atlaskit/primitives";
import { mockEpisodes, mockShow } from "@/lib/mock-data";
import { ShowHeader } from "@/components/ShowHeader";
import { EpisodeList } from "@/components/EpisodeList";

export default function ShowDetailsPage() {
  const show = mockShow;
  const episodes = mockEpisodes;

  return (
    <Box padding="space.600">
      <Stack space="space.600">
        <ShowHeader show={show} />
        <EpisodeList episodes={episodes} />
      </Stack>
    </Box>
  );
}
