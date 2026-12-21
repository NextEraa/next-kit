import React from "react";
import { cn } from "../utils/cn";

export interface AICursorOverlayProps {
  /** Position in percentage (0..100) relative to its stage container */
  x: number;
  y: number;
  label?: string;
  clicking?: boolean;
  visible?: boolean;
  className?: string;
}

/**
 * Distinct autonomous AI software cursor that glides smoothly across a desktop
 * surface with click ripples and an inline action label.
 */
export const AICursorOverlay: React.FC<AICursorOverlayProps> = ({
  x,
  y,
  label = "NextDive",
  clicking = false,
  visible = true,
  className,
}) => {
  if (!visible) return null;

  return (
    <div
      className={cn("nk-ai-cursor", className)}
      style={{
        left: `${Math.max(2, Math.min(96, x))}%`,
        top: `${Math.max(2, Math.min(94, y))}%`,
      }}
      aria-live="polite"
    >
      {clicking && <span className="nk-cursor-ripple" aria-hidden="true" />}
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        className="nk-cursor-svg"
        aria-hidden="true"
      >
        <path
          d="M4.5 3.5L19.5 11.2L12.6 13.4L9.8 20.2L4.5 3.5Z"
          fill="var(--nk-accent)"
          stroke="var(--nk-accent-fg)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      {label && <span className="nk-cursor-tag">{label}</span>}
    </div>
  );
};
