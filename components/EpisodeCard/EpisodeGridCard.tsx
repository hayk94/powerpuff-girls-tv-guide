import Link from "next/link";
import Image from "next/image";
import { Episode } from "@/types/tv-show";
import { FavoriteButton } from "../FavoriteButton";

interface EpisodeGridCardProps {
  episode: Episode;
  isFavorite?: boolean;
  onToggleFavorite?: (episodeId: number) => void;
}

export function EpisodeGridCard({
  episode,
  isFavorite = false,
  onToggleFavorite,
}: EpisodeGridCardProps) {
  const episodeTitle = `Season ${episode.season} Episode ${episode.number}: ${episode.name}`;

  const handleFavoriteClick = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    onToggleFavorite?.(episode.id);
  };

  return (
    <article className="relative group">
      {onToggleFavorite && (
        <div className="absolute top-2 right-2 z-10">
          <FavoriteButton
            isFavorite={isFavorite}
            onToggle={handleFavoriteClick}
          />
        </div>
      )}

      <Link
        href={`/episode/${episode.id}`}
        className="block rounded-lg overflow-hidden bg-gray-100 hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        {episode.image ? (
          <div className="relative w-full aspect-video">
            <Image
              src={episode.image.medium}
              alt={`Cover image for ${episodeTitle}`}
              fill
              className="object-cover"
            />
          </div>
        ) : (
          <div className="relative w-full aspect-video bg-gray-300 flex items-center justify-center">
            <span className="text-gray-700 text-sm">No Image</span>
          </div>
        )}

        <div className="p-3">
          <h3 className="text-sm font-semibold m-0 line-clamp-2">
            S{episode.season}E{episode.number}: {episode.name}
          </h3>
          <p className="mt-1 text-xs text-gray-600">
            {episode.airdate} • {episode.runtime} min
          </p>
        </div>
      </Link>
    </article>
  );
}
