import React, { useEffect, useRef, useState } from "react";
import { Terminal as TerminalIcon, Trash2 } from "lucide-react";
import { Badge } from "../primitives/Badge";
import { Panel } from "../primitives/Panel";
import { cn } from "../utils/cn";

export interface TerminalLine {
  id: string;
  kind: "cmd" | "info" | "success" | "error";
  text: string;
}

export interface TerminalPanelProps {
  title?: string;
  cwd?: string;
  initialLines?: TerminalLine[];
  emptyMessage?: string;
  onExecuteCommand?: (command: string) => TerminalLine[] | null;
  className?: string;
}

export const TerminalPanel: React.FC<TerminalPanelProps> = ({
  title = "Terminal",
  cwd,
  initialLines = [],
  emptyMessage = "No terminal output.",
  onExecuteCommand,
  className,
}) => {
  const [lines, setLines] = useState<TerminalLine[]>(initialLines);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const outRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (outRef.current) {
      outRef.current.scrollTop = outRef.current.scrollHeight;
    }
  }, [lines]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    setHistory((prev) => [cmd, ...prev]);
    setHistIdx(-1);

    if (cmd === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    const custom = onExecuteCommand?.(cmd);
    const response: TerminalLine[] = custom ?? [
      {
        id: `${Date.now()}-err`,
        kind: "error",
        text: onExecuteCommand
          ? `command not handled: ${cmd}`
          : "No command runner connected.",
      },
    ];

    setLines((prev) => [...prev, { id: `${Date.now()}-cmd`, kind: "cmd", text: cmd }, ...response]);
    setInput("");
  };

  return (
    <Panel padding="none" className={cn("nk-term", className)}>
      <div className="nk-dev-header">
        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontWeight: 600 }}>
          <TerminalIcon size={14} color="var(--nk-accent-bright)" />
          <span>{title}</span>
          {cwd && <Badge tone="neutral">{cwd}</Badge>}
        </span>
        <button
          type="button"
          className="nk-icon-btn"
          onClick={() => setLines([])}
          aria-label="Clear terminal"
          title="Clear terminal"
        >
          <Trash2 size={13} />
        </button>
      </div>

      <div ref={outRef} className="nk-term-out" role="log" aria-live="polite">
        {lines.length === 0 ? (
          <div style={{ color: "var(--nk-text-muted)" }}>{emptyMessage}</div>
        ) : (
          lines.map((line) => (
            <div
              key={line.id}
              style={{
                color:
                  line.kind === "cmd"
                    ? "var(--nk-purple-300)"
                    : line.kind === "success"
                      ? "var(--nk-status-success)"
                      : line.kind === "error"
                        ? "var(--nk-status-error)"
                        : "var(--nk-text-secondary)",
              }}
            >
              {line.kind === "cmd" ? `$ ${line.text}` : line.text}
            </div>
          ))
        )}
      </div>

      <form
        className="nk-term-input-row"
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
        }}
      >
        <span style={{ color: "var(--nk-accent-bright)", fontWeight: 600 }}>$</span>
        <input
          className="nk-term-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" && history.length > 0) {
              e.preventDefault();
              const next = Math.min(history.length - 1, histIdx + 1);
              setHistIdx(next);
              setInput(history[next]);
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              const next = histIdx - 1;
              setHistIdx(next);
              setInput(next >= 0 ? history[next] : "");
            }
          }}
          placeholder="Type command..."
          aria-label="Terminal command input"
        />
      </form>
    </Panel>
  );
};
