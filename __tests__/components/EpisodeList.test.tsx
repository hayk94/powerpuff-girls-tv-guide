import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { EpisodeList } from "@/components/EpisodeList";
import { Episode } from "@/types/tv-show";

const mockEpisodes: Episode[] = [
  {
    id: 1,
    name: "Episode One",
    season: 1,
    number: 1,
    airdate: "2016-04-04",
    runtime: 23,
    summary: "<p>First episode summary</p>",
    image: {
      medium: "https://example.com/image1.jpg",
      original: "https://example.com/image1-orig.jpg",
    },
  },
  {
    id: 2,
    name: "Episode Two",
    season: 1,
    number: 2,
    airdate: "2016-04-05",
    runtime: 23,
    summary: "<p>Second episode summary</p>",
    image: {
      medium: "https://example.com/image2.jpg",
      original: "https://example.com/image2-orig.jpg",
    },
  },
];

describe("EpisodeList", () => {
  it("should render episodes heading", () => {
    render(<EpisodeList episodes={mockEpisodes} />);

    expect(
      screen.getByRole("heading", { name: /episodes/i }),
    ).toBeInTheDocument();
  });

  it("should render all episodes", () => {
    render(<EpisodeList episodes={mockEpisodes} />);

    expect(screen.getByText(/Episode One/)).toBeInTheDocument();
    expect(screen.getByText(/Episode Two/)).toBeInTheDocument();
  });

  it("should render as a section with aria-labelledby", () => {
    render(<EpisodeList episodes={mockEpisodes} />);

    const section = screen.getByRole("region");
    expect(section).toHaveAttribute("aria-labelledby", "episodes-heading");
  });

  it("should render list with proper aria-label", () => {
    render(<EpisodeList episodes={mockEpisodes} />);

    const list = screen.getByRole("list", { name: /episode list/i });
    expect(list).toBeInTheDocument();
  });

  it("should render correct number of list items", () => {
    render(<EpisodeList episodes={mockEpisodes} />);

    const listItems = screen.getAllByRole("listitem");
    expect(listItems).toHaveLength(2);
  });

  it("should handle empty episodes array", () => {
    render(<EpisodeList episodes={[]} />);

    expect(
      screen.getByRole("heading", { name: /episodes/i }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
  });
});
