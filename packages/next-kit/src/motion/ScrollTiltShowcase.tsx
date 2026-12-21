import React, { useRef } from "react";
import { m, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "../utils/cn";

export interface ScrollTiltShowcaseProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

/**
 * Scroll-driven 3D perspective showcase: tilts smoothly from 16deg to flat 0deg
 * as the image scrolls into the viewport (Apple / Linear hero showcase style).
 */
export const ScrollTiltShowcase: React.FC<ScrollTiltShowcaseProps> = ({
  src,
  alt,
  caption,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const rotateX = useTransform(smooth, [0, 1], [16, 0]);
  const scale = useTransform(smooth, [0, 1], [0.92, 1]);
  const opacity = useTransform(smooth, [0, 0.35, 1], [0.55, 0.9, 1]);

  return (
    <div ref={containerRef} className={cn("nk-tilt-wrap", className)}>
      <m.figure
        className="nk-tilt-frame"
        style={{ rotateX, scale, opacity, transformPerspective: 1100 }}
      >
        <img src={src} alt={alt} className="nk-tilt-img" loading="lazy" />
        {caption && <figcaption className="nk-tilt-caption">{caption}</figcaption>}
      </m.figure>
    </div>
  );
};
