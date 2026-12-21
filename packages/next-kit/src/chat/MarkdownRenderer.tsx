import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "../utils/cn";
import { tokenizeLine } from "../utils/highlight";

export interface MarkdownRendererProps {
  content: string;
  streaming?: boolean;
  className?: string;
  onInsertCode?: (code: string, language: string) => void;
}

interface ParsedBlock {
  kind: "code" | "heading" | "list" | "paragraph";
  content: string;
  language?: string;
  items?: string[];
  level?: number;
}

function parseBlocks(markdown: string): ParsedBlock[] {
  const blocks: ParsedBlock[] = [];
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      const language = line.trim().slice(3).trim() || "tsx";
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ kind: "code", language, content: codeLines.join("\n") });
      continue;
    }

    if (/^#{1,3}\s+/.test(line)) {
      const level = line.match(/^#+/)?.[0].length ?? 3;
      blocks.push({ kind: "heading", level, content: line.replace(/^#+\s+/, "") });
      i++;
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ""));
        i++;
      }
      blocks.push({ kind: "list", content: "", items });
      continue;
    }

    if (line.trim() === "") {
      i++;
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("```") &&
      !/^#{1,3}\s+/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i])
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    blocks.push({ kind: "paragraph", content: paraLines.join(" ") });
  }

  return blocks;
}

function renderInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) {
      parts.push(text.slice(last, match.index));
    }
    const token = match[0];
    if (token.startsWith("`")) {
      parts.push(<code key={key++}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("**")) {
      parts.push(<strong key={key++} style={{ color: "var(--nk-text-primary)" }}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("*")) {
      parts.push(<em key={key++}>{token.slice(1, -1)}</em>);
    }
    last = regex.lastIndex;
  }

  if (last < text.length) {
    parts.push(text.slice(last));
  }
  return parts;
}

const CodeFence: React.FC<{
  code: string;
  language: string;
  onInsertCode?: (code: string, language: string) => void;
}> = ({ code, language, onInsertCode }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const lines = code.split("\n");

  return (
    <div className="nk-codeblock">
      <div className="nk-codeblock-head">
        <span>{language}</span>
        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
          {onInsertCode && (
            <button
              type="button"
              className="nk-btn nk-btn--sm"
              onClick={() => onInsertCode(code, language)}
            >
              Insert
            </button>
          )}
          <button
            type="button"
            className="nk-icon-btn"
            aria-label="Copy code"
            onClick={handleCopy}
          >
            {copied ? <Check size={14} color="var(--nk-status-success)" /> : <Copy size={14} />}
          </button>
        </div>
      </div>
      <pre>
        <code className="nk-codeblock-code">
          {lines.map((line, lineIdx) => (
            <div key={lineIdx}>
              {tokenizeLine(line).map((tok, tokIdx) => (
                <span key={tokIdx} className={`nk-syn-${tok.type}`}>
                  {tok.value}
                </span>
              ))}
              {line.length === 0 ? " " : null}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
};

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  content,
  streaming = false,
  className,
  onInsertCode,
}) => {
  const blocks = parseBlocks(content);

  return (
    <div className={cn("nk-md", className)}>
      {blocks.map((block, idx) => {
        const isLast = idx === blocks.length - 1;
        if (block.kind === "code") {
          return (
            <CodeFence
              key={idx}
              code={block.content}
              language={block.language ?? "tsx"}
              onInsertCode={onInsertCode}
            />
          );
        }
        if (block.kind === "heading") {
          return (
            <h3 key={idx}>
              {renderInline(block.content)}
              {streaming && isLast && <span className="nk-stream-cursor" aria-hidden="true" />}
            </h3>
          );
        }
        if (block.kind === "list") {
          return (
            <ul key={idx}>
              {block.items?.map((item, j) => (
                <li key={j}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={idx}>
            {renderInline(block.content)}
            {streaming && isLast && <span className="nk-stream-cursor" aria-hidden="true" />}
          </p>
        );
      })}
    </div>
  );
};
