import React from "react";
import { m, useScroll, useSpring } from "framer-motion";
import { cn } from "../utils/cn";

export interface ScrollProgressBarProps {
  className?: string;
}

/**
 * Smooth spring-damped top viewport scroll progress bar using GPU scaleX.
 */
export const ScrollProgressBar: React.FC<ScrollProgressBarProps> = ({ className }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  return (
    <m.div
      aria-hidden="true"
      className={cn("nk-scroll-progress", className)}
      style={{ scaleX }}
    />
  );
};

export interface InfiniteMarqueeProps {
  items: string[];
  durationSec?: number;
  className?: string;
}

/**
 * Seamless GPU-translated marquee strip for website feature or partner ribbons.
 */
export const InfiniteMarquee: React.FC<InfiniteMarqueeProps> = ({
  items,
  durationSec = 24,
  className,
}) => {
  const doubled = [...items, ...items];
  return (
    <div className={cn("nk-marquee", className)} aria-label="Feature marquee">
      <div className="nk-marquee-track" style={{ animationDuration: `${durationSec}s` }}>
        {doubled.map((item, idx) => (
          <span key={`${item}-${idx}`} className="nk-marquee-pill">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};
