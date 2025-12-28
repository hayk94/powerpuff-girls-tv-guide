"use client";

import Image from "next/image";

interface EpisodeImageProps {
  src: string;
  alt: string;
}

export function EpisodeImage({ src, alt }: EpisodeImageProps) {
  return (
    <div
      className="episode-image-responsive"
      style={{
        position: "relative",
        borderRadius: "4px",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      <Image src={src} alt={alt} fill style={{ objectFit: "cover" }} />
    </div>
  );
}
