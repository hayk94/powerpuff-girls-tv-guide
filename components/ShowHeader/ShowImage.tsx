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
      className="relative h-[450px] w-full md:w-[300px] rounded-lg overflow-hidden shrink-0"
      role="img"
      aria-label={alt}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        priority={priority}
      />
    </div>
  );
}
