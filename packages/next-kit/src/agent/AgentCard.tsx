import React from "react";
import { Bot, Cpu, Pause, Play } from "lucide-react";
import { Badge } from "../primitives/Badge";
import { Panel } from "../primitives/Panel";
import { cn } from "../utils/cn";
import { AgentStatusBadge, type AgentStatus } from "./AgentStatusBadge";

export interface AgentCardData {
  id: string;
  name: string;
  role: string;
  model: string;
  status: AgentStatus;
  currentTask: string;
  progress: number;
  tokensUsed?: number;
  latencyMs?: number;
}

export interface AgentCardProps {
  agent: AgentCardData;
  onToggleRun?: (id: string) => void;
  onInspect?: (id: string) => void;
  className?: string;
}

export const AgentCard: React.FC<AgentCardProps> = ({
  agent,
  onToggleRun,
  onInspect,
  className,
}) => {
  const isRunning = agent.status === "running" || agent.status === "planning";

  return (
    <Panel
      padding="none"
      className={cn("nk-agent-card", isRunning && "nk-agent-card--running", className)}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.75rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "var(--nk-radius-md)",
              background: "rgba(139, 92, 246, 0.18)",
              border: "1px solid var(--nk-border-accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--nk-purple-300)",
              flexShrink: 0,
            }}
          >
            <Bot size={18} />
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: "0.9rem", fontFamily: "var(--nk-font-display)" }}>
              {agent.name}
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--nk-text-muted)" }}>{agent.role}</div>
          </div>
        </div>
        <AgentStatusBadge status={agent.status} />
      </div>

      <div style={{ fontSize: "0.8rem", color: "var(--nk-text-secondary)", lineHeight: 1.45 }}>
        {agent.currentTask}
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", color: "var(--nk-text-muted)", marginBottom: "0.3rem" }}>
          <span>Progress</span>
          <span style={{ fontFamily: "var(--nk-font-mono)" }}>{agent.progress}%</span>
        </div>
        <div className="nk-progress-track">
          <div className="nk-progress-fill" style={{ width: `${Math.max(0, Math.min(100, agent.progress))}%` }} />
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", flexWrap: "wrap" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", flexWrap: "wrap" }}>
          <Badge tone="neutral">
            <Cpu size={11} />
            {agent.model}
          </Badge>
          {typeof agent.tokensUsed === "number" && (
            <span style={{ fontSize: "0.72rem", fontFamily: "var(--nk-font-mono)", color: "var(--nk-text-muted)" }}>
              {agent.tokensUsed.toLocaleString()} tok
            </span>
          )}
          {typeof agent.latencyMs === "number" && (
            <span style={{ fontSize: "0.72rem", fontFamily: "var(--nk-font-mono)", color: "var(--nk-text-muted)" }}>
              {agent.latencyMs}ms
            </span>
          )}
        </div>

        <div style={{ display: "inline-flex", gap: "0.35rem" }}>
          {onInspect && (
            <button type="button" className="nk-btn nk-btn--sm" onClick={() => onInspect(agent.id)}>
              Inspect
            </button>
          )}
          {onToggleRun && (
            <button
              type="button"
              className={cn("nk-btn nk-btn--sm", !isRunning && "nk-btn--primary")}
              onClick={() => onToggleRun(agent.id)}
            >
              {isRunning ? <Pause size={12} /> : <Play size={12} />}
              {isRunning ? "Pause" : "Run"}
            </button>
          )}
        </div>
      </div>
    </Panel>
  );
};
