import { Episode, Show } from "@/types/tv-show";

const API_BASE_URL = "https://api.tvmaze.com";
const SHOW_ID = 6771; // Powerpuff Girls

/**
 * Fetch show information
 */
export async function fetchShow(): Promise<Show> {
  const response = await fetch(`${API_BASE_URL}/shows/${SHOW_ID}`, {
    next: { revalidate: 3600 }, // Cache for 1 hour
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch show: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetch all episodes for the show
 */
export async function fetchEpisodes(): Promise<Episode[]> {
  const response = await fetch(`${API_BASE_URL}/shows/${SHOW_ID}/episodes`, {
    next: { revalidate: 3600 }, // Cache for 1 hour
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch episodes: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetch a single episode by ID
 */
export async function fetchEpisode(episodeId: number): Promise<Episode> {
  const response = await fetch(`${API_BASE_URL}/episodes/${episodeId}`, {
    next: { revalidate: 3600 }, // Cache for 1 hour
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch episode: ${response.statusText}`);
  }

  return response.json();
}
