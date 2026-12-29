import Image from "next/image";

/** Every dish photo is 640 by 480 and credited on the sources page. */
export function DishPhoto({ id, alt, className = "", eager = false }: { id: string; alt: string; className?: string; eager?: boolean }) {
  return <Image src={`/photos/dishes/${id}.webp`} alt={alt} width={640} height={480} loading={eager ? "eager" : "lazy"} className={`photo ${className}`} />;
}
