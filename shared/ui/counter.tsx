"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

type CounterProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
};

/** Counts up from 0 the first time it scrolls into view. */
export function Counter({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  duration = 2.4,
  className,
}: CounterProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  return (
    <span ref={ref} className={className}>
      {prefix}
      {inView ? (
        <CountUp end={value} decimals={decimals} duration={duration} separator="," />
      ) : (
        (0).toFixed(decimals)
      )}
      {suffix}
    </span>
  );
}
