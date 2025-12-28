"use client";

import { Box } from "@atlaskit/primitives";
import Image from "next/image";

interface EpisodeCoverImageProps {
  src: string;
  alt: string;
}

export function EpisodeCoverImage({ src, alt }: EpisodeCoverImageProps) {
  return (
    <Box
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "800px",
        aspectRatio: "16 / 9",
        minHeight: "250px",
        borderRadius: "8px",
        overflow: "hidden",
      }}
    >
      <Image src={src} alt={alt} fill style={{ objectFit: "cover" }} priority />
    </Box>
  );
}
