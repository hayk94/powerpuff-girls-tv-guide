"use client";

import { Episode } from "@/types/tv-show";
import { stripHtml } from "@/lib/utils";
import { BackButton } from "./BackButton";
import { EpisodeHeader } from "./EpisodeHeader";
import { EpisodeCoverImage } from "./EpisodeCoverImage";
import { EpisodeSummary } from "./EpisodeSummary";

interface EpisodeDetailsProps {
  episode: Episode;
}

export function EpisodeDetails({ episode }: EpisodeDetailsProps) {
  return (
    <>
      <BackButton />

      <EpisodeHeader
        season={episode.season}
        number={episode.number}
        name={episode.name}
        airdate={episode.airdate}
        runtime={episode.runtime}
      />

      {episode.image && (
        <EpisodeCoverImage src={episode.image.original} alt={episode.name} />
      )}

      {episode.summary && (
        <EpisodeSummary summary={stripHtml(episode.summary)} />
      )}
    </>
  );
}
