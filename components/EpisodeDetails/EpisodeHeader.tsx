"use client";

import { Box, Stack } from "@atlaskit/primitives";
import Heading from "@atlaskit/heading";

interface EpisodeHeaderProps {
  season: number;
  number: number;
  name: string;
  airdate: string;
  runtime: number;
}

export function EpisodeHeader({
  season,
  number,
  name,
  airdate,
  runtime,
}: EpisodeHeaderProps) {
  return (
    <Stack space="space.400">
      <Heading size="xlarge">
        S{season}E{number}: {name}
      </Heading>

      <Box>
        <p
          style={{
            margin: 0,
            fontSize: "0.875rem",
            color: "var(--ds-text-subtlest)",
          }}
        >
          {airdate} • {runtime} min
        </p>
      </Box>
    </Stack>
  );
}
