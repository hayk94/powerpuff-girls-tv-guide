"use client";

interface EpisodeSummaryProps {
  summary: string;
}

export function EpisodeSummary({ summary }: EpisodeSummaryProps) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold m-0">Summary</h2>
      <p className="m-0 leading-relaxed text-base">{summary}</p>
    </div>
  );
}
