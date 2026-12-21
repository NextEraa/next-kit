import React, { useId } from "react";
import { LayoutGroup, m } from "framer-motion";
import { cn } from "../utils/cn";

export interface WebsiteNavLink {
  id: string;
  label: string;
}

export interface FloatingNavbarProps {
  brandName?: string;
  logoSrc?: string;
  links: WebsiteNavLink[];
  activeId: string;
  onSelect: (id: string) => void;
  ctaLabel?: string;
  onCtaClick?: () => void;
  className?: string;
}

/**
 * Minimal frosted-glass floating website navbar with layoutId active indicator.
 */
export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({
  brandName = "NextEraa",
  logoSrc,
  links,
  activeId,
  onSelect,
  ctaLabel = "Download",
  onCtaClick,
  className,
}) => {
  const groupId = useId();

  return (
    <LayoutGroup id={groupId}>
      <nav className={cn("nk-web-nav", className)} aria-label="Website navigation">
        <span className="nk-web-nav-brand">
          {logoSrc ? (
            <img
              src={logoSrc}
              alt=""
              aria-hidden="true"
              style={{ width: 26, height: 26, objectFit: "contain" }}
            />
          ) : (
            <span className="nk-web-nav-mark" aria-hidden="true">N</span>
          )}
          <span>{brandName}</span>
        </span>

        <div className="nk-web-nav-links">
          {links.map((link) => {
            const active = link.id === activeId;
            return (
              <button
                key={link.id}
                type="button"
                className={cn("nk-web-nav-link", active && "nk-web-nav-link--active")}
                onClick={() => onSelect(link.id)}
              >
                {active && (
                  <m.span
                    layoutId="nk-web-nav-bg"
                    className="nk-web-nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                )}
                <span style={{ position: "relative", zIndex: 1 }}>{link.label}</span>
              </button>
            );
          })}
        </div>

        <button type="button" className="nk-btn nk-btn--primary nk-btn--sm" onClick={onCtaClick}>
          {ctaLabel}
        </button>
      </nav>
    </LayoutGroup>
  );
};
