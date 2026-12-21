import React, { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "../utils/cn";

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface AccordionFAQProps {
  items: FAQItem[];
  className?: string;
}

/**
 * Smooth Framer Motion website FAQ accordion with rotating toggle icon.
 */
export const AccordionFAQ: React.FC<AccordionFAQProps> = ({ items, className }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className={cn("nk-faq", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="nk-faq-item">
            <button
              type="button"
              className="nk-faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <span>{item.question}</span>
              <m.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.2 }}
                style={{ display: "inline-flex", color: "var(--nk-text-muted)", flexShrink: 0 }}
                aria-hidden="true"
              >
                <Plus size={16} />
              </m.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="nk-faq-answer">{item.answer}</div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
