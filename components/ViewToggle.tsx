export type ViewMode = "list" | "grid";

interface ViewToggleProps {
  viewMode: ViewMode;
  onToggle: () => void;
}

export function ViewToggle({ viewMode, onToggle }: ViewToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
      aria-label={`Switch to ${viewMode === "list" ? "grid" : "list"} view`}
    >
      {viewMode === "list" ? "Grid View" : "List View"}
    </button>
  );
}
