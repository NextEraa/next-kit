import React, { useRef } from "react";
import { m, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "../utils/cn";

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  radius?: number;
}

/**
 * Interactive pointer-tracking spotlight card built with MotionValue +
 * useMotionTemplate so hover tracking causes zero React re-renders.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  radius = 240,
  className,
  children,
  onPointerMove,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const spotlight = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, var(--nk-accent-muted), transparent 72%)`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (rect) {
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    }
    onPointerMove?.(e);
  };

  const handleLeave = () => {
    mouseX.set(-999);
    mouseY.set(-999);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn("nk-panel nk-pad--md nk-spotlight-card", className)}
      {...rest}
    >
      <m.div
        aria-hidden="true"
        className="nk-spotlight-overlay"
        style={{ background: spotlight }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
};
