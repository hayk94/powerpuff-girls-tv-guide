import { fetchEpisode } from "@/lib/api";
import { EpisodeDetails, EpisodeNotFound } from "@/components/EpisodeDetails";

interface EpisodePageProps {
  params: Promise<{ id: string }>;
}

export default async function EpisodeDetailsPage({ params }: EpisodePageProps) {
  const { id } = await params;
  const episodeId = Number(id);

  let episode;
  try {
    episode = await fetchEpisode(episodeId);
  } catch (error) {
    console.error("Failed to fetch episode:", error);
    return <EpisodeNotFound />;
  }

  return <EpisodeDetails episode={episode} />;
}
