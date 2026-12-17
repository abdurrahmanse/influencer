import confetti from "canvas-confetti";

export function fireConfetti(intensity: "subtle" | "celebrate" = "celebrate") {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  confetti(
    intensity === "subtle"
      ? { particleCount: 36, spread: 55, origin: { y: 0.8 } }
      : { particleCount: 55, spread: 70, origin: { y: 0.72 } },
  );
}
