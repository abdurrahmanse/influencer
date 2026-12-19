import { brands, homeSections } from "@/data/home";
import { MarqueeStrip } from "@/shared/ui/marquee-strip";

export function BrandsMarquee() {
  return (
    <section aria-label={homeSections.brandsMarquee.eyebrow} className="py-16">
      <p className="mb-8 text-center text-xs font-semibold tracking-[0.3em] text-subtle uppercase">
        {homeSections.brandsMarquee.eyebrow}
      </p>
      <MarqueeStrip speed={35} reverse>
        {brands.map((brand) => (
          <span
            key={brand}
            className="mx-10 font-display text-3xl font-semibold tracking-tight text-muted-foreground/70 transition-colors hover:text-foreground sm:text-4xl"
          >
            {brand}
          </span>
        ))}
      </MarqueeStrip>
    </section>
  );
}
