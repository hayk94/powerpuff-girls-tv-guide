"use client";

import Image from "next/image";

interface ShowImageProps {
  src: string;
  alt: string;
  priority?: boolean;
}

export function ShowImage({ src, alt, priority = false }: ShowImageProps) {
  return (
    <div
      className="show-image-responsive"
      style={{
        position: "relative",
        height: "450px",
        borderRadius: "8px",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        style={{ objectFit: "cover" }}
        priority={priority}
      />
    </div>
  );
}
