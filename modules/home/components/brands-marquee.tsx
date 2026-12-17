import { MarqueeStrip } from "@/shared/ui/marquee-strip";
import { brands } from "../data";

export function BrandsMarquee() {
  return (
    <section aria-label="Brands I've worked with" className="py-16">
      <p className="mb-8 text-center text-xs font-bold tracking-[0.3em] text-subtle uppercase">
        Collaborated with
      </p>
      <MarqueeStrip speed={35} reverse>
        {brands.map((brand) => (
          <span
            key={brand}
            className="mx-10 font-display text-3xl font-medium tracking-tight text-muted-foreground/70 transition-colors hover:text-foreground sm:text-4xl"
          >
            {brand}
          </span>
        ))}
      </MarqueeStrip>
    </section>
  );
}
