"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";
import { useMediaQuery } from "usehooks-ts";
import { useUiStore, type CursorVariant } from "@/shared/store/ui-store";

const labels: Partial<Record<CursorVariant, string>> = {
  view: "View",
  play: "Play",
  drag: "Drag",
};

/** Custom blend-mode cursor (fine pointers only, hides on viewport leave, honors reduced motion). */
export function CustomCursor() {
  const fine = useMediaQuery("(pointer: fine)", { initializeWithValue: false });
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)", { initializeWithValue: false });
  const enabled = fine && !reduceMotion;
  const cursor = useUiStore((s) => s.cursor);
  const setCursor = useUiStore((s) => s.setCursor);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const opacity = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      opacity.set(1);
    };
    const leave = () => {
      opacity.set(0);
    };
    const over = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>("[data-cursor], a, button");
      const variant = (el?.dataset.cursor as CursorVariant | undefined) ?? (el ? "hover" : "default");
      setCursor(variant);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("mouseleave", leave);
    };
  }, [enabled, x, y, opacity, setCursor]);

  if (!enabled) return null;

  const big = cursor === "view" || cursor === "play" || cursor === "drag";
  const size = big ? 92 : cursor === "hover" ? 44 : 14;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[200] hidden items-center justify-center rounded-full mix-blend-difference md:flex"
      style={{ x: sx, y: sy, opacity, translateX: "-50%", translateY: "-50%" }}
      animate={{ width: size, height: size }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
    >
      <span className="absolute inset-0 rounded-full bg-white" />
      <AnimatePresence>
        {labels[cursor] && (
          <motion.span
            key={cursor}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="relative text-[11px] font-semibold tracking-widest text-black uppercase"
          >
            {labels[cursor]}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
