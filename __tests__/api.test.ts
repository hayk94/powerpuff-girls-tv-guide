import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fetchShow, fetchEpisodes, fetchEpisode } from "@/lib/api";

const mockShow = {
  id: 6771,
  name: "The Powerpuff Girls",
  genres: ["Comedy", "Action", "Science-Fiction"],
  status: "Ended",
  premiered: "2016-04-04",
  ended: "2019-06-16",
  network: { name: "Cartoon Network" },
  summary: "<p>The Powerpuff Girls save the day.</p>",
  image: {
    medium:
      "https://static.tvmaze.com/uploads/images/medium_portrait/53/133556.jpg",
    original:
      "https://static.tvmaze.com/uploads/images/original_untouched/53/133556.jpg",
  },
};

const mockEpisodes = [
  {
    id: 657308,
    name: "Monkey See, Doggie Do",
    season: 1,
    number: 1,
    airdate: "2016-04-04",
    runtime: 23,
    summary: "<p>The girls must stop Mojo.</p>",
    image: {
      medium:
        "https://static.tvmaze.com/uploads/images/medium_landscape/1/2.jpg",
      original:
        "https://static.tvmaze.com/uploads/images/original_untouched/1/2.jpg",
    },
  },
  {
    id: 657309,
    name: "Mommy Fearest",
    season: 1,
    number: 2,
    airdate: "2016-04-04",
    runtime: 23,
    summary: "<p>Sedusa pretends to be the girls' mom.</p>",
    image: {
      medium:
        "https://static.tvmaze.com/uploads/images/medium_landscape/1/3.jpg",
      original:
        "https://static.tvmaze.com/uploads/images/original_untouched/1/3.jpg",
    },
  },
];

describe("API functions", () => {
  beforeEach(() => {
    // Mock global fetch
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("fetchShow", () => {
    it("should fetch show data successfully", async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: true,
        json: async () => mockShow,
      });

      const result = await fetchShow();

      expect(global.fetch).toHaveBeenCalledWith(
        "https://api.tvmaze.com/shows/6771",
        { next: { revalidate: 3600 } },
      );
      expect(result).toEqual(mockShow);
    });

    it("should throw error when fetch fails", async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: "Not Found",
      });

      await expect(fetchShow()).rejects.toThrow(
        "Failed to fetch show: Not Found",
      );
    });

    it("should throw error when network fails", async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
        new Error("Network error"),
      );

      await expect(fetchShow()).rejects.toThrow("Network error");
    });
  });

  describe("fetchEpisodes", () => {
    it("should fetch episodes data successfully", async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: true,
        json: async () => mockEpisodes,
      });

      const result = await fetchEpisodes();

      expect(global.fetch).toHaveBeenCalledWith(
        "https://api.tvmaze.com/shows/6771/episodes",
        { next: { revalidate: 3600 } },
      );
      expect(result).toEqual(mockEpisodes);
      expect(result).toHaveLength(2);
    });

    it("should throw error when fetch fails", async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: "Internal Server Error",
      });

      await expect(fetchEpisodes()).rejects.toThrow(
        "Failed to fetch episodes: Internal Server Error",
      );
    });
  });

  describe("fetchEpisode", () => {
    it("should fetch single episode data successfully", async () => {
      const mockEpisode = mockEpisodes[0];
      (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: true,
        json: async () => mockEpisode,
      });

      const result = await fetchEpisode(657308);

      expect(global.fetch).toHaveBeenCalledWith(
        "https://api.tvmaze.com/episodes/657308",
        { next: { revalidate: 3600 } },
      );
      expect(result).toEqual(mockEpisode);
    });

    it("should throw error when episode not found", async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: "Not Found",
      });

      await expect(fetchEpisode(999999)).rejects.toThrow(
        "Failed to fetch episode: Not Found",
      );
    });

    it("should handle different episode IDs", async () => {
      const mockEpisode = mockEpisodes[1];
      (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: true,
        json: async () => mockEpisode,
      });

      const result = await fetchEpisode(657309);

      expect(result.id).toBe(657309);
      expect(result.name).toBe("Mommy Fearest");
    });
  });
});
