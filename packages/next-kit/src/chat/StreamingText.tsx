import React, { useEffect, useState } from "react";
import { cn } from "../utils/cn";

export interface StreamingTextProps {
  text: string;
  streaming?: boolean;
  /** Characters revealed per tick */
  chunkSize?: number;
  /** Interval in milliseconds */
  intervalMs?: number;
  onComplete?: () => void;
  className?: string;
}

export const StreamingText: React.FC<StreamingTextProps> = ({
  text,
  streaming = false,
  chunkSize = 3,
  intervalMs = 18,
  onComplete,
  className,
}) => {
  const [visibleCount, setVisibleCount] = useState(streaming ? 0 : text.length);

  useEffect(() => {
    if (!streaming) {
      setVisibleCount(text.length);
      return;
    }
    setVisibleCount(0);
    const id = window.setInterval(() => {
      setVisibleCount((prev) => {
        const next = Math.min(text.length, prev + chunkSize);
        if (next >= text.length) {
          window.clearInterval(id);
          onComplete?.();
        }
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [text, streaming, chunkSize, intervalMs, onComplete]);

  const isDone = visibleCount >= text.length;

  return (
    <span className={cn("nk-streaming-text", className)}>
      {text.slice(0, visibleCount)}
      {streaming && !isDone && <span className="nk-stream-cursor" aria-hidden="true" />}
    </span>
  );
};
