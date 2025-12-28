"use client";

import Heading from "@atlaskit/heading";

export function EpisodeListSkeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <Heading size="large">Episodes</Heading>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              padding: "1.5rem",
              backgroundColor: "var(--ds-background-neutral)",
              borderRadius: "8px",
              height: "120px",
              animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
            }}
          />
        ))}
      </div>
    </div>
  );
}
