"use client";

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
    <div className="flex flex-col gap-4">
      <h1 className="text-4xl font-bold m-0">
        S{season}E{number}: {name}
      </h1>

      <p className="m-0 text-sm text-gray-600">
        {airdate} • {runtime} min
      </p>
    </div>
  );
}
