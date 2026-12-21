import React, { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "../utils/cn";
import { AnimatedTabs } from "./AnimatedTabs";

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  featured?: boolean;
  ctaLabel?: string;
}

export interface PricingCardsProps {
  tiers: PricingTier[];
  onSelectTier?: (tierId: string, billing: "monthly" | "yearly") => void;
  className?: string;
}

/**
 * Website pricing table with Framer Motion billing toggle and animated price transitions.
 */
export const PricingCards: React.FC<PricingCardsProps> = ({
  tiers,
  onSelectTier,
  className,
}) => {
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");

  return (
    <div className={cn("nk-pricing-wrap", className)}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.25rem" }}>
        <AnimatedTabs
          activeId={billing}
          onChange={(id) => setBilling(id as "monthly" | "yearly")}
          tabs={[
            { id: "monthly", label: "Monthly" },
            { id: "yearly", label: "Yearly · Save 20%" },
          ]}
        />
      </div>

      <div className="nk-pricing-grid">
        {tiers.map((tier) => {
          const price = billing === "yearly" ? tier.yearlyPrice : tier.monthlyPrice;
          return (
            <div
              key={tier.id}
              className={cn("nk-panel nk-pad--md nk-price-card", tier.featured && "nk-price-card--featured")}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                <strong style={{ fontFamily: "var(--nk-font-display)", fontSize: "1.02rem" }}>
                  {tier.name}
                </strong>
                {tier.featured && <span className="nk-status-pill">Popular</span>}
              </div>

              <p style={{ margin: "0.35rem 0 0.9rem", fontSize: "0.82rem", color: "var(--nk-text-muted)" }}>
                {tier.description}
              </p>

              <div className="nk-price-amount">
                <AnimatePresence mode="wait" initial={false}>
                  <m.span
                    key={`${tier.id}-${billing}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {price === 0 ? "Free" : `$${price}`}
                  </m.span>
                </AnimatePresence>
                {price > 0 && <span className="nk-price-period">/ mo</span>}
              </div>

              <ul className="nk-price-features">
                {tier.features.map((feat) => (
                  <li key={feat}>
                    <Check size={14} color="var(--nk-status-success)" style={{ flexShrink: 0 }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={cn("nk-btn", tier.featured && "nk-btn--primary")}
                style={{ width: "100%", marginTop: "auto" }}
                onClick={() => onSelectTier?.(tier.id, billing)}
              >
                {tier.ctaLabel ?? `Choose ${tier.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
