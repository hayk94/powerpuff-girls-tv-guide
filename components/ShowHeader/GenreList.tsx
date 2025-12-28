"use client";

import { GenreBadge } from "./GenreBadge";

interface GenreListProps {
  genres: string[];
}

export function GenreList({ genres }: GenreListProps) {
  return (
    <div className="flex flex-wrap gap-2 items-center">
      {genres.map((genre) => (
        <GenreBadge key={genre} genre={genre} />
      ))}
    </div>
  );
}
