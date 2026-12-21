import React from "react";
import { m, type Variants } from "framer-motion";
import { cn } from "../utils/cn";

export interface BlurTextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  staggerSec?: number;
  className?: string;
}

const WORD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 260, damping: 28 },
  },
};

/**
 * Smooth word-by-word blur + translateY reveal for landing page hero headlines.
 */
export const BlurTextReveal: React.FC<BlurTextRevealProps> = ({
  text,
  as = "h1",
  delay = 0,
  staggerSec = 0.045,
  className,
}) => {
  const words = text.split(" ");
  const Tag = m[as];

  return (
    <Tag
      className={cn("nk-blur-reveal", className)}
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: staggerSec, delayChildren: delay }}
      style={{ display: "flex", flexWrap: "wrap", columnGap: "0.28em", rowGap: "0.08em" }}
    >
      {words.map((word, idx) => (
        <m.span
          key={`${word}-${idx}`}
          variants={WORD_VARIANTS}
          style={{ display: "inline-block", willChange: "transform, opacity, filter" }}
        >
          {word}
        </m.span>
      ))}
    </Tag>
  );
};
