"use client";

import { Inline } from "@atlaskit/primitives";
import { GenreBadge } from "./GenreBadge";

interface GenreListProps {
  genres: string[];
}

export function GenreList({ genres }: GenreListProps) {
  return (
    <Inline space="space.100" alignBlock="center">
      {genres.map((genre) => (
        <GenreBadge key={genre} genre={genre} />
      ))}
    </Inline>
  );
}
