import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { cn } from "../utils/cn";

export interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  durationMs?: number;
  label?: string;
  className?: string;
}

/**
 * Viewport-triggered eased numeric counter for website metrics & proof strips.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  durationMs = 1100,
  label,
  className,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, value, durationMs]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString();

  return (
    <div ref={ref} className={cn("nk-counter", className)}>
      <div className="nk-counter-val">
        {prefix}
        {formatted}
        {suffix}
      </div>
      {label && <div className="nk-counter-label">{label}</div>}
    </div>
  );
};
