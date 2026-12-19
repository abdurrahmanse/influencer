import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import Link from "next/link";
import type { Destination } from "@/data/travel";
import { cn } from "@/shared/lib/cn";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";

type DestinationCardProps = {
  destination: Destination;
  index?: number;
  total?: number;
  active?: boolean;
  className?: string;
};

export function DestinationCard({ destination, index, total, active, className }: DestinationCardProps) {
  return (
    <Link
      href={`/travel/${destination.slug}`}
      data-cursor="view"
      className={cn(
        "group glass relative block overflow-hidden rounded-[2rem] transition-all duration-500",
        active && "border-gradient shadow-[0_24px_60px_-20px_var(--primary)]",
        className,
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <ArtImage
          src={destination.image}
          seed={destination.art.seed}
          variant={destination.art.variant}
          alt={`${destination.name}, ${destination.country}`}
          className="transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/15" />

        <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
          <Badge variant="glass" className="text-white">
            <MapPin /> {destination.country}
          </Badge>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight className="size-4" />
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <p className="mb-1 text-[10px] font-semibold tracking-[0.24em] text-brand-2 uppercase">
            {index !== undefined && total !== undefined
              ? `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")} · `
              : ""}
            {destination.coordinates}
          </p>
          <h3 className="font-display text-3xl leading-tight font-bold">{destination.name}</h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-white/80">{destination.tagline}</p>

          <div className="mt-3 flex flex-wrap gap-1.5 opacity-0 transition-all duration-500 group-hover:opacity-100">
            {destination.highlights.slice(0, 2).map((h) => (
              <span
                key={h}
                className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-md"
              >
                {h}
              </span>
            ))}
          </div>

          <p className="mt-3 flex items-center justify-between gap-2 border-t border-white/15 pt-3 text-[11px] font-semibold tracking-widest text-white/75 uppercase">
            <span className="flex items-center gap-1.5">
              <Calendar className="size-3.5 text-brand-2" /> {destination.days} days
            </span>
            <span>{destination.bestSeason}</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
