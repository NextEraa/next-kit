import React, { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronRight, Loader2, Terminal, XCircle } from "lucide-react";
import { Badge } from "../primitives/Badge";
import { cn } from "../utils/cn";

export type ToolCallStatus = "pending" | "running" | "success" | "error";

export interface ToolCallData {
  id: string;
  name: string;
  status: ToolCallStatus;
  durationMs?: number;
  args?: Record<string, unknown>;
  result?: string;
}

export interface ToolCallCardProps {
  tool: ToolCallData;
  defaultExpanded?: boolean;
  className?: string;
}

export const ToolCallCard: React.FC<ToolCallCardProps> = ({
  tool,
  defaultExpanded = false,
  className,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const statusIcon =
    tool.status === "running" ? (
      <Loader2 size={14} className="nk-spin" color="var(--nk-accent-bright)" />
    ) : tool.status === "success" ? (
      <CheckCircle2 size={14} color="var(--nk-status-success)" />
    ) : tool.status === "error" ? (
      <XCircle size={14} color="var(--nk-status-error)" />
    ) : (
      <Terminal size={14} color="var(--nk-text-muted)" />
    );

  const tone =
    tool.status === "running"
      ? "accent"
      : tool.status === "success"
        ? "success"
        : tool.status === "error"
          ? "error"
          : "neutral";

  return (
    <div className={cn("nk-tool", tool.status === "running" && "nk-tool--running", className)}>
      <button
        type="button"
        className="nk-tool-head"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
          {statusIcon}
          <span className="nk-tool-name">{tool.name}</span>
          <Badge tone={tone} pulse={tool.status === "running"}>
            {tool.status}
          </Badge>
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", color: "var(--nk-text-muted)", fontSize: "0.72rem" }}>
          {typeof tool.durationMs === "number" && <span>{tool.durationMs}ms</span>}
          {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </span>
      </button>

      {expanded && (
        <div className="nk-tool-body">
          {tool.args && (
            <div>
              <div style={{ fontSize: "0.7rem", color: "var(--nk-text-muted)", marginBottom: "0.25rem" }}>
                Arguments
              </div>
              <pre className="nk-tool-json">{JSON.stringify(tool.args, null, 2)}</pre>
            </div>
          )}
          {tool.result && (
            <div>
              <div style={{ fontSize: "0.7rem", color: "var(--nk-text-muted)", marginBottom: "0.25rem" }}>
                Output
              </div>
              <pre className="nk-tool-json">{tool.result}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
