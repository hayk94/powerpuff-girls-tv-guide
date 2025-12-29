import Link from "next/link";
import { Episode } from "@/types/tv-show";
import { stripHtml } from "@/lib/utils";
import { EpisodeImage } from "./EpisodeImage";
import { EpisodeInfo } from "./EpisodeInfo";
import { FavoriteButton } from "../FavoriteButton";

interface EpisodeCardProps {
  episode: Episode;
  isFavorite?: boolean;
  onToggleFavorite?: (episodeId: number) => void;
}

export function EpisodeCard({
  episode,
  isFavorite = false,
  onToggleFavorite,
}: EpisodeCardProps) {
  const episodeTitle = `Season ${episode.season} Episode ${episode.number}: ${episode.name}`;

  const handleFavoriteClick = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    onToggleFavorite?.(episode.id);
  };

  return (
    <article className="relative">
      {onToggleFavorite && (
        <div className="absolute top-4 right-4 z-10">
          <FavoriteButton
            isFavorite={isFavorite}
            onToggle={handleFavoriteClick}
          />
        </div>
      )}

      <Link
        href={`/episode/${episode.id}`}
        className="block p-6 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        <div className="flex flex-col md:flex-row gap-4 items-start">
          {episode.image ? (
            <EpisodeImage 
              src={episode.image.medium} 
              alt={`Cover image for ${episodeTitle}`}
            />
          ) : (
            <div className="relative w-full h-[200px] md:w-[160px] md:h-[90px] rounded overflow-hidden shrink-0 bg-gray-300 flex items-center justify-center">
              <span className="text-gray-700 text-sm">No Image</span>
            </div>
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
