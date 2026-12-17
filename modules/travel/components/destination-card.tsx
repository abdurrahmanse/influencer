import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import Link from "next/link";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import type { Destination } from "../data";

export function DestinationCard({ destination, className }: { destination: Destination; className?: string }) {
  return (
    <Link
      href={`/travel/${destination.slug}`}
      data-cursor="view"
      className={`group glass relative block overflow-hidden rounded-[2rem] ${className ?? ""}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <ArtImage
          seed={destination.art.seed}
          variant={destination.art.variant}
          alt={`${destination.name}, ${destination.country}`}
          className="transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <Badge variant="glass" className="absolute top-5 left-5 text-white">
          <MapPin /> {destination.country}
        </Badge>
        <span className="absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight className="size-5" />
        </span>
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <h3 className="font-display text-3xl leading-tight font-medium">{destination.name}</h3>
          <p className="mt-2 text-sm text-white/75">{destination.tagline}</p>
          <p className="mt-4 flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-white/70">
            <Calendar className="size-3.5" /> {destination.days} days · {destination.year}
          </p>
        </div>
      </div>
    </Link>
  );
}
