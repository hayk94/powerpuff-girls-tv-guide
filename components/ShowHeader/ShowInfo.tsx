"use client";

import { GenreList } from "./GenreList";
import { ShowMetadata } from "./ShowMetadata";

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
    <div className="flex flex-col gap-4 flex-1">
      <h1 className="text-4xl font-bold m-0">{name}</h1>

      <GenreList genres={genres} />

      <ShowMetadata
        status={status}
        premiered={premiered}
        ended={ended}
        network={network}
      />

      <p className="m-0 leading-relaxed">{summary}</p>
    </div>
  );
}
