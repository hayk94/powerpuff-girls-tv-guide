"use client";

import { useParams } from "next/navigation";
import { mockEpisodes } from "@/lib/mock-data";
import { EpisodeDetails, EpisodeNotFound } from "@/components/EpisodeDetails";

export default function EpisodeDetailsPage() {
  const params = useParams();
  const episodeId = Number(params.id);

  const episode = mockEpisodes.find((ep) => ep.id === episodeId);

  if (!episode) {
    return <EpisodeNotFound />;
  }

  return <EpisodeDetails episode={episode} />;
}
