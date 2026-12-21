import React from "react";
import { cn } from "../utils/cn";

export interface AudioLevelBarsProps {
  /** Normalized 0..1 audio frequency bands */
  bands: number[];
  /** Number of vertical columns */
  columns?: number;
  /** Number of stacked glowing boxes per column */
  rows?: number;
  className?: string;
}

export const AudioLevelBars: React.FC<AudioLevelBarsProps> = ({
  bands,
  columns = 14,
  rows = 8,
  className,
}) => {
  const cols = Array.from({ length: columns }, (_, c) => {
    if (bands.length === 0) return 0;
    const idx = Math.floor((c / columns) * bands.length);
    return Math.max(0, Math.min(1, bands[idx] ?? 0));
  });

  return (
    <div
      className={cn("nk-eq-grid", className)}
      role="meter"
      aria-label="Audio level meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round((cols.reduce((a, b) => a + b, 0) / cols.length) * 100)}
    >
      {cols.map((val, colIdx) => {
        const activeRows = Math.round(val * rows);
        return (
          <div key={colIdx} className="nk-eq-col">
            {Array.from({ length: rows }, (_, rowIdx) => {
              const isLit = rowIdx < activeRows;
              const tier =
                rowIdx >= rows - 2
                  ? "nk-eq-cell--on-high"
                  : rowIdx >= Math.floor(rows * 0.45)
                    ? "nk-eq-cell--on-mid"
                    : "nk-eq-cell--on-low";
              return (
                <span
                  key={rowIdx}
                  className={cn("nk-eq-cell", isLit && tier)}
                  aria-hidden="true"
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
