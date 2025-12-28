"use client";

import { Box } from "@atlaskit/primitives";
import Image from "next/image";

interface ShowImageProps {
  src: string;
  alt: string;
  priority?: boolean;
}

export function ShowImage({ src, alt, priority = false }: ShowImageProps) {
  return (
    <Box
      style={{
        position: "relative",
        width: "300px",
        height: "450px",
        borderRadius: "8px",
        overflow: "hidden",
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        style={{ objectFit: "cover" }}
        priority={priority}
      />
    </Box>
  );
}
