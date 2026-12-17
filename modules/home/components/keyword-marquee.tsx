import { Sparkles } from "lucide-react";
import { MarqueeStrip } from "@/shared/ui/marquee-strip";
import { marqueeWords } from "../data";

export function KeywordMarquee() {
  return (
    <div className="relative -rotate-1 border-y bg-card/60 py-6 backdrop-blur-xl">
      <MarqueeStrip speed={55}>
        {marqueeWords.map((word) => (
          <span key={word} className="mx-8 flex items-center gap-8 font-display text-4xl font-medium tracking-tight italic sm:text-6xl">
            <span className="text-gradient">{word}</span>
            <Sparkles className="size-7 text-primary" />
          </span>
        ))}
      </MarqueeStrip>
    </div>
  );
}
