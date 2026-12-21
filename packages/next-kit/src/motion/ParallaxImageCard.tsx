import React, { useRef } from "react";
import { m, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "../utils/cn";

export interface ParallaxImageCardProps {
  src: string;
  alt: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  height?: number;
  className?: string;
}

/**
 * Scroll-linked parallax media frame translating the image smoothly inside
 * its clipped container with zero React re-renders.
 */
export const ParallaxImageCard: React.FC<ParallaxImageCardProps> = ({
  src,
  alt,
  eyebrow,
  title,
  description,
  height = 340,
  className,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 32 });
  const y = useTransform(smooth, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(smooth, [0, 0.5, 1], [1.14, 1.1, 1.14]);

  return (
    <div ref={ref} className={cn("nk-parallax-card", className)} style={{ height }}>
      <m.img
        src={src}
        alt={alt}
        className="nk-parallax-img"
        style={{ y, scale }}
        loading="lazy"
      />
      {(eyebrow || title || description) && (
        <div className="nk-parallax-overlay">
          {eyebrow && <span className="nk-parallax-eyebrow">{eyebrow}</span>}
          {title && <h3 className="nk-parallax-title">{title}</h3>}
          {description && <p className="nk-parallax-desc">{description}</p>}
        </div>
      )}
    </div>
  );
};
