import Image from "next/image";
import { artDataUri, type ArtVariant } from "@/shared/lib/art";
import { cn } from "@/shared/lib/cn";

type ArtImageProps = {
  seed: string;
  variant?: ArtVariant;
  alt: string;
  /** Tailwind aspect utility, e.g. "aspect-[4/5]". Ignored when `fill` parent sizes it. */
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
};

/** Generative cover art rendered as a real <img> (works with lightboxes, OG, etc.). */
export function ArtImage({
  seed,
  variant = "abstract",
  alt,
  className,
  width = 800,
  height = 1000,
  priority,
}: ArtImageProps) {
  return (
    <Image
      src={artDataUri({ seed, variant, width, height })}
      alt={alt}
      fill
      unoptimized
      priority={priority}
      sizes="(min-width: 1024px) 33vw, 100vw"
      className={cn("object-cover", className)}
    />
  );
}
