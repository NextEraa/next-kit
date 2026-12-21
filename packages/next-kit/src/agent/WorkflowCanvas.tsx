import React from "react";
import { Bot, GitBranch, Sparkles, Terminal } from "lucide-react";
import { Panel } from "../primitives/Panel";
import { cn } from "../utils/cn";
import { AgentStatusBadge, type AgentStatus } from "./AgentStatusBadge";

export interface WorkflowNodeData {
  id: string;
  label: string;
  kind: "trigger" | "agent" | "tool" | "output";
  status: AgentStatus;
  subtitle?: string;
  x: number;
  y: number;
}

export interface WorkflowEdgeData {
  id: string;
  from: string;
  to: string;
  active?: boolean;
}

export interface WorkflowCanvasProps {
  title?: string;
  nodes: WorkflowNodeData[];
  edges: WorkflowEdgeData[];
  selectedNodeId?: string | null;
  onSelectNode?: (node: WorkflowNodeData) => void;
  height?: number;
  className?: string;
}

const NODE_W = 176;
const NODE_H = 74;

export const WorkflowCanvas: React.FC<WorkflowCanvasProps> = ({
  title = "Agent Workflow Graph",
  nodes,
  edges,
  selectedNodeId,
  onSelectNode,
  height = 310,
  className,
}) => {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const maxX = Math.max(760, ...nodes.map((n) => n.x + NODE_W + 40));
  const maxY = Math.max(height, ...nodes.map((n) => n.y + NODE_H + 40));

  return (
    <Panel padding="none" className={cn("nk-workflow", className)}>
      <div className="nk-dev-header">
        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontWeight: 600 }}>
          <GitBranch size={14} color="var(--nk-accent-bright)" />
          <span>{title}</span>
        </span>
        <span style={{ fontSize: "0.72rem", color: "var(--nk-text-muted)" }}>
          {nodes.length} nodes · {edges.length} edges
        </span>
      </div>

      <div className="nk-wf-stage" style={{ height }}>
        <div style={{ position: "relative", width: maxX, height: maxY }}>
          <svg
            width={maxX}
            height={maxY}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
            aria-hidden="true"
          >
            {edges.map((edge) => {
              const src = nodeMap.get(edge.from);
              const dst = nodeMap.get(edge.to);
              if (!src || !dst) return null;

              const x1 = src.x + NODE_W;
              const y1 = src.y + NODE_H / 2;
              const x2 = dst.x;
              const y2 = dst.y + NODE_H / 2;
              const dx = Math.max(40, Math.abs(x2 - x1) * 0.5);
              const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

              return (
                <path
                  key={edge.id}
                  d={d}
                  fill="none"
                  stroke={edge.active ? "var(--nk-text-primary)" : "var(--nk-border-default)"}
                  strokeWidth={edge.active ? 2.4 : 1.6}
                  className={edge.active ? "nk-edge-active" : undefined}
                />
              );
            })}
          </svg>

          {nodes.map((node) => {
            const Icon =
              node.kind === "agent"
                ? Bot
                : node.kind === "tool"
                  ? Terminal
                  : Sparkles;
            return (
              <button
                key={node.id}
                type="button"
                className={cn(
                  "nk-wf-node",
                  node.status === "running" && "nk-wf-node--running",
                  node.status === "completed" && "nk-wf-node--completed",
                  selectedNodeId === node.id && "nk-wf-node--selected"
                )}
                style={{ left: node.x, top: node.y }}
                onClick={() => onSelectNode?.(node)}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.35rem", marginBottom: "0.35rem" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontSize: "0.8rem", fontWeight: 600 }}>
                    <Icon size={13} color="var(--nk-accent-bright)" />
                    <span>{node.label}</span>
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.35rem" }}>
                  <span style={{ fontSize: "0.7rem", color: "var(--nk-text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {node.subtitle ?? node.kind}
                  </span>
                  <AgentStatusBadge status={node.status} />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </Panel>
  );
};
