"use client";

import { Quote } from "lucide-react";
import { Autoplay, Keyboard, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Card } from "@/shared/ui/card";
import { Container, Section } from "@/shared/ui/container";
import { SectionHeading } from "@/shared/ui/section-heading";
import { testimonials } from "../data";

export function Testimonials() {
  return (
    <Section>
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Kind words"
          title="Trusted by brands that care about craft"
        />
        <div data-cursor="drag">
          <Swiper
            modules={[Autoplay, Pagination, Keyboard]}
            slidesPerView={1}
            spaceBetween={24}
            loop
            keyboard
            autoplay={{ delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true }}
            breakpoints={{ 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}
            className="!pb-14"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id} className="!h-auto">
                <Card className="h-full justify-between gap-8 p-8">
                  <Quote className="size-10 text-primary" />
                  <p className="font-display text-xl leading-relaxed text-balance">{t.quote}</p>
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-primary to-brand-3 font-display text-lg text-primary-foreground">
                      {t.name.charAt(0)}
                    </span>
                    <div>
                      <p className="font-semibold">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </Section>
  );
}
