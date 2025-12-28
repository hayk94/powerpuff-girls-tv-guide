"use client";

import { Box } from "@atlaskit/primitives";

interface GenreBadgeProps {
  genre: string;
}

export function GenreBadge({ genre }: GenreBadgeProps) {
  return (
    <Box
      padding="space.050"
      style={{
        backgroundColor: "var(--ds-background-accent-blue-subtler)",
        borderRadius: "4px",
        padding: "4px 8px",
        fontSize: "0.875rem",
      }}
    >
      {genre}
    </Box>
  );
}
