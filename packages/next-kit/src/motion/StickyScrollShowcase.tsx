import React, { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { cn } from "../utils/cn";

export interface StickyFeatureStep {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface StickyScrollShowcaseProps {
  steps: StickyFeatureStep[];
  className?: string;
}

/**
 * Interactive split-screen narrative showcase: steps trigger smoothly as you
 * scroll into view (or click any step) while the sticky visual stage crossfades.
 */
export const StickyScrollShowcase: React.FC<StickyScrollShowcaseProps> = ({
  steps,
  className,
}) => {
  const [activeId, setActiveId] = useState(steps[0]?.id ?? "");
  const activeStep = steps.find((s) => s.id === activeId) ?? steps[0];

  return (
    <div className={cn("nk-sticky-grid", className)}>
      <div className="nk-sticky-steps">
        {steps.map((step, idx) => {
          const isActive = step.id === activeStep?.id;
          return (
            <m.button
              key={step.id}
              type="button"
              onClick={() => setActiveId(step.id)}
              onViewportEnter={() => setActiveId(step.id)}
              viewport={{ amount: 0.6 }}
              className={cn("nk-sticky-step", isActive && "nk-sticky-step--active")}
            >
              <span className="nk-sticky-eyebrow">
                {String(idx + 1).padStart(2, "0")} · {step.eyebrow}
              </span>
              <strong className="nk-sticky-title">{step.title}</strong>
              <p className="nk-sticky-desc">{step.description}</p>
            </m.button>
          );
        })}
      </div>

      <div className="nk-sticky-media-col">
        <div className="nk-sticky-media-frame">
          <AnimatePresence mode="wait">
            {activeStep && (
              <m.div
                key={activeStep.id}
                initial={{ opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.985 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="nk-sticky-media-inner"
              >
                <img
                  src={activeStep.imageSrc}
                  alt={activeStep.imageAlt}
                  className="nk-sticky-img"
                />
                <div className="nk-sticky-caption">
                  <span>{activeStep.eyebrow}</span>
                  <strong>{activeStep.title}</strong>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
