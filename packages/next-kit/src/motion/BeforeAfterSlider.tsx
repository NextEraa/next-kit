import React, { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { cn } from "../utils/cn";

export interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  initialPosition?: number;
  aspectRatio?: string;
  className?: string;
}

/**
 * Interactive drag/scrub image comparison slider (ideal for Light vs Dark
 * theme previews or Before/After AI edits). Keyboard accessible with Arrow keys.
 */
export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeSrc,
  afterSrc,
  beforeLabel = "Light Theme",
  afterLabel = "Dark Theme",
  initialPosition = 50,
  aspectRatio = "16 / 9",
  className,
}) => {
  const [pos, setPos] = useState(initialPosition);
  const [dragging, setDragging] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(4, Math.min(96, pct)));
  };

  return (
    <div
      ref={wrapRef}
      className={cn("nk-compare", className)}
      style={{ aspectRatio }}
      onPointerDown={(e) => {
        setDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging) updateFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      {/* After (full underneath) */}
      <img src={afterSrc} alt={afterLabel} className="nk-compare-img" draggable={false} />

      {/* Before (clipped to slider position) */}
      <div
        className="nk-compare-clip"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img src={beforeSrc} alt={beforeLabel} className="nk-compare-img" draggable={false} />
      </div>

      <span className="nk-compare-tag nk-compare-tag--left">{beforeLabel}</span>
      <span className="nk-compare-tag nk-compare-tag--right">{afterLabel}</span>

      <div
        role="slider"
        tabIndex={0}
        aria-label="Comparison slider"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(pos)}
        className="nk-compare-handle"
        style={{ left: `${pos}%` }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 4));
          if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 4));
        }}
      >
        <span className="nk-compare-knob" aria-hidden="true">
          <MoveHorizontal size={14} />
        </span>
      </div>
    </div>
  );
};
