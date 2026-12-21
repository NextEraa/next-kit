import React, { useMemo, useState } from "react";
import { Check, GitCompare, X } from "lucide-react";
import { Badge } from "../primitives/Badge";
import { Panel } from "../primitives/Panel";
import { cn } from "../utils/cn";

export interface DiffViewerProps {
  fileName: string;
  before: string;
  after: string;
  onAccept?: () => void;
  onReject?: () => void;
  className?: string;
}

interface DiffLine {
  kind: "ctx" | "add" | "del";
  oldLine?: number;
  newLine?: number;
  text: string;
}

function computeSimpleDiff(before: string, after: string): DiffLine[] {
  const a = before.split("\n");
  const b = after.split("\n");
  const result: DiffLine[] = [];
  let i = 0;
  let j = 0;
  let oldLn = 1;
  let newLn = 1;

  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      result.push({ kind: "ctx", oldLine: oldLn++, newLine: newLn++, text: a[i] });
      i++;
      j++;
    } else if (j < b.length && !a.slice(i, i + 4).includes(b[j])) {
      result.push({ kind: "add", newLine: newLn++, text: b[j] });
      j++;
    } else if (i < a.length) {
      result.push({ kind: "del", oldLine: oldLn++, text: a[i] });
      i++;
    }
  }
  return result;
}

export const DiffViewer: React.FC<DiffViewerProps> = ({
  fileName,
  before,
  after,
  onAccept,
  onReject,
  className,
}) => {
  const [mode, setMode] = useState<"unified" | "split">("unified");
  const [decision, setDecision] = useState<"accepted" | "rejected" | null>(null);
  const diffLines = useMemo(() => computeSimpleDiff(before, after), [before, after]);
  const added = diffLines.filter((d) => d.kind === "add").length;
  const removed = diffLines.filter((d) => d.kind === "del").length;

  return (
    <Panel padding="none" className={cn("nk-diff", className)}>
      <div className="nk-dev-header" style={{ flexWrap: "wrap" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontFamily: "var(--nk-font-mono)" }}>
          <GitCompare size={14} color="var(--nk-accent-bright)" />
          <strong>{fileName}</strong>
          <Badge tone="success">+{added}</Badge>
          <Badge tone="error">-{removed}</Badge>
          {decision && (
            <Badge tone={decision === "accepted" ? "success" : "error"}>
              {decision === "accepted" ? "Applied" : "Discarded"}
            </Badge>
          )}
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
          <button
            type="button"
            className={cn("nk-btn nk-btn--sm", mode === "unified" && "nk-icon-btn--active")}
            onClick={() => setMode("unified")}
          >
            Unified
          </button>
          <button
            type="button"
            className={cn("nk-btn nk-btn--sm", mode === "split" && "nk-icon-btn--active")}
            onClick={() => setMode("split")}
          >
            Split
          </button>
          {onReject && (
            <button
              type="button"
              className="nk-btn nk-btn--sm nk-btn--danger"
              onClick={() => {
                setDecision("rejected");
                onReject();
              }}
            >
              <X size={13} /> Reject
            </button>
          )}
          {onAccept && (
            <button
              type="button"
              className="nk-btn nk-btn--sm nk-btn--primary"
              onClick={() => {
                setDecision("accepted");
                onAccept();
              }}
            >
              <Check size={13} /> Accept
            </button>
          )}
        </div>
      </div>

      <div style={{ background: "var(--nk-bg-canvas)", overflowX: "auto", padding: "0.4rem 0" }}>
        {mode === "unified" ? (
          diffLines.map((row, idx) => (
            <div key={idx} className={cn("nk-diff-row", `nk-diff-row--${row.kind}`)}>
              <span className="nk-diff-ln">{row.oldLine ?? ""}</span>
              <span className="nk-diff-ln">{row.newLine ?? ""}</span>
              <span style={{ textAlign: "center", userSelect: "none" }}>
                {row.kind === "add" ? "+" : row.kind === "del" ? "-" : " "}
              </span>
              <span style={{ paddingRight: "0.75rem", whiteSpace: "pre" }}>{row.text}</span>
            </div>
          ))
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: "var(--nk-border-subtle)" }}>
            <div style={{ background: "var(--nk-bg-canvas)" }}>
              {before.split("\n").map((line, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "nk-diff-row",
                    after.split("\n")[idx] !== line ? "nk-diff-row--del" : "nk-diff-row--ctx"
                  )}
                  style={{ gridTemplateColumns: "40px 1fr" }}
                >
                  <span className="nk-diff-ln">{idx + 1}</span>
                  <span style={{ padding: "0 0.65rem", whiteSpace: "pre" }}>{line}</span>
                </div>
              ))}
            </div>
            <div style={{ background: "var(--nk-bg-canvas)" }}>
              {after.split("\n").map((line, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "nk-diff-row",
                    before.split("\n")[idx] !== line ? "nk-diff-row--add" : "nk-diff-row--ctx"
                  )}
                  style={{ gridTemplateColumns: "40px 1fr" }}
                >
                  <span className="nk-diff-ln">{idx + 1}</span>
                  <span style={{ padding: "0 0.65rem", whiteSpace: "pre" }}>{line}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Panel>
  );
};
