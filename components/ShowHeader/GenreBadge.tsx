"use client";

interface GenreBadgeProps {
  genre: string;
}

export function GenreBadge({ genre }: GenreBadgeProps) {
  return (
    <span className="px-2 py-1 rounded text-sm bg-blue-100 text-blue-800">
      {genre}
    </span>
  );
}
