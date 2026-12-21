import React from "react";
import { cn } from "../utils/cn";

export interface PanelProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "glow" | "brackets";
  padding?: "none" | "sm" | "md" | "lg";
}

export const Panel: React.FC<PanelProps> = ({
  variant = "default",
  padding = "md",
  className,
  children,
  ...rest
}) => {
  return (
    <div
      className={cn(
        "nk-panel",
        `nk-panel--${variant}`,
        `nk-pad--${padding}`,
        className
      )}
      {...rest}
    >
      {variant === "brackets" && (
        <>
          <span className="nk-bracket nk-bracket--tl" aria-hidden="true" />
          <span className="nk-bracket nk-bracket--tr" aria-hidden="true" />
          <span className="nk-bracket nk-bracket--bl" aria-hidden="true" />
          <span className="nk-bracket nk-bracket--br" aria-hidden="true" />
        </>
      )}
      {children}
    </div>
  );
};
