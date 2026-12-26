import Image from "next/image";

import photos from "@/content/photos.json";

export type PhotoId = keyof typeof photos;

/** Photographs are credited on the sources page, as their licences ask. */
export function Photo({ id, className = "", eager = false, decorative = false }: { id: PhotoId; className?: string; eager?: boolean; decorative?: boolean }) {
  const p = photos[id];
  return (
    <Image
      src={`/photos/${id}.webp`}
      alt={decorative ? "" : p.alt}
      width={p.width}
      height={p.height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={`photo ${className}`}
    />
  );
}
