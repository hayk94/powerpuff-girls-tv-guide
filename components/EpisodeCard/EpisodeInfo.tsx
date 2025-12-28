"use client";

import { Box } from "@atlaskit/primitives";
import Heading from "@atlaskit/heading";

interface EpisodeInfoProps {
  season: number;
  number: number;
  name: string;
  airdate: string;
  runtime: number;
  summary: string | null;
}

export function EpisodeInfo({
  season,
  number,
  name,
  airdate,
  runtime,
  summary,
}: EpisodeInfoProps) {
  return (
    <Box style={{ flex: 1 }}>
      <Heading size="small">
        S{season}E{number}: {name}
      </Heading>
      <p
        style={{
          margin: "0.5rem 0 0",
          fontSize: "0.875rem",
          color: "var(--ds-text-subtlest)",
        }}
      >
        {airdate} • {runtime} min
      </p>
      {summary && (
        <p
          style={{
            margin: "0.5rem 0 0",
            fontSize: "0.875rem",
            lineHeight: 1.5,
          }}
        >
          {summary}
        </p>
      )}
    </Box>
  );
}
