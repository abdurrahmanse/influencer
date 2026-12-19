import Image from "next/image";
import { artDataUri, type ArtVariant } from "@/shared/lib/art";
import { cn } from "@/shared/lib/cn";

type ArtImageProps = {
  src?: string;
  seed: string;
  variant?: ArtVariant;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
};

/** Renders real editorial photography when `src` is provided, falling back to deterministic SVG art. */
export function ArtImage({
  src,
  seed,
  variant = "abstract",
  alt,
  className,
  width = 800,
  height = 1000,
  priority,
  sizes = "(min-width: 1024px) 40vw, 100vw",
}: ArtImageProps) {
  return (
    <Image
      src={src ?? artDataUri({ seed, variant, width, height })}
      alt={alt}
      fill
      unoptimized={!src}
      priority={priority}
      sizes={sizes}
      className={cn("object-cover", className)}
    />
  );
}
