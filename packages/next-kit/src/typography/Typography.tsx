import React from "react";
import { cn } from "../utils/cn";

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export const DisplayHeading: React.FC<TypographyProps> = ({ className, children, ...rest }) => (
  <h1 className={cn("nk-type-display", className)} {...rest}>
    {children}
  </h1>
);

export const SectionHeading: React.FC<TypographyProps> = ({ className, children, ...rest }) => (
  <h2 className={cn("nk-type-h2", className)} {...rest}>
    {children}
  </h2>
);

export const LeadText: React.FC<TypographyProps> = ({ className, children, ...rest }) => (
  <p className={cn("nk-type-lead", className)} {...rest}>
    {children}
  </p>
);

export const BodyText: React.FC<TypographyProps> = ({ className, children, ...rest }) => (
  <p className={cn("nk-type-body", className)} {...rest}>
    {children}
  </p>
);

export const MonoLabel: React.FC<TypographyProps> = ({ className, children, ...rest }) => (
  <span className={cn("nk-type-mono", className)} {...rest}>
    {children}
  </span>
);

export const KbdShortcut: React.FC<{ keys: string[]; className?: string }> = ({
  keys,
  className,
}) => (
  <span className={cn("nk-kbd-group", className)}>
    {keys.map((k, idx) => (
      <kbd key={`${k}-${idx}`} className="nk-kbd">
        {k}
      </kbd>
    ))}
  </span>
);
