import React from "react";
import { m, type Variants } from "framer-motion";
import { cn } from "../utils/cn";

export interface StaggerGridProps {
  children: React.ReactNode;
  staggerSec?: number;
  className?: string;
}

export interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

const ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 280, damping: 28 },
  },
};

export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  staggerSec = 0.07,
  className,
}) => {
  return (
    <m.div
      className={cn("nk-stagger-grid", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ staggerChildren: staggerSec }}
    >
      {children}
    </m.div>
  );
};

export const StaggerItem: React.FC<StaggerItemProps> = ({ children, className }) => {
  return (
    <m.div variants={ITEM_VARIANTS} className={className}>
      {children}
    </m.div>
  );
};
