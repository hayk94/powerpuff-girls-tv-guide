"use client";

import Image from "next/image";

interface EpisodeCoverImageProps {
  src: string;
  alt: string;
}

export function EpisodeCoverImage({ src, alt }: EpisodeCoverImageProps) {
  return (
    <div className="relative w-full max-w-[800px] aspect-video min-h-[250px] rounded-lg overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        priority
      />
    </div>
  );
}
