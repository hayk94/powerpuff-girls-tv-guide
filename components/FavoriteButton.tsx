interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: (e?: React.MouseEvent) => void;
  className?: string;
}

export function FavoriteButton({
  isFavorite,
  onToggle,
  className = "",
}: FavoriteButtonProps) {
  return (
    <button
      onClick={onToggle}
      className={`p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow focus:outline-none focus:ring-2 focus:ring-red-500 w-10 h-10 flex items-center justify-center cursor-pointer ${className}`}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={isFavorite}
    >
      <span className="text-xl leading-none" aria-hidden="true">
        {isFavorite ? "❤️" : "🤍"}
      </span>
    </button>
  );
}
