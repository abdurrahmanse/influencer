import { Hero } from "@/modules/hero/components/hero";
import { BlogPreview } from "@/modules/home/components/blog-preview";
import { BrandsMarquee } from "@/modules/home/components/brands-marquee";
import { CtaBanner } from "@/modules/home/components/cta-banner";
import { FeaturedFilms } from "@/modules/home/components/featured-films";
import { KeywordMarquee } from "@/modules/home/components/keyword-marquee";
import { LookbookPreview } from "@/modules/home/components/lookbook-preview";
import { SocialBento } from "@/modules/home/components/social-bento";
import { StatsSection } from "@/modules/home/components/stats-section";
import { Testimonials } from "@/modules/home/components/testimonials";
import { TravelShowcase } from "@/modules/home/components/travel-showcase";

export default function HomePage() {
  return (
    <>
      <Hero />
      <KeywordMarquee />
      <StatsSection />
      <FeaturedFilms />
      <LookbookPreview />
      <TravelShowcase />
      <BlogPreview />
      <SocialBento />
      <BrandsMarquee />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
