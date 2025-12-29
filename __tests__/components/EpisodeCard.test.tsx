import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { EpisodeCard } from "@/components/EpisodeCard";
import { Episode } from "@/types/tv-show";

const mockEpisode: Episode = {
  id: 1,
  name: "Monkey See, Doggie Do",
  season: 1,
  number: 1,
  airdate: "2016-11-18",
  runtime: 23,
  summary: "<p>The Powerpuff Girls must stop Mojo Jojo.</p>",
  image: {
    medium: "https://static.tvmaze.com/uploads/images/medium_landscape/1/2.jpg",
    original:
      "https://static.tvmaze.com/uploads/images/original_untouched/1/2.jpg",
  },
};

describe("EpisodeCard", () => {
  it("should render episode information", () => {
    render(<EpisodeCard episode={mockEpisode} />);

    expect(screen.getByText(/S1E1: Monkey See, Doggie Do/)).toBeInTheDocument();
    expect(screen.getByText(/2016-11-18/)).toBeInTheDocument();
    expect(screen.getByText(/23 min/)).toBeInTheDocument();
    expect(
      screen.getByText(/The Powerpuff Girls must stop Mojo Jojo./),
    ).toBeInTheDocument();
  });

  it("should render as a link to episode details page", () => {
    render(<EpisodeCard episode={mockEpisode} />);

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/episode/1");
  });

  it("should have proper ARIA attributes", () => {
    render(<EpisodeCard episode={mockEpisode} />);

    const article = screen.getByRole("article");
    expect(article).toBeInTheDocument();

    const heading = screen.getByRole("heading", { level: 3 });
    expect(heading).toHaveTextContent("S1E1: Monkey See, Doggie Do");
  });

  it("should render episode image with alt text", () => {
    render(<EpisodeCard episode={mockEpisode} />);

    const image = screen.getByAltText(
      /Cover image for Season 1 Episode 1: Monkey See, Doggie Do/,
    );
    expect(image).toBeInTheDocument();
  });

  it("should render placeholder if image not provided", () => {
    const episodeWithoutImage = { ...mockEpisode, image: null };
    render(<EpisodeCard episode={episodeWithoutImage} />);

    const image = screen.queryByRole("img");
    expect(image).not.toBeInTheDocument();
    expect(screen.getByText("No Image")).toBeInTheDocument();
  });

  it("should render without summary if not provided", () => {
    const episodeWithoutSummary = { ...mockEpisode, summary: null };
    render(<EpisodeCard episode={episodeWithoutSummary} />);

    const summary = screen.queryByText(
      /The Powerpuff Girls must stop Mojo Jojo./,
    );
    expect(summary).not.toBeInTheDocument();
  });

  it("should strip HTML from summary", () => {
    render(<EpisodeCard episode={mockEpisode} />);

    // Should render stripped text, not HTML tags
    expect(
      screen.getByText(/The Powerpuff Girls must stop Mojo Jojo./),
    ).toBeInTheDocument();
    expect(screen.queryByText(/<p>/)).not.toBeInTheDocument();
  });
});
