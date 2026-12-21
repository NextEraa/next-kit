import React from "react";
import { AlertTriangle, CheckCircle2, Clock, Loader2, PauseCircle, Sparkles } from "lucide-react";
import { Badge, type BadgeTone } from "../primitives/Badge";

export type AgentStatus = "idle" | "planning" | "running" | "waiting" | "completed" | "failed";

export interface AgentStatusBadgeProps {
  status: AgentStatus;
  className?: string;
}

const META: Record<AgentStatus, { label: string; tone: BadgeTone; pulse: boolean }> = {
  idle: { label: "Idle", tone: "neutral", pulse: false },
  planning: { label: "Planning", tone: "info", pulse: true },
  running: { label: "Running", tone: "accent", pulse: true },
  waiting: { label: "Waiting", tone: "warning", pulse: false },
  completed: { label: "Completed", tone: "success", pulse: false },
  failed: { label: "Failed", tone: "error", pulse: false },
};

export const AgentStatusBadge: React.FC<AgentStatusBadgeProps> = ({ status, className }) => {
  const cfg = META[status];
  const Icon =
    status === "running"
      ? Loader2
      : status === "planning"
        ? Sparkles
        : status === "completed"
          ? CheckCircle2
          : status === "failed"
            ? AlertTriangle
            : status === "waiting"
              ? Clock
              : PauseCircle;

  return (
    <Badge tone={cfg.tone} dot pulse={cfg.pulse} className={className}>
      <Icon size={12} className={status === "running" ? "nk-spin" : undefined} />
      <span>{cfg.label}</span>
    </Badge>
  );
};
