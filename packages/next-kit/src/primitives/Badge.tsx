import React from "react";
import { cn } from "../utils/cn";

export type BadgeTone = "neutral" | "accent" | "success" | "warning" | "error" | "info";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  dot?: boolean;
  pulse?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  tone = "neutral",
  dot = false,
  pulse = false,
  className,
  children,
  ...rest
}) => {
  return (
    <span className={cn("nk-badge", `nk-badge--${tone}`, className)} {...rest}>
      {dot && (
        <span
          className={cn("nk-dot", `nk-dot--${tone}`, pulse && "nk-dot--pulse")}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
};
