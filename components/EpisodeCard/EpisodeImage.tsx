import Image from "next/image";

interface EpisodeImageProps {
  src: string;
  alt: string;
}

export function EpisodeImage({ src, alt }: EpisodeImageProps) {
  return (
    <div className="relative w-full h-[200px] md:w-[160px] md:h-[90px] rounded overflow-hidden shrink-0">
      <Image src={src} alt={alt} fill className="object-cover" />
    </div>
  );
}
