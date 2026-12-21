import React, { useRef } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";
import { cn } from "../utils/cn";

export interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  strength?: number;
}

const SPRING = { stiffness: 320, damping: 22, mass: 0.4 };

/**
 * Physics-driven magnetic CTA button using useMotionValue + useSpring
 * (zero React re-renders during pointer tracking).
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  variant = "primary",
  strength = 0.24,
  className,
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING);
  const y = useSpring(rawY, SPRING);

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) {
      rawX.set((e.clientX - (rect.left + rect.width / 2)) * strength);
      rawY.set((e.clientY - (rect.top + rect.height / 2)) * strength);
    }
    onPointerMove?.(e);
  };

  const handleLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    rawX.set(0);
    rawY.set(0);
    onPointerLeave?.(e);
  };

  return (
    <m.button
      ref={ref}
      type={rest.type ?? "button"}
      style={{ x, y }}
      whileTap={{ scale: 0.96 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn(
        "nk-btn nk-magnetic-btn",
        variant === "primary" && "nk-btn--primary",
        className
      )}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </m.button>
  );
};
