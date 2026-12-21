import React from "react";
import { AlertCircle, Check, Clock, Loader2 } from "lucide-react";
import { cn } from "../utils/cn";

export type AgentStatus = "idle" | "planning" | "running" | "waiting" | "completed" | "failed";

export interface AgentStatusBadgeProps {
  status: AgentStatus;
  className?: string;
}

const LABELS: Record<AgentStatus, string> = {
  idle: "Idle",
  planning: "Planning",
  running: "Running",
  waiting: "Waiting",
  completed: "Completed",
  failed: "Failed",
};

/**
 * Minimal, single-indicator status badge (no redundant dot + icon stacking).
 */
export const AgentStatusBadge: React.FC<AgentStatusBadgeProps> = ({ status, className }) => {
  return (
    <span className={cn("nk-status-pill", `nk-status-pill--${status}`, className)}>
      <span className="nk-status-pill-indicator" aria-hidden="true">
        {status === "completed" ? (
          <Check size={12} strokeWidth={2.4} />
        ) : status === "running" ? (
          <Loader2 size={12} className="nk-spin" />
        ) : status === "failed" ? (
          <AlertCircle size={12} />
        ) : status === "waiting" ? (
          <Clock size={12} />
        ) : (
          <span
            className={cn(
              "nk-dot",
              status === "planning" ? "nk-dot--info nk-dot--pulse" : undefined
            )}
          />
        )}
      </span>
      <span>{LABELS[status]}</span>
    </span>
  );
};
