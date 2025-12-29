interface EpisodeInfoProps {
  id?: string;
  season: number;
  number: number;
  name: string;
  airdate: string;
  runtime: number;
  summary: string | null;
}

export function EpisodeInfo({
  id,
  season,
  number,
  name,
  airdate,
  runtime,
  summary,
}: EpisodeInfoProps) {
  return (
    <div className="flex-1">
      <h3 id={id} className="text-xl font-semibold m-0">
        S{season}E{number}: {name}
      </h3>
      <p
        className="mt-2 text-sm text-gray-600"
        aria-label={`Aired on ${airdate}, ${runtime} minutes`}
      >
        {airdate} • {runtime} min
      </p>
      {summary && <p className="mt-2 text-sm leading-normal">{summary}</p>}
    </div>
  );
}
