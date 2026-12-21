import React from "react";
import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";

export interface MotionProviderProps {
  children: React.ReactNode;
}

/**
 * Wraps your application with Framer Motion's lightweight `domAnimation` feature
 * bundle and respects the user's `prefers-reduced-motion` OS preference.
 */
export const MotionProvider: React.FC<MotionProviderProps> = ({ children }) => {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
};
