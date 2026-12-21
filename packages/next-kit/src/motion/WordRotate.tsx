import React, { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { cn } from "../utils/cn";

export interface WordRotateProps {
  words: string[];
  intervalMs?: number;
  className?: string;
}

/**
 * Seamlessly rotates hero words using AnimatePresence mode="wait" with GPU transforms.
 */
export const WordRotate: React.FC<WordRotateProps> = ({
  words,
  intervalMs = 2600,
  className,
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [words.length, intervalMs]);

  const current = words[index] ?? "";

  return (
    <span
      className={cn("nk-word-rotate", className)}
      style={{ display: "inline-flex", overflow: "hidden", verticalAlign: "bottom" }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={current}
          initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "inline-block" }}
        >
          {current}
        </m.span>
      </AnimatePresence>
    </span>
  );
};
