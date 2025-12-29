"use client";

export function EpisodeListSkeleton() {
  return (
    <section
      aria-labelledby="episodes-heading"
      aria-busy="true"
      className="flex flex-col gap-6"
    >
      <h2 id="episodes-heading" className="text-3xl font-bold m-0">
        Episodes
      </h2>

      <div
        className="flex flex-col gap-2"
        role="list"
        aria-label="Loading episodes"
      >
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="p-6 rounded-lg h-[120px] animate-pulse bg-gray-100"
            role="listitem"
            aria-label="Loading episode"
          />
        ))}
      </div>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        Loading episodes...
      </span>
    </section>
  );
}
