import React from "react";
import { Check, Loader2, Mic, MousePointer2, ShieldAlert } from "lucide-react";
import { cn } from "../utils/cn";

export interface SteeringStep {
  id: string;
  kind: "voice" | "action" | "confirm";
  text: string;
  status: "done" | "active" | "waiting";
  time: string;
}

export interface LiveSteeringFeedProps {
  steps: SteeringStep[];
  className?: string;
}

/**
 * Compact translucent floating activity feed for real-time voice steering
 * and autonomous desktop actions.
 */
export const LiveSteeringFeed: React.FC<LiveSteeringFeedProps> = ({ steps, className }) => {
  return (
    <div className={cn("nk-root nk-steer-feed", className)} role="log" aria-label="Live action stream">
      {steps.map((step) => (
        <div
          key={step.id}
          className={cn("nk-steer-row", step.status === "active" && "nk-steer-row--active")}
        >
          <span className="nk-steer-icon" aria-hidden="true">
            {step.status === "active" ? (
              <Loader2 size={12} className="nk-spin" />
            ) : step.status === "done" ? (
              <Check size={12} color="var(--nk-status-success)" />
            ) : step.kind === "confirm" ? (
              <ShieldAlert size={12} color="var(--nk-status-warning)" />
            ) : step.kind === "voice" ? (
              <Mic size={12} />
            ) : (
              <MousePointer2 size={12} />
            )}
          </span>
          <span style={{ flex: 1, fontSize: "0.78rem", color: "var(--nk-text-primary)" }}>
            {step.text}
          </span>
          <span style={{ fontSize: "0.68rem", fontFamily: "var(--nk-font-mono)", color: "var(--nk-text-muted)" }}>
            {step.time}
          </span>
        </div>
      ))}
    </div>
  );
};
