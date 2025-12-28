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
    <div className="flex-1">
      <h3 className="text-xl font-semibold m-0">
        S{season}E{number}: {name}
      </h3>
      <p className="mt-2 text-sm text-gray-600">
        {airdate} • {runtime} min
      </p>
      {summary && <p className="mt-2 text-sm leading-normal">{summary}</p>}
    </div>
  );
}
