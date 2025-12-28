"use client";

import { Box } from "@atlaskit/primitives";

interface ShowMetadataProps {
  status: string;
  premiered: string;
  ended: string | null;
  network: string | null;
}

export function ShowMetadata({
  status,
  premiered,
  ended,
  network,
}: ShowMetadataProps) {
  return (
    <Box>
      <p
        style={{
          margin: 0,
          fontSize: "0.875rem",
          color: "var(--ds-text-subtlest)",
        }}
      >
        {status} • {premiered}
        {ended && ` - ${ended}`}
        {network && ` • ${network}`}
      </p>
    </Box>
  );
}
