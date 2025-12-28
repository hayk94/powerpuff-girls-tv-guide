"use client";

import { Box, xcss } from "@atlaskit/primitives";
import Heading from "@atlaskit/heading";
import { GenreList } from "./GenreList";
import { ShowMetadata } from "./ShowMetadata";

const showInfoStyles = xcss({
  display: "flex",
  flexDirection: "column",
  gap: "space.200",
});

interface ShowInfoProps {
  name: string;
  genres: string[];
  status: string;
  premiered: string;
  ended: string | null;
  network: string | null;
  summary: string;
}

export function ShowInfo({
  name,
  genres,
  status,
  premiered,
  ended,
  network,
  summary,
}: ShowInfoProps) {
  return (
    <Box xcss={showInfoStyles} style={{ flex: 1 }}>
      <Heading size="xlarge">{name}</Heading>

      <GenreList genres={genres} />

      <ShowMetadata
        status={status}
        premiered={premiered}
        ended={ended}
        network={network}
      />

      <Box>
        <p style={{ margin: 0, lineHeight: 1.6 }}>{summary}</p>
      </Box>
    </Box>
  );
}
