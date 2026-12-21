import React from "react";
import { m } from "framer-motion";
import { cn } from "../utils/cn";

export interface ImageRevealCurtainProps {
  src: string;
  alt: string;
  aspectRatio?: string;
  caption?: string;
  className?: string;
}

/**
 * Editorial viewport-triggered curtain reveal using GPU clip-path + gentle zoom settle.
 */
export const ImageRevealCurtain: React.FC<ImageRevealCurtainProps> = ({
  src,
  alt,
  aspectRatio = "16 / 9",
  caption,
  className,
}) => {
  return (
    <figure className={cn("nk-reveal-figure", className)} style={{ margin: 0 }}>
      <m.div
        className="nk-reveal-frame"
        style={{ aspectRatio }}
        initial={{ clipPath: "inset(14% 0% 14% 0% round 16px)", opacity: 0.4 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)", opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <m.img
          src={src}
          alt={alt}
          className="nk-reveal-img"
          initial={{ scale: 1.12 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          loading="lazy"
        />
      </m.div>
      {caption && <figcaption className="nk-reveal-caption">{caption}</figcaption>}
    </figure>
  );
};
