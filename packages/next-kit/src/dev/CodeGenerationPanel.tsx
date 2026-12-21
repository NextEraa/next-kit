import React, { useEffect, useState } from "react";
import { Check, Play, RotateCcw, Sparkles, X } from "lucide-react";
import { Badge } from "../primitives/Badge";
import { Panel } from "../primitives/Panel";
import { cn } from "../utils/cn";
import { tokenizeLine } from "../utils/highlight";

export interface CodeGenerationPanelProps {
  fileName: string;
  language?: string;
  promptSummary: string;
  generatedCode: string;
  onApply?: (code: string) => void;
  onDiscard?: () => void;
  className?: string;
}

export const CodeGenerationPanel: React.FC<CodeGenerationPanelProps> = ({
  fileName,
  language = "tsx",
  promptSummary,
  generatedCode,
  onApply,
  onDiscard,
  className,
}) => {
  const [cursor, setCursor] = useState(generatedCode.length);
  const [running, setRunning] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setCursor((prev) => {
        const next = Math.min(generatedCode.length, prev + 8);
        if (next >= generatedCode.length) {
          window.clearInterval(id);
          setRunning(false);
        }
        return next;
      });
    }, 24);
    return () => window.clearInterval(id);
  }, [running, generatedCode]);

  const startStream = () => {
    setApplied(false);
    setCursor(0);
    setRunning(true);
  };

  const pct = generatedCode.length === 0 ? 100 : Math.round((cursor / generatedCode.length) * 100);
  const visibleLines = generatedCode.slice(0, cursor).split("\n");

  return (
    <Panel variant={running ? "glow" : "default"} padding="none" className={cn("nk-codegen", className)}>
      <div className="nk-dev-header" style={{ flexWrap: "wrap" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
          <Sparkles size={14} color="var(--nk-accent-bright)" />
          <strong style={{ fontFamily: "var(--nk-font-mono)" }}>{fileName}</strong>
          <Badge tone={running ? "accent" : applied ? "success" : "info"} dot pulse={running}>
            {running ? `Generating ${pct}%` : applied ? "Applied" : language.toUpperCase()}
          </Badge>
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
          <button type="button" className="nk-btn nk-btn--sm" onClick={startStream} disabled={running}>
            {cursor === generatedCode.length ? <RotateCcw size={13} /> : <Play size={13} />}
            Stream Code
          </button>
          {onDiscard && (
            <button type="button" className="nk-btn nk-btn--sm" onClick={onDiscard}>
              <X size={13} /> Discard
            </button>
          )}
          {onApply && (
            <button
              type="button"
              className="nk-btn nk-btn--sm nk-btn--primary"
              disabled={running}
              onClick={() => {
                setApplied(true);
                onApply(generatedCode);
              }}
            >
              <Check size={13} /> Apply
            </button>
          )}
        </div>
      </div>

      <div style={{ padding: "0.5rem 0.85rem", fontSize: "0.76rem", color: "var(--nk-text-muted)", borderBottom: "1px solid var(--nk-border-subtle)" }}>
        {promptSummary}
        <div className="nk-progress-track" style={{ marginTop: "0.45rem", height: 4 }}>
          <div className="nk-progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <pre
        style={{
          margin: 0,
          padding: "0.85rem",
          background: "var(--nk-bg-canvas)",
          fontFamily: "var(--nk-font-mono)",
          fontSize: "0.78rem",
          lineHeight: 1.6,
          overflowX: "auto",
          minHeight: 180,
        }}
      >
        {visibleLines.map((line, i) => (
          <div key={i}>
            {tokenizeLine(line).map((tok, j) => (
              <span key={j} className={`nk-syn-${tok.type}`}>
                {tok.value}
              </span>
            ))}
            {running && i === visibleLines.length - 1 && (
              <span className="nk-stream-cursor" aria-hidden="true" />
            )}
          </div>
        ))}
      </pre>
    </Panel>
  );
};
