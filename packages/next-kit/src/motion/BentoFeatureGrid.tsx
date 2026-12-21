import React from "react";
import { m } from "framer-motion";
import { cn } from "../utils/cn";
import { SpotlightCard } from "./SpotlightCard";

export interface BentoFeatureItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  span?: 1 | 2;
}

export interface BentoFeatureGridProps {
  items: BentoFeatureItem[];
  className?: string;
}

/**
 * Asymmetric website Bento feature grid with scroll entrance, image frames,
 * and zero-rerender pointer spotlights.
 */
export const BentoFeatureGrid: React.FC<BentoFeatureGridProps> = ({ items, className }) => {
  return (
    <div className={cn("nk-bento-grid", className)}>
      {items.map((item, idx) => (
        <m.div
          key={item.id}
          className={cn("nk-bento-slot", item.span === 2 && "nk-bento-slot--wide")}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard className="nk-bento-card">
            <span className="nk-bento-eyebrow">{item.eyebrow}</span>
            <h3 className="nk-bento-title">{item.title}</h3>
            <p className="nk-bento-desc">{item.description}</p>
            {item.imageSrc && (
              <div className="nk-bento-media">
                <img src={item.imageSrc} alt={item.imageAlt ?? item.title} loading="lazy" />
              </div>
            )}
          </SpotlightCard>
        </m.div>
      ))}
    </div>
  );
};
