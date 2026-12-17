"use client";

import { Quote } from "lucide-react";
import { Autoplay, Keyboard, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { homeSections, testimonials } from "@/data/home";
import { Avatar, AvatarFallback } from "@/shared/ui/avatar";
import { Badge } from "@/shared/ui/badge";
import { Container, Section } from "@/shared/ui/container";
import { SectionHeading } from "@/shared/ui/section-heading";
import { SpotlightCard } from "@/shared/ui/spotlight-card";

export function Testimonials() {
  return (
    <Section>
      <Container>
        <SectionHeading
          align="center"
          eyebrow={homeSections.testimonials.eyebrow}
          title={homeSections.testimonials.title}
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
                <SpotlightCard className="flex h-full flex-col justify-between gap-8 p-8">
                  <div className="flex items-center justify-between gap-3">
                    <Quote className="size-9 text-primary" />
                    <Badge variant="teal">{t.result}</Badge>
                  </div>
                  <p className="font-display text-xl leading-relaxed text-balance">{t.quote}</p>
                  <div className="flex items-center gap-4 border-t pt-5">
                    <Avatar className="size-12">
                      <AvatarFallback>{t.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </SpotlightCard>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </Section>
  );
}
