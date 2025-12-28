import { fetchEpisodes } from "@/lib/api";
import { EpisodeList } from "./EpisodeList";

export async function EpisodeListAsync() {
  const episodes = await fetchEpisodes();
  return <EpisodeList episodes={episodes} />;
}
