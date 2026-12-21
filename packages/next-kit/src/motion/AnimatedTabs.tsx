import React, { useId } from "react";
import { LayoutGroup, m } from "framer-motion";
import { cn } from "../utils/cn";

export interface AnimatedTabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export interface AnimatedTabsProps {
  tabs: AnimatedTabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}

const PILL_SPRING = { type: "spring" as const, stiffness: 420, damping: 34 };

/**
 * Shared-element pill tabs powered by Framer Motion `layoutId` inside an
 * isolated LayoutGroup.
 */
export const AnimatedTabs: React.FC<AnimatedTabsProps> = ({
  tabs,
  activeId,
  onChange,
  className,
}) => {
  const groupId = useId();

  return (
    <LayoutGroup id={groupId}>
      <div className={cn("nk-anim-tabs", className)} role="tablist">
        {tabs.map((tab) => {
          const active = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={cn("nk-anim-tab", active && "nk-anim-tab--active")}
              onClick={() => onChange(tab.id)}
            >
              {active && (
                <m.span
                  layoutId="nk-tab-pill"
                  className="nk-anim-tab-pill"
                  transition={PILL_SPRING}
                  aria-hidden="true"
                />
              )}
              <span style={{ position: "relative", zIndex: 1, display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                {tab.icon}
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
};
