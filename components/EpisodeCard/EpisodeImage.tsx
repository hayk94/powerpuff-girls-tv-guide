"use client";

import { Box } from "@atlaskit/primitives";
import Image from "next/image";

interface EpisodeImageProps {
  src: string;
  alt: string;
}

export function EpisodeImage({ src, alt }: EpisodeImageProps) {
  return (
    <Box
      style={{
        position: "relative",
        width: "160px",
        height: "90px",
        borderRadius: "4px",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      <Image src={src} alt={alt} fill style={{ objectFit: "cover" }} />
    </Box>
  );
}
