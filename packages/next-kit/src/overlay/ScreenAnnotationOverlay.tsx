import React from "react";
import { cn } from "../utils/cn";

export interface ScreenAnnotationItem {
  id: string;
  /** Bounds in percentages (0..100) relative to the stage container */
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  step?: number;
  kind?: "highlight" | "callout" | "underline";
}

export interface ScreenAnnotationOverlayProps {
  annotations: ScreenAnnotationItem[];
  onDismiss?: (id: string) => void;
  className?: string;
}

/**
 * Dynamic on-screen visual guidance layer that highlights fields, buttons, or
 * regions directly over desktop applications without obstructing the UI.
 */
export const ScreenAnnotationOverlay: React.FC<ScreenAnnotationOverlayProps> = ({
  annotations,
  onDismiss,
  className,
}) => {
  return (
    <div className={cn("nk-ann-layer", className)} aria-label="On-screen annotations">
      {annotations.map((ann) => (
        <div
          key={ann.id}
          className={cn("nk-ann-box", `nk-ann-box--${ann.kind ?? "highlight"}`)}
          style={{
            left: `${ann.x}%`,
            top: `${ann.y}%`,
            width: `${ann.width}%`,
            height: `${ann.height}%`,
          }}
        >
          <button
            type="button"
            className="nk-ann-pill"
            onClick={() => onDismiss?.(ann.id)}
            title={onDismiss ? "Click to dismiss annotation" : undefined}
          >
            {typeof ann.step === "number" && <span className="nk-ann-step">{ann.step}</span>}
            <span>{ann.label}</span>
          </button>
        </div>
      ))}
    </div>
  );
};
