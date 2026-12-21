import React, { useState } from "react";
import { Check, ChevronDown, ChevronRight, Clock, Loader2, X } from "lucide-react";
import { Badge } from "../primitives/Badge";
import { Panel } from "../primitives/Panel";
import { cn } from "../utils/cn";

export interface TimelineToolEvent {
  id: string;
  toolName: string;
  agentName?: string;
  status: "pending" | "running" | "success" | "error";
  timestamp: string;
  durationMs?: number;
  input?: Record<string, unknown>;
  output?: string;
}

export interface ToolExecutionTimelineProps {
  title?: string;
  events: TimelineToolEvent[];
  className?: string;
}

export const ToolExecutionTimeline: React.FC<ToolExecutionTimelineProps> = ({
  title = "Tool Execution Timeline",
  events,
  className,
}) => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const maxMs = Math.max(100, ...events.map((e) => e.durationMs ?? 0));

  const toggle = (id: string) =>
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <Panel padding="md" className={cn("nk-timeline-panel", className)}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.85rem" }}>
        <strong style={{ fontSize: "0.88rem", fontFamily: "var(--nk-font-display)" }}>{title}</strong>
        <Badge tone="neutral">{events.length} calls</Badge>
      </div>

      <div className="nk-timeline">
        {events.map((ev) => {
          const isOpen = !!openIds[ev.id];
          const barPct = ev.durationMs ? Math.max(8, Math.round((ev.durationMs / maxMs) * 100)) : 12;

          return (
            <div key={ev.id} className="nk-timeline-item">
              <span className="nk-timeline-marker" aria-hidden="true">
                {ev.status === "success" ? (
                  <Check size={9} color="var(--nk-status-success)" />
                ) : ev.status === "running" ? (
                  <Loader2 size={9} className="nk-spin" color="var(--nk-accent-bright)" />
                ) : ev.status === "error" ? (
                  <X size={9} color="var(--nk-status-error)" />
                ) : (
                  <Clock size={9} color="var(--nk-text-muted)" />
                )}
              </span>

              <div className={cn("nk-tool", ev.status === "running" && "nk-tool--running")}>
                <button
                  type="button"
                  className="nk-tool-head"
                  onClick={() => toggle(ev.id)}
                  aria-expanded={isOpen}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap" }}>
                      <span className="nk-tool-name">{ev.toolName}</span>
                      {ev.agentName && <Badge tone="neutral">{ev.agentName}</Badge>}
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <span style={{ fontSize: "0.7rem", color: "var(--nk-text-muted)", fontFamily: "var(--nk-font-mono)" }}>
                        {ev.timestamp}
                      </span>
                      <div style={{ width: 90, height: 4, borderRadius: 99, background: "rgba(167,139,250,0.14)", overflow: "hidden" }}>
                        <div style={{ width: `${barPct}%`, height: "100%", background: ev.status === "error" ? "var(--nk-status-error)" : "var(--nk-accent)" }} />
                      </div>
                      {typeof ev.durationMs === "number" && (
                        <span style={{ fontSize: "0.7rem", color: "var(--nk-text-muted)", fontFamily: "var(--nk-font-mono)" }}>
                          {ev.durationMs}ms
                        </span>
                      )}
                    </div>
                  </div>
                  {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>

                {isOpen && (
                  <div className="nk-tool-body">
                    {ev.input && <pre className="nk-tool-json">{JSON.stringify(ev.input, null, 2)}</pre>}
                    {ev.output && <pre className="nk-tool-json">{ev.output}</pre>}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
};
