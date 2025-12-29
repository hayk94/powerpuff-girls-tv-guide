import { renderHook, act } from "@testing-library/react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useFavorites } from "@/hooks/useFavorites";
import { useEpisodeFilters } from "@/hooks/useEpisodeFilters";
import { Episode } from "@/types/tv-show";

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(global, "localStorage", {
  value: localStorageMock,
});

describe("useLocalStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should initialize with default value", () => {
    const { result } = renderHook(() =>
      useLocalStorage("test-key", "default"),
    );

    expect(result.current[0]).toBe("default");
  });

  it("should load value from localStorage", () => {
    localStorage.setItem("test-key", JSON.stringify("stored-value"));

    const { result } = renderHook(() =>
      useLocalStorage("test-key", "default"),
    );

    expect(result.current[0]).toBe("stored-value");
  });

  it("should save value to localStorage", () => {
    const { result } = renderHook(() =>
      useLocalStorage("test-key", "default"),
    );

    act(() => {
      result.current[1]("new-value");
    });

    expect(result.current[0]).toBe("new-value");
    expect(localStorage.getItem("test-key")).toBe(
      JSON.stringify("new-value"),
    );
  });

  it("should handle complex objects", () => {
    const { result } = renderHook(() =>
      useLocalStorage("test-obj", { count: 0 }),
    );

    act(() => {
      result.current[1]({ count: 5 });
    });

    expect(result.current[0]).toEqual({ count: 5 });
    expect(JSON.parse(localStorage.getItem("test-obj") || "")).toEqual({
      count: 5,
    });
  });
});

describe("useFavorites", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should initialize with empty favorites", () => {
    const { result } = renderHook(() => useFavorites());

    expect(result.current.favoritesCount).toBe(0);
    expect(result.current.isFavorite(1)).toBe(false);
  });

  it("should load favorites from localStorage", () => {
    localStorage.setItem("favorites", JSON.stringify([1, 2, 3]));

    const { result } = renderHook(() => useFavorites());

    expect(result.current.favoritesCount).toBe(3);
    expect(result.current.isFavorite(1)).toBe(true);
    expect(result.current.isFavorite(2)).toBe(true);
    expect(result.current.isFavorite(3)).toBe(true);
    expect(result.current.isFavorite(4)).toBe(false);
  });

  it("should add favorite", () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(1);
    });

    expect(result.current.isFavorite(1)).toBe(true);
    expect(result.current.favoritesCount).toBe(1);
    expect(JSON.parse(localStorage.getItem("favorites") || "[]")).toContain(1);
  });

  it("should remove favorite", () => {
    localStorage.setItem("favorites", JSON.stringify([1, 2]));

    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(1);
    });

    expect(result.current.isFavorite(1)).toBe(false);
    expect(result.current.favoritesCount).toBe(1);
    expect(JSON.parse(localStorage.getItem("favorites") || "[]")).not.toContain(
      1,
    );
  });

  it("should toggle favorites multiple times", () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(5);
    });
    expect(result.current.isFavorite(5)).toBe(true);

    act(() => {
      result.current.toggleFavorite(5);
    });
    expect(result.current.isFavorite(5)).toBe(false);

    act(() => {
      result.current.toggleFavorite(5);
    });
    expect(result.current.isFavorite(5)).toBe(true);
  });
});

describe("useEpisodeFilters", () => {
  const mockEpisodes: Episode[] = [
    {
      id: 1,
      name: "Monkey See, Doggy Do",
      season: 1,
      number: 1,
      airdate: "1998-11-18",
      runtime: 22,
      image: { medium: "test.jpg", original: "test.jpg" },
      summary: "<p>Test summary</p>",
    },
    {
      id: 2,
      name: "Mommy Fearest",
      season: 1,
      number: 2,
      airdate: "1998-11-25",
      runtime: 22,
      image: { medium: "test2.jpg", original: "test2.jpg" },
      summary: "<p>Test summary 2</p>",
    },
    {
      id: 3,
      name: "Insect Inside",
      season: 1,
      number: 3,
      airdate: "1998-12-02",
      runtime: 22,
      image: null,
      summary: "<p>Test summary 3</p>",
    },
  ];

  const mockIsFavorite = (id: number) => id === 1 || id === 3;

  it("should return all episodes when no filters applied", () => {
    const { result } = renderHook(() =>
      useEpisodeFilters({
        episodes: mockEpisodes,
        searchQuery: "",
        showFavoritesOnly: false,
        isFavorite: mockIsFavorite,
      }),
    );

    expect(result.current).toHaveLength(3);
  });

  it("should filter episodes by search query", () => {
    const { result } = renderHook(() =>
      useEpisodeFilters({
        episodes: mockEpisodes,
        searchQuery: "monkey",
        showFavoritesOnly: false,
        isFavorite: mockIsFavorite,
      }),
    );

    expect(result.current).toHaveLength(1);
    expect(result.current[0].name).toBe("Monkey See, Doggy Do");
  });

  it("should filter episodes case-insensitively", () => {
    const { result } = renderHook(() =>
      useEpisodeFilters({
        episodes: mockEpisodes,
        searchQuery: "MOMMY",
        showFavoritesOnly: false,
        isFavorite: mockIsFavorite,
      }),
    );

    expect(result.current).toHaveLength(1);
    expect(result.current[0].name).toBe("Mommy Fearest");
  });

  it("should filter episodes by favorites", () => {
    const { result } = renderHook(() =>
      useEpisodeFilters({
        episodes: mockEpisodes,
        searchQuery: "",
        showFavoritesOnly: true,
        isFavorite: mockIsFavorite,
      }),
    );

    expect(result.current).toHaveLength(2);
    expect(result.current[0].id).toBe(1);
    expect(result.current[1].id).toBe(3);
  });

  it("should combine search and favorites filters", () => {
    const { result } = renderHook(() =>
      useEpisodeFilters({
        episodes: mockEpisodes,
        searchQuery: "insect",
        showFavoritesOnly: true,
        isFavorite: mockIsFavorite,
      }),
    );

    expect(result.current).toHaveLength(1);
    expect(result.current[0].name).toBe("Insect Inside");
  });

  it("should return empty array when no matches", () => {
    const { result } = renderHook(() =>
      useEpisodeFilters({
        episodes: mockEpisodes,
        searchQuery: "nonexistent",
        showFavoritesOnly: false,
        isFavorite: mockIsFavorite,
      }),
    );

    expect(result.current).toHaveLength(0);
  });
});
