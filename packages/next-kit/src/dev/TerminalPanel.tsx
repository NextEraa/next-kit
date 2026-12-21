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
  onExecuteCommand?: (command: string) => TerminalLine[] | null;
  className?: string;
}

const DEFAULT_LINES: TerminalLine[] = [
  { id: "1", kind: "info", text: "NextEraa Runtime v0.1.0 — local sandbox ready" },
  { id: "2", kind: "cmd", text: "pnpm --filter @nexteraa/next-kit build" },
  { id: "3", kind: "success", text: "✓ Built ESM + CJS + d.ts in 420ms" },
  { id: "4", kind: "info", text: "Type 'help' to inspect interactive commands." },
];

export const TerminalPanel: React.FC<TerminalPanelProps> = ({
  title = "Terminal",
  cwd = "~/NextEraa",
  initialLines = DEFAULT_LINES,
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
    let response: TerminalLine[];
    if (custom) {
      response = custom;
    } else if (cmd === "help") {
      response = [
        { id: `${Date.now()}-1`, kind: "info", text: "Available commands: help, ls, status, build, test, clear" },
      ];
    } else if (cmd === "ls") {
      response = [
        { id: `${Date.now()}-1`, kind: "info", text: "src/  app/  package.json  tsconfig.json  next.config.ts" },
      ];
    } else if (cmd === "status" || cmd === "git status") {
      response = [
        { id: `${Date.now()}-1`, kind: "success", text: "On branch main — 2 modified files (Home.tsx, VoiceMode.tsx)" },
      ];
    } else if (cmd === "build" || cmd === "npm run build" || cmd === "pnpm build") {
      response = [
        { id: `${Date.now()}-1`, kind: "info", text: "Compiling TypeScript & bundling tokens..." },
        { id: `${Date.now()}-2`, kind: "success", text: "✓ Build succeeded with 0 errors (384ms)" },
      ];
    } else if (cmd === "test" || cmd === "pnpm test") {
      response = [
        { id: `${Date.now()}-1`, kind: "success", text: "✓ 12/12 component tests passed" },
      ];
    } else {
      response = [
        { id: `${Date.now()}-1`, kind: "error", text: `command not found: ${cmd}. Try 'help'.` },
      ];
    }

    setLines((prev) => [...prev, { id: `${Date.now()}-cmd`, kind: "cmd", text: cmd }, ...response]);
    setInput("");
  };

  return (
    <Panel padding="none" className={cn("nk-term", className)}>
      <div className="nk-dev-header">
        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontWeight: 600 }}>
          <TerminalIcon size={14} color="var(--nk-accent-bright)" />
          <span>{title}</span>
          <Badge tone="neutral">{cwd}</Badge>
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
        {lines.map((line) => (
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
        ))}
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
          placeholder="Type command (help, ls, build, test, clear)..."
          aria-label="Terminal command input"
        />
      </form>
    </Panel>
  );
};
