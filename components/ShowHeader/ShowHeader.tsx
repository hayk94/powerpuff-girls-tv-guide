"use client";

import { Box } from "@atlaskit/primitives";
import { Show } from "@/types/tv-show";
import { stripHtml } from "@/lib/utils";
import { ShowImage } from "./ShowImage";
import { ShowInfo } from "./ShowInfo";

interface ShowHeaderProps {
  show: Show;
}

export function ShowHeader({ show }: ShowHeaderProps) {
  return (
    <Box
      style={{
        display: "flex",
        gap: "2rem",
        flexDirection: "row",
        alignItems: "flex-start",
      }}
    >
      {show.image && (
        <ShowImage src={show.image.medium} alt={show.name} priority />
      )}

      <ShowInfo
        name={show.name}
        genres={show.genres}
        status={show.status}
        premiered={show.premiered}
        ended={show.ended}
        network={show.network?.name ?? null}
        summary={stripHtml(show.summary)}
      />
    </Box>
  );
}
