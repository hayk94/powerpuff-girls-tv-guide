import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FavoriteButton } from "@/components/FavoriteButton";
import { SearchInput } from "@/components/SearchInput";
import { ViewToggle } from "@/components/ViewToggle";
import { FavoritesFilter } from "@/components/FavoritesFilter";
import { EpisodeGridCard } from "@/components/EpisodeCard/EpisodeGridCard";
import { Episode } from "@/types/tv-show";

describe("FavoriteButton", () => {
  it("should render with correct aria-label when not favorite", () => {
    const mockToggle = vi.fn();
    render(<FavoriteButton isFavorite={false} onToggle={mockToggle} />);

    const button = screen.getByRole("button", {
      name: "Add to favorites",
    });
    expect(button).toBeInTheDocument();
  });

  it("should render with correct aria-label when favorite", () => {
    const mockToggle = vi.fn();
    render(<FavoriteButton isFavorite={true} onToggle={mockToggle} />);

    const button = screen.getByRole("button", {
      name: "Remove from favorites",
    });
    expect(button).toBeInTheDocument();
  });

  it("should have correct aria-pressed attribute", () => {
    const mockToggle = vi.fn();
    const { rerender } = render(
      <FavoriteButton isFavorite={false} onToggle={mockToggle} />,
    );

    let button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "false");

    rerender(<FavoriteButton isFavorite={true} onToggle={mockToggle} />);
    button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("should call onToggle when clicked", async () => {
    const user = userEvent.setup();
    const mockToggle = vi.fn();
    render(<FavoriteButton isFavorite={false} onToggle={mockToggle} />);

    const button = screen.getByRole("button");
    await user.click(button);

    expect(mockToggle).toHaveBeenCalledTimes(1);
  });

  it("should display different icons for favorite states", () => {
    const mockToggle = vi.fn();
    const { rerender } = render(
      <FavoriteButton isFavorite={false} onToggle={mockToggle} />,
    );

    expect(screen.getByText("🤍")).toBeInTheDocument();

    rerender(<FavoriteButton isFavorite={true} onToggle={mockToggle} />);
    expect(screen.getByText("❤️")).toBeInTheDocument();
  });
});

describe("SearchInput", () => {
  it("should render with default placeholder", () => {
    const mockOnChange = vi.fn();
    render(<SearchInput value="" onChange={mockOnChange} />);

    const input = screen.getByRole("searchbox");
    expect(input).toHaveAttribute("placeholder", "Search...");
  });

  it("should render with custom placeholder", () => {
    const mockOnChange = vi.fn();
    render(
      <SearchInput
        value=""
        onChange={mockOnChange}
        placeholder="Find episodes"
      />,
    );

    const input = screen.getByRole("searchbox");
    expect(input).toHaveAttribute("placeholder", "Find episodes");
  });

  it("should have correct aria-label", () => {
    const mockOnChange = vi.fn();
    render(<SearchInput value="" onChange={mockOnChange} />);

    const input = screen.getByLabelText("Search episodes by name");
    expect(input).toBeInTheDocument();
  });

  it("should display current value", () => {
    const mockOnChange = vi.fn();
    render(<SearchInput value="test query" onChange={mockOnChange} />);

    const input = screen.getByRole("searchbox");
    expect(input).toHaveValue("test query");
  });

  it("should call onChange when user types", async () => {
    const user = userEvent.setup();
    const mockOnChange = vi.fn();
    render(<SearchInput value="" onChange={mockOnChange} />);

    const input = screen.getByRole("searchbox");
    await user.type(input, "t");

    expect(mockOnChange).toHaveBeenCalled();
    expect(mockOnChange).toHaveBeenCalledWith("t");
  });
});

describe("ViewToggle", () => {
  it("should show 'Grid View' when in list mode", () => {
    const mockOnToggle = vi.fn();
    render(<ViewToggle viewMode="list" onToggle={mockOnToggle} />);

    const button = screen.getByRole("button", { name: "Switch to grid view" });
    expect(button).toHaveTextContent("Grid View");
  });

  it("should show 'List View' when in grid mode", () => {
    const mockOnToggle = vi.fn();
    render(<ViewToggle viewMode="grid" onToggle={mockOnToggle} />);

    const button = screen.getByRole("button", { name: "Switch to list view" });
    expect(button).toHaveTextContent("List View");
  });

  it("should call onToggle when clicked", async () => {
    const user = userEvent.setup();
    const mockOnToggle = vi.fn();
    render(<ViewToggle viewMode="list" onToggle={mockOnToggle} />);

    const button = screen.getByRole("button");
    await user.click(button);

    expect(mockOnToggle).toHaveBeenCalledTimes(1);
  });
});

describe("FavoritesFilter", () => {
  it("should render with count", () => {
    const mockOnToggle = vi.fn();
    render(
      <FavoritesFilter isActive={false} count={5} onToggle={mockOnToggle} />,
    );

    const button = screen.getByRole("button");
    expect(button).toHaveTextContent("❤️ Favorites (5)");
  });

  it("should not show count when zero", () => {
    const mockOnToggle = vi.fn();
    render(
      <FavoritesFilter isActive={false} count={0} onToggle={mockOnToggle} />,
    );

    const button = screen.getByRole("button");
    expect(button).toHaveTextContent("❤️ Favorites");
    expect(button).not.toHaveTextContent("(0)");
  });

  it("should have correct aria-pressed attribute", () => {
    const mockOnToggle = vi.fn();
    const { rerender } = render(
      <FavoritesFilter isActive={false} count={3} onToggle={mockOnToggle} />,
    );

    let button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "false");

    rerender(
      <FavoritesFilter isActive={true} count={3} onToggle={mockOnToggle} />,
    );
    button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("should have correct aria-label", () => {
    const mockOnToggle = vi.fn();
    render(
      <FavoritesFilter isActive={false} count={3} onToggle={mockOnToggle} />,
    );

    const button = screen.getByLabelText("Show only favorite episodes");
    expect(button).toBeInTheDocument();
  });

  it("should call onToggle when clicked", async () => {
    const user = userEvent.setup();
    const mockOnToggle = vi.fn();
    render(
      <FavoritesFilter isActive={false} count={3} onToggle={mockOnToggle} />,
    );

    const button = screen.getByRole("button");
    await user.click(button);

    expect(mockOnToggle).toHaveBeenCalledTimes(1);
  });
});

describe("EpisodeGridCard", () => {
  const mockEpisode: Episode = {
    id: 123,
    name: "Test Episode",
    season: 2,
    number: 5,
    airdate: "2024-12-20",
    runtime: 22,
    image: { medium: "/test.jpg", original: "/test.jpg" },
    summary: "<p>Test summary</p>",
  };

  it("should render episode information", () => {
    render(<EpisodeGridCard episode={mockEpisode} />);

    expect(screen.getByText(/S2E5: Test Episode/i)).toBeInTheDocument();
    expect(screen.getByText(/2024-12-20 • 22 min/i)).toBeInTheDocument();
  });

  it("should render episode image", () => {
    render(<EpisodeGridCard episode={mockEpisode} />);

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute(
      "alt",
      "Cover image for Season 2 Episode 5: Test Episode",
    );
  });

  it("should render placeholder when no image", () => {
    const episodeWithoutImage = { ...mockEpisode, image: null };
    render(<EpisodeGridCard episode={episodeWithoutImage} />);

    expect(screen.getByText("No Image")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("should link to episode detail page", () => {
    render(<EpisodeGridCard episode={mockEpisode} />);

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/episode/123");
  });

  it("should render favorite button when onToggleFavorite provided", () => {
    const mockToggle = vi.fn();
    render(
      <EpisodeGridCard
        episode={mockEpisode}
        isFavorite={false}
        onToggleFavorite={mockToggle}
      />,
    );

    const button = screen.getByRole("button", { name: "Add to favorites" });
    expect(button).toBeInTheDocument();
  });

  it("should not render favorite button when onToggleFavorite not provided", () => {
    render(<EpisodeGridCard episode={mockEpisode} />);

    const button = screen.queryByRole("button");
    expect(button).not.toBeInTheDocument();
  });

  it("should call onToggleFavorite when favorite button clicked", async () => {
    const user = userEvent.setup();
    const mockToggle = vi.fn();
    render(
      <EpisodeGridCard
        episode={mockEpisode}
        isFavorite={false}
        onToggleFavorite={mockToggle}
      />,
    );

    const button = screen.getByRole("button");
    await user.click(button);

    expect(mockToggle).toHaveBeenCalledWith(123);
  });

  it("should show favorite button with correct state", () => {
    const mockToggle = vi.fn();
    const { rerender } = render(
      <EpisodeGridCard
        episode={mockEpisode}
        isFavorite={false}
        onToggleFavorite={mockToggle}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Add to favorites" }),
    ).toBeInTheDocument();

    rerender(
      <EpisodeGridCard
        episode={mockEpisode}
        isFavorite={true}
        onToggleFavorite={mockToggle}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Remove from favorites" }),
    ).toBeInTheDocument();
  });
});
