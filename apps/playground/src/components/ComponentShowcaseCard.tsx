import React, { useState } from "react";
import { Check, Code2, Copy, Eye } from "lucide-react";
import { tokenizeLine } from "@nexteraa/next-kit";

export interface ComponentShowcaseCardProps {
  name: string;
  category: string;
  importPath: string;
  description: string;
  code: string;
  wide?: boolean;
  children: React.ReactNode;
}

export const ComponentShowcaseCard: React.FC<ComponentShowcaseCardProps> = ({
  name,
  category,
  importPath,
  description,
  code,
  wide = false,
  children,
}) => {
  const [view, setView] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <article className={`pg-doc-card ${wide ? "pg-doc-card--wide" : ""}`}>
      <header className="pg-doc-card-head">
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
            <h3 className="pg-doc-card-title">{name}</h3>
            <span className="pg-doc-pill">{category}</span>
            <code className="pg-doc-import">{importPath}</code>
          </div>
          <p className="pg-doc-card-desc">{description}</p>
        </div>

        <div className="pg-doc-actions">
          <div className="nk-seg" role="tablist" aria-label={`${name} view`}>
            <button
              type="button"
              role="tab"
              aria-selected={view === "preview"}
              className={`nk-seg-btn ${view === "preview" ? "nk-seg-btn--active" : ""}`}
              onClick={() => setView("preview")}
            >
              <Eye size={12} /> Preview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === "code"}
              className={`nk-seg-btn ${view === "code" ? "nk-seg-btn--active" : ""}`}
              onClick={() => setView("code")}
            >
              <Code2 size={12} /> Code
            </button>
          </div>

          <button
            type="button"
            className="nk-icon-btn"
            onClick={handleCopy}
            aria-label={`Copy ${name} code`}
            title="Copy code"
          >
            {copied ? <Check size={14} color="var(--nk-status-success)" /> : <Copy size={14} />}
          </button>
        </div>
      </header>

      {view === "preview" ? (
        <div className={`pg-doc-stage ${wide ? "pg-doc-stage--stretch" : ""}`}>
          {children}
        </div>
      ) : (
        <pre className="pg-doc-code">
          <code>
            {code.split("\n").map((line, i) => (
              <div key={i}>
                {tokenizeLine(line).map((tok, j) => (
                  <span key={j} className={`nk-syn-${tok.type}`}>
                    {tok.value}
                  </span>
                ))}
                {line.length === 0 ? " " : null}
              </div>
            ))}
          </code>
        </pre>
      )}
    </article>
  );
};
