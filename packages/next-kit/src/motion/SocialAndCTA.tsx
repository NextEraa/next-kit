import React from "react";
import { ArrowUpRight } from "lucide-react";
import { m } from "framer-motion";
import { cn } from "../utils/cn";
import { MagneticButton } from "./MagneticButton";
import { SpotlightCard } from "./SpotlightCard";

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
}

export interface TestimonialGridProps {
  items: TestimonialItem[];
  className?: string;
}

export const TestimonialGrid: React.FC<TestimonialGridProps> = ({ items, className }) => {
  return (
    <div className={cn("nk-testimonial-grid", className)}>
      {items.map((item, idx) => (
        <m.div
          key={item.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard style={{ height: "100%" }}>
            <p style={{ margin: "0 0 1rem", fontSize: "0.88rem", lineHeight: 1.65, color: "var(--nk-text-secondary)" }}>
              “{item.quote}”
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
              <span className="nk-testimonial-avatar" aria-hidden="true">{item.initials}</span>
              <div>
                <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--nk-text-primary)" }}>
                  {item.author}
                </div>
                <div style={{ fontSize: "0.74rem", color: "var(--nk-text-muted)" }}>{item.role}</div>
              </div>
            </div>
          </SpotlightCard>
        </m.div>
      ))}
    </div>
  );
};

export interface CTASectionProps {
  headline: string;
  subtitle: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  className?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  headline,
  subtitle,
  primaryLabel = "Download NextDive",
  secondaryLabel = "Browse Documentation",
  onPrimaryClick,
  onSecondaryClick,
  className,
}) => {
  return (
    <m.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn("nk-panel nk-cta-banner", className)}
    >
      <h2 className="nk-type-h2" style={{ maxWidth: "24ch" }}>{headline}</h2>
      <p className="nk-type-lead" style={{ textAlign: "center" }}>{subtitle}</p>
      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center", marginTop: "0.5rem" }}>
        <MagneticButton variant="primary" onClick={onPrimaryClick}>
          {primaryLabel} <ArrowUpRight size={15} />
        </MagneticButton>
        <MagneticButton variant="secondary" onClick={onSecondaryClick}>
          {secondaryLabel}
        </MagneticButton>
      </div>
    </m.section>
  );
};
