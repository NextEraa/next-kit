import React from "react";
import { Check, ShieldAlert, X } from "lucide-react";
import { cn } from "../utils/cn";

export interface ActionConfirmationPillProps {
  title: string;
  detail?: string;
  riskLevel?: "medium" | "high";
  onApprove: () => void;
  onDeny: () => void;
  className?: string;
}

/**
 * Inline safety checkpoint pill that pauses sensitive desktop actions
 * (deleting files, submitting forms, pushing code) for human confirmation.
 */
export const ActionConfirmationPill: React.FC<ActionConfirmationPillProps> = ({
  title,
  detail,
  riskLevel = "medium",
  onApprove,
  onDeny,
  className,
}) => {
  return (
    <div
      className={cn("nk-root nk-confirm-pill", className)}
      role="alertdialog"
      aria-label={title}
    >
      <span
        className="nk-confirm-icon"
        style={{
          color: riskLevel === "high" ? "var(--nk-status-error)" : "var(--nk-status-warning)",
        }}
        aria-hidden="true"
      >
        <ShieldAlert size={16} />
      </span>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.1rem", minWidth: 0 }}>
        <strong style={{ fontSize: "0.82rem", color: "var(--nk-text-primary)" }}>{title}</strong>
        {detail && (
          <span style={{ fontSize: "0.74rem", color: "var(--nk-text-muted)" }}>{detail}</span>
        )}
      </div>

      <div style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", marginLeft: "0.4rem" }}>
        <button type="button" className="nk-btn nk-btn--sm" onClick={onDeny}>
          <X size={13} /> Deny
        </button>
        <button type="button" className="nk-btn nk-btn--sm nk-btn--primary" onClick={onApprove}>
          <Check size={13} /> Allow
        </button>
      </div>
    </div>
  );
};
