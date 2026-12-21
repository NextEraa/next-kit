import React from "react";
import { Eye, EyeOff, Monitor } from "lucide-react";
import { cn } from "../utils/cn";

export interface ScreenContextPillProps {
  windowTitle: string;
  sharing?: boolean;
  fps?: number;
  onToggleSharing?: () => void;
  className?: string;
}

/**
 * Compact live screen-vision pill showing which desktop window is streamed
 * to the assistant, with a single-click privacy pause toggle.
 */
export const ScreenContextPill: React.FC<ScreenContextPillProps> = ({
  windowTitle,
  sharing = true,
  fps = 2,
  onToggleSharing,
  className,
}) => {
  return (
    <div className={cn("nk-root nk-ctx-pill", className)} role="status">
      <span
        className={cn("nk-dot", sharing ? "nk-dot--success nk-dot--pulse" : "nk-dot--warning")}
        aria-hidden="true"
      />
      <Monitor size={13} color="var(--nk-text-muted)" />
      <span style={{ fontSize: "0.76rem", fontWeight: 500, color: "var(--nk-text-primary)" }}>
        {sharing ? `Viewing: ${windowTitle}` : "Screen vision paused"}
      </span>
      {sharing && (
        <span style={{ fontSize: "0.7rem", fontFamily: "var(--nk-font-mono)", color: "var(--nk-text-muted)" }}>
          {fps} fps
        </span>
      )}
      {onToggleSharing && (
        <button
          type="button"
          className="nk-icon-btn"
          onClick={onToggleSharing}
          aria-label={sharing ? "Pause screen sharing" : "Resume screen sharing"}
          title={sharing ? "Pause vision" : "Resume vision"}
        >
          {sharing ? <EyeOff size={13} /> : <Eye size={13} />}
        </button>
      )}
    </div>
  );
};
