"use client";

import { Show, Episode } from "@/types/tv-show";
import { ShowHeader } from "@/components/ShowHeader";
import { EpisodeList } from "@/components/EpisodeList";

interface ShowDetailsClientProps {
  show: Show;
  episodes: Episode[];
}

export function ShowDetailsClient({ show, episodes }: ShowDetailsClientProps) {
  return (
    <div className="p-12 flex flex-col gap-12">
      <ShowHeader show={show} />
      <EpisodeList episodes={episodes} />
    </div>
  );
}
