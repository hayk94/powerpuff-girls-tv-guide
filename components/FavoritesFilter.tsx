interface FavoritesFilterProps {
  isActive: boolean;
  count: number;
  onToggle: () => void;
}

export function FavoritesFilter({
  isActive,
  count,
  onToggle,
}: FavoritesFilterProps) {
  return (
    <button
      onClick={onToggle}
      className={`px-4 py-2 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer ${
        isActive
          ? "bg-red-500 text-white hover:bg-red-600"
          : "bg-gray-200 hover:bg-gray-300"
      }`}
      aria-pressed={isActive}
      aria-label="Show only favorite episodes"
    >
      ❤️ Favorites {count > 0 && `(${count})`}
    </button>
  );
}
