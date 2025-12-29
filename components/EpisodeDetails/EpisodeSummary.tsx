"use client";

interface EpisodeSummaryProps {
  summary: string;
}

export function EpisodeSummary({ summary }: EpisodeSummaryProps) {
  return (
    <section
      aria-labelledby="episode-summary-heading"
      className="flex flex-col gap-4"
    >
      <h2 id="episode-summary-heading" className="text-2xl font-bold m-0">
        Summary
      </h2>
      <p className="m-0 leading-relaxed text-base">{summary}</p>
    </section>
  );
}
