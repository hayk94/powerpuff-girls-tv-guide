"use client";

import { Box, xcss } from "@atlaskit/primitives";
import Link from "next/link";
import { Episode } from "@/types/tv-show";
import { stripHtml } from "@/lib/utils";
import { EpisodeImage } from "./EpisodeImage";
import { EpisodeInfo } from "./EpisodeInfo";

const episodeCardStyles = xcss({
  padding: "space.300",
  backgroundColor: "color.background.neutral",
  cursor: "pointer",
  ":hover": {
    backgroundColor: "color.background.neutral.hovered",
  },
});

interface EpisodeCardProps {
  episode: Episode;
}

export function EpisodeCard({ episode }: EpisodeCardProps) {
  return (
    <Link
      href={`/episode/${episode.id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <Box xcss={episodeCardStyles} style={{ borderRadius: "8px" }}>
        <div
          className="episode-card-container"
          style={{
            display: "flex",
            gap: "1rem",
            alignItems: "flex-start",
          }}
        >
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
      </Box>
    </Link>
  );
}
