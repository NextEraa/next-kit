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

export interface DiffLine {
  kind: "ctx" | "add" | "del";
  oldLine?: number;
  newLine?: number;
  text: string;
}

export interface SplitDiffRow {
  left: { lineNumber?: number; kind: "ctx" | "del" | "empty"; text: string };
  right: { lineNumber?: number; kind: "ctx" | "add" | "empty"; text: string };
}

/**
 * Computes an exact LCS-based line diff so inserting or removing lines does not
 * misalign and mark every subsequent unchanged line as modified.
 */
export function computeLineDiff(before: string, after: string): DiffLine[] {
  const a = before.length === 0 ? [] : before.split("\n");
  const b = after.length === 0 ? [] : after.split("\n");
  const n = a.length;
  const m = b.length;

  // DP table for LCS lengths from suffixes
  const dp: Uint32Array[] = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    const row = dp[i];
    const nextRow = dp[i + 1];
    for (let j = m - 1; j >= 0; j--) {
      if (a[i] === b[j]) {
        row[j] = nextRow[j + 1] + 1;
      } else {
        row[j] = nextRow[j] >= row[j + 1] ? nextRow[j] : row[j + 1];
      }
    }
  }

  const result: DiffLine[] = [];
  let i = 0;
  let j = 0;
  let oldLn = 1;
  let newLn = 1;

  while (i < n && j < m) {
    if (a[i] === b[j]) {
      result.push({ kind: "ctx", oldLine: oldLn++, newLine: newLn++, text: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      result.push({ kind: "del", oldLine: oldLn++, text: a[i] });
      i++;
    } else {
      result.push({ kind: "add", newLine: newLn++, text: b[j] });
      j++;
    }
  }
  while (i < n) {
    result.push({ kind: "del", oldLine: oldLn++, text: a[i++] });
  }
  while (j < m) {
    result.push({ kind: "add", newLine: newLn++, text: b[j++] });
  }
  return result;
}

export function buildSplitRows(diffLines: DiffLine[]): SplitDiffRow[] {
  const rows: SplitDiffRow[] = [];
  let idx = 0;

  while (idx < diffLines.length) {
    const cur = diffLines[idx];
    if (cur.kind === "ctx") {
      rows.push({
        left: { lineNumber: cur.oldLine, kind: "ctx", text: cur.text },
        right: { lineNumber: cur.newLine, kind: "ctx", text: cur.text },
      });
      idx++;
      continue;
    }

    const dels: DiffLine[] = [];
    const adds: DiffLine[] = [];
    while (idx < diffLines.length && diffLines[idx].kind !== "ctx") {
      if (diffLines[idx].kind === "del") dels.push(diffLines[idx]);
      else adds.push(diffLines[idx]);
      idx++;
    }

    const pairCount = Math.max(dels.length, adds.length);
    for (let k = 0; k < pairCount; k++) {
      const d = dels[k];
      const a = adds[k];
      rows.push({
        left: d
          ? { lineNumber: d.oldLine, kind: "del", text: d.text }
          : { kind: "empty", text: "" },
        right: a
          ? { lineNumber: a.newLine, kind: "add", text: a.text }
          : { kind: "empty", text: "" },
      });
    }
  }

  return rows;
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
  const diffLines = useMemo(() => computeLineDiff(before, after), [before, after]);
  const splitRows = useMemo(() => buildSplitRows(diffLines), [diffLines]);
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
              {splitRows.map((row, idx) => (
                <div
                  key={`l-${idx}`}
                  data-diff-side="left"
                  data-diff-kind={row.left.kind}
                  className={cn(
                    "nk-diff-row",
                    row.left.kind === "del" ? "nk-diff-row--del" : "nk-diff-row--ctx"
                  )}
                  style={{ gridTemplateColumns: "40px 1fr" }}
                >
                  <span className="nk-diff-ln">{row.left.lineNumber ?? ""}</span>
                  <span style={{ padding: "0 0.65rem", whiteSpace: "pre" }}>{row.left.text}</span>
                </div>
              ))}
            </div>
            <div style={{ background: "var(--nk-bg-canvas)" }}>
              {splitRows.map((row, idx) => (
                <div
                  key={`r-${idx}`}
                  data-diff-side="right"
                  data-diff-kind={row.right.kind}
                  className={cn(
                    "nk-diff-row",
                    row.right.kind === "add" ? "nk-diff-row--add" : "nk-diff-row--ctx"
                  )}
                  style={{ gridTemplateColumns: "40px 1fr" }}
                >
                  <span className="nk-diff-ln">{row.right.lineNumber ?? ""}</span>
                  <span style={{ padding: "0 0.65rem", whiteSpace: "pre" }}>{row.right.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Panel>
  );
};
