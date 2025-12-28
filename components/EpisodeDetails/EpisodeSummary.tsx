"use client";

import { Box, Stack } from "@atlaskit/primitives";
import Heading from "@atlaskit/heading";

interface EpisodeSummaryProps {
  summary: string;
}

export function EpisodeSummary({ summary }: EpisodeSummaryProps) {
  return (
    <Stack space="space.200">
      <Heading size="medium">Summary</Heading>
      <Box>
        <p style={{ margin: 0, lineHeight: 1.6, fontSize: "1rem" }}>
          {summary}
        </p>
      </Box>
    </Stack>
  );
}
