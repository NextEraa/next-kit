import React, { useState } from "react";
import { ChevronDown, ChevronRight, Sparkles } from "lucide-react";
import { cn } from "../utils/cn";

export interface ThinkingIndicatorProps {
  mode?: "thinking" | "generating" | "done";
  label?: string;
  durationSec?: number;
  trace?: string;
  defaultOpen?: boolean;
  className?: string;
}

export const ThinkingIndicator: React.FC<ThinkingIndicatorProps> = ({
  mode = "thinking",
  label,
  durationSec,
  trace,
  defaultOpen = false,
  className,
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const title =
    label ??
    (mode === "thinking"
      ? "Thinking through workspace context..."
      : mode === "generating"
        ? "Generating response..."
        : `Thought for ${durationSec ?? 1.4}s`);

  return (
    <div className={cn("nk-thinking", className)} role="status" aria-live="polite">
      <button
        type="button"
        className="nk-thinking-trigger"
        onClick={() => trace && setOpen((v) => !v)}
        aria-expanded={trace ? open : undefined}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
          <Sparkles size={14} className={mode !== "done" ? "nk-spin" : undefined} />
          <span className={mode !== "done" ? "nk-thinking-shimmer" : undefined}>{title}</span>
        </span>
        {trace && (open ? <ChevronDown size={14} /> : <ChevronRight size={14} />)}
      </button>
      {trace && open && <div className="nk-thinking-trace">{trace}</div>}
    </div>
  );
};
