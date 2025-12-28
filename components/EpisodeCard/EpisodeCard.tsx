import Link from "next/link";
import { Episode } from "@/types/tv-show";
import { stripHtml } from "@/lib/utils";
import { EpisodeImage } from "./EpisodeImage";
import { EpisodeInfo } from "./EpisodeInfo";

interface EpisodeCardProps {
  episode: Episode;
}

export function EpisodeCard({ episode }: EpisodeCardProps) {
  return (
    <Link href={`/episode/${episode.id}`}>
      <div className="p-6 rounded-lg cursor-pointer bg-gray-100 hover:bg-gray-200 transition-colors">
        <div className="flex flex-col md:flex-row gap-4 items-start">
          {episode.image && (
            <EpisodeImage src={episode.image.medium} alt={episode.name} />
          )}

          <EpisodeInfo
            season={episode.season}
            number={episode.number}
            name={episode.name}
            airdate={episode.airdate}
            runtime={episode.runtime}
            summary={episode.summary ? stripHtml(episode.summary) : null}
          />
        </div>
      </div>
    </Link>
  );
}
