import { Sparkles } from "lucide-react";
import { marqueeWords } from "@/data/home";
import { MarqueeStrip } from "@/shared/ui/marquee-strip";

export function KeywordMarquee() {
  return (
    <div className="relative space-y-2 overflow-hidden py-4">
      <div className="relative -rotate-1 border-y bg-card/70 py-5 backdrop-blur-xl">
        <MarqueeStrip speed={52}>
          {marqueeWords.map((word) => (
            <span
              key={word}
              className="mx-8 flex items-center gap-8 font-display text-4xl font-semibold tracking-tight italic sm:text-5xl"
            >
              <span className="text-gradient">{word}</span>
              <Sparkles className="size-6 text-primary" />
            </span>
          ))}
        </MarqueeStrip>
      </div>

      <div className="relative rotate-1 py-2 opacity-60">
        <MarqueeStrip speed={38} reverse>
          {[...marqueeWords].reverse().map((word) => (
            <span
              key={`outline-${word}`}
              className="mx-8 font-display text-3xl font-semibold tracking-tight text-transparent uppercase select-none [-webkit-text-stroke:1px_var(--foreground)] sm:text-4xl"
            >
              {word}
            </span>
          ))}
        </MarqueeStrip>
      </div>
    </div>
  );
}
