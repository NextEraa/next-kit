import React from "react";
import { CheckCircle2, Circle, Loader2, XCircle } from "lucide-react";
import { Badge } from "../primitives/Badge";
import { Panel } from "../primitives/Panel";
import { cn } from "../utils/cn";

export interface TaskStepItem {
  id: string;
  label: string;
  detail?: string;
  status: "pending" | "running" | "completed" | "failed";
  duration?: string;
}

export interface TaskProgressProps {
  title?: string;
  steps: TaskStepItem[];
  className?: string;
}

export const TaskProgress: React.FC<TaskProgressProps> = ({
  title = "Task Progress",
  steps,
  className,
}) => {
  const completedCount = steps.filter((s) => s.status === "completed").length;
  const pct = steps.length === 0 ? 0 : Math.round((completedCount / steps.length) * 100);
  const activeStep = steps.find((s) => s.status === "running");

  return (
    <Panel padding="md" className={cn("nk-task-progress", className)}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.65rem" }}>
        <strong style={{ fontSize: "0.88rem", fontFamily: "var(--nk-font-display)" }}>{title}</strong>
        <Badge tone={pct === 100 ? "success" : activeStep ? "accent" : "neutral"} dot pulse={!!activeStep}>
          {completedCount}/{steps.length} · {pct}%
        </Badge>
      </div>

      <div className="nk-progress-track" style={{ marginBottom: "0.9rem" }}>
        <div className="nk-progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "0.55rem" }}>
        {steps.map((step) => (
          <li
            key={step.id}
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "0.65rem",
              padding: "0.5rem 0.65rem",
              borderRadius: "var(--nk-radius-md)",
              background:
                step.status === "running"
                  ? "rgba(139, 92, 246, 0.14)"
                  : "rgba(13, 11, 24, 0.45)",
              border:
                step.status === "running"
                  ? "1px solid var(--nk-border-accent)"
                  : "1px solid var(--nk-border-subtle)",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
              <span style={{ marginTop: "2px", flexShrink: 0 }}>
                {step.status === "completed" ? (
                  <CheckCircle2 size={15} color="var(--nk-status-success)" />
                ) : step.status === "running" ? (
                  <Loader2 size={15} className="nk-spin" color="var(--nk-accent-bright)" />
                ) : step.status === "failed" ? (
                  <XCircle size={15} color="var(--nk-status-error)" />
                ) : (
                  <Circle size={15} color="var(--nk-text-subtle)" />
                )}
              </span>
              <div>
                <div style={{ fontSize: "0.82rem", fontWeight: 500, color: "var(--nk-text-primary)" }}>
                  {step.label}
                </div>
                {step.detail && (
                  <div style={{ fontSize: "0.74rem", color: "var(--nk-text-muted)", marginTop: "0.15rem" }}>
                    {step.detail}
                  </div>
                )}
              </div>
            </div>
            {step.duration && (
              <span style={{ fontFamily: "var(--nk-font-mono)", fontSize: "0.72rem", color: "var(--nk-text-muted)", whiteSpace: "nowrap" }}>
                {step.duration}
              </span>
            )}
          </li>
        ))}
      </ol>
    </Panel>
  );
};
