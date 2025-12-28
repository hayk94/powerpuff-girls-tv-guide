"use client";

export function EpisodeListSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-3xl font-bold m-0">Episodes</h2>

      <div className="flex flex-col gap-2">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="p-6 rounded-lg h-[120px] animate-pulse bg-gray-100"
          />
        ))}
      </div>
    </div>
  );
}
