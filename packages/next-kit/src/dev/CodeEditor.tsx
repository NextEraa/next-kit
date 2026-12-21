import React, { useState } from "react";
import { Check, Code2, Copy, RotateCcw } from "lucide-react";
import { Panel } from "../primitives/Panel";
import { cn } from "../utils/cn";
import { tokenizeLine } from "../utils/highlight";

export interface EditorFileTab {
  path: string;
  name: string;
  language: string;
  content: string;
}

export interface CodeEditorProps {
  files: EditorFileTab[];
  activePath: string;
  onSelectTab: (path: string) => void;
  onChangeContent?: (path: string, nextContent: string) => void;
  onResetFile?: (path: string) => void;
  readOnly?: boolean;
  className?: string;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  files,
  activePath,
  onSelectTab,
  onChangeContent,
  onResetFile,
  readOnly = false,
  className,
}) => {
  const [copied, setCopied] = useState(false);
  const [cursor, setCursor] = useState({ line: 1, col: 1 });

  const activeFile = files.find((f) => f.path === activePath) ?? files[0];
  const lines = (activeFile?.content ?? "").split("\n");

  const handleCopy = () => {
    if (!activeFile) return;
    navigator.clipboard?.writeText(activeFile.content).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const updateCursor = (el: HTMLTextAreaElement) => {
    const upto = el.value.slice(0, el.selectionStart);
    const split = upto.split("\n");
    setCursor({ line: split.length, col: split[split.length - 1].length + 1 });
  };

  return (
    <Panel padding="none" className={cn("nk-editor", className)}>
      <div className="nk-tabs" role="tablist" aria-label="Open files">
        {files.map((file) => {
          const active = file.path === activeFile?.path;
          return (
            <button
              key={file.path}
              type="button"
              role="tab"
              aria-selected={active}
              className={cn("nk-tab", active && "nk-tab--active")}
              onClick={() => onSelectTab(file.path)}
            >
              <Code2 size={13} color={active ? "var(--nk-accent-bright)" : "var(--nk-text-muted)"} />
              <span>{file.name}</span>
            </button>
          );
        })}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "0.25rem", paddingBottom: "0.25rem" }}>
          {onResetFile && activeFile && (
            <button
              type="button"
              className="nk-icon-btn"
              onClick={() => onResetFile(activeFile.path)}
              aria-label="Reset file"
              title="Reset file"
            >
              <RotateCcw size={13} />
            </button>
          )}
          <button
            type="button"
            className="nk-icon-btn"
            onClick={handleCopy}
            aria-label="Copy file content"
            title="Copy code"
          >
            {copied ? <Check size={13} color="var(--nk-status-success)" /> : <Copy size={13} />}
          </button>
        </div>
      </div>

      <div className="nk-editor-body">
        <div className="nk-gutter" aria-hidden="true">
          {lines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <div className="nk-editor-code-wrap">
          <pre className="nk-editor-highlight" aria-hidden="true">
            {lines.map((line, i) => (
              <div key={i}>
                {tokenizeLine(line).map((tok, j) => (
                  <span key={j} className={`nk-syn-${tok.type}`}>
                    {tok.value}
                  </span>
                ))}
                {line.length === 0 ? " " : null}
              </div>
            ))}
          </pre>
          {activeFile && (
            <textarea
              className="nk-editor-textarea"
              value={activeFile.content}
              readOnly={readOnly}
              spellCheck={false}
              aria-label={`Code editor for ${activeFile.name}`}
              onChange={(e) => {
                onChangeContent?.(activeFile.path, e.target.value);
                updateCursor(e.target);
              }}
              onClick={(e) => updateCursor(e.currentTarget)}
              onKeyUp={(e) => updateCursor(e.currentTarget)}
            />
          )}
        </div>
      </div>

      <div
        className="nk-dev-header"
        style={{ borderTop: "1px solid var(--nk-border-subtle)", borderBottom: 0, fontSize: "0.72rem", color: "var(--nk-text-muted)" }}
      >
        <span>{activeFile?.path ?? "No file selected"}</span>
        <span style={{ display: "inline-flex", gap: "0.85rem", fontFamily: "var(--nk-font-mono)" }}>
          <span>Ln {cursor.line}, Col {cursor.col}</span>
          <span>{activeFile?.language.toUpperCase() ?? "TXT"}</span>
          <span>UTF-8</span>
        </span>
      </div>
    </Panel>
  );
};
