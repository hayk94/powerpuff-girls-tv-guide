import Link from "next/link";
import { Episode } from "@/types/tv-show";
import { stripHtml } from "@/lib/utils";
import { EpisodeImage } from "./EpisodeImage";
import { EpisodeInfo } from "./EpisodeInfo";

interface EpisodeCardProps {
  episode: Episode;
}

export function EpisodeCard({ episode }: EpisodeCardProps) {
  const episodeTitle = `Season ${episode.season} Episode ${episode.number}: ${episode.name}`;
  
  return (
    <article className="relative">
      <Link 
        href={`/episode/${episode.id}`}
        className="block p-6 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        <div className="flex flex-col md:flex-row gap-4 items-start">
          {episode.image && (
            <EpisodeImage 
              src={episode.image.medium} 
              alt={`Cover image for ${episodeTitle}`}
            />
          )}

          <EpisodeInfo
            id={`episode-${episode.id}-title`}
            season={episode.season}
            number={episode.number}
            name={episode.name}
            airdate={episode.airdate}
            runtime={episode.runtime}
            summary={episode.summary ? stripHtml(episode.summary) : null}
          />
        </div>
      </Link>
    </article>
  );
}
