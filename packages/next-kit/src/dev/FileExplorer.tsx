import React, { useMemo, useState } from "react";
import { ChevronDown, ChevronRight, FileCode2, FileJson, FileText, Folder, FolderOpen, Search } from "lucide-react";
import { Panel } from "../primitives/Panel";
import { cn } from "../utils/cn";

export interface FileNode {
  id: string;
  name: string;
  path: string;
  kind: "file" | "folder";
  gitStatus?: "M" | "A" | "U";
  children?: FileNode[];
}

export interface FileExplorerProps {
  title?: string;
  nodes: FileNode[];
  activePath?: string;
  onSelectFile?: (node: FileNode) => void;
  searchable?: boolean;
  className?: string;
}

function getFileIcon(name: string) {
  if (name.endsWith(".json") || name.endsWith(".yml")) return <FileJson size={14} color="var(--nk-status-warning)" />;
  if (name.endsWith(".md")) return <FileText size={14} color="var(--nk-status-info)" />;
  return <FileCode2 size={14} color="var(--nk-text-muted)" />;
}

function filterTree(nodes: FileNode[], query: string): FileNode[] {
  if (!query) return nodes;
  const q = query.toLowerCase();
  const out: FileNode[] = [];
  for (const node of nodes) {
    if (node.kind === "folder") {
      const children = filterTree(node.children ?? [], query);
      if (children.length > 0 || node.name.toLowerCase().includes(q)) {
        out.push({ ...node, children });
      }
    } else if (node.name.toLowerCase().includes(q) || node.path.toLowerCase().includes(q)) {
      out.push(node);
    }
  }
  return out;
}

export const FileExplorer: React.FC<FileExplorerProps> = ({
  title = "Project Explorer",
  nodes,
  activePath,
  onSelectFile,
  searchable = true,
  className,
}) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    "my-nextdive-app": true,
    src: true,
    "src/components": true,
    app: true,
  });
  const [query, setQuery] = useState("");

  const visibleNodes = useMemo(() => filterTree(nodes, query.trim()), [nodes, query]);

  const toggleFolder = (path: string) => {
    setExpanded((prev) => ({ ...prev, [path]: !prev[path] }));
  };

  const renderNode = (node: FileNode, depth: number) => {
    const isFolder = node.kind === "folder";
    const isOpen = query.trim().length > 0 || !!expanded[node.path];
    const isActive = !isFolder && node.path === activePath;

    return (
      <div key={node.id}>
        <button
          type="button"
          className={cn("nk-tree-row", isActive && "nk-tree-row--active")}
          style={{ paddingLeft: `${0.5 + depth * 0.9}rem` }}
          onClick={() => (isFolder ? toggleFolder(node.path) : onSelectFile?.(node))}
        >
          {isFolder ? (
            <>
              {isOpen ? <ChevronDown size={13} color="var(--nk-text-muted)" /> : <ChevronRight size={13} color="var(--nk-text-muted)" />}
              {isOpen ? <FolderOpen size={14} color="var(--nk-accent-bright)" /> : <Folder size={14} color="var(--nk-accent-bright)" />}
            </>
          ) : (
            <>
              <span style={{ width: 13, flexShrink: 0 }} />
              {getFileIcon(node.name)}
            </>
          )}
          <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {node.name}
          </span>
          {node.gitStatus && (
            <span
              style={{
                fontFamily: "var(--nk-font-mono)",
                fontSize: "0.7rem",
                fontWeight: 600,
                color:
                  node.gitStatus === "M"
                    ? "var(--nk-status-warning)"
                    : "var(--nk-status-success)",
              }}
            >
              {node.gitStatus}
            </span>
          )}
        </button>

        {isFolder && isOpen && node.children?.map((child) => renderNode(child, depth + 1))}
      </div>
    );
  };

  return (
    <Panel padding="none" className={cn("nk-explorer", className)}>
      <div className="nk-dev-header">
        <span style={{ fontWeight: 600, color: "var(--nk-text-primary)" }}>{title}</span>
        <span style={{ fontSize: "0.72rem", color: "var(--nk-text-muted)" }}>workspace</span>
      </div>
      {searchable && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.4rem",
            padding: "0.45rem 0.65rem",
            borderBottom: "1px solid var(--nk-border-subtle)",
          }}
        >
          <Search size={13} color="var(--nk-text-muted)" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter files..."
            aria-label="Filter files"
            className="nk-input"
            style={{
              flex: 1,
              background: "transparent",
              border: 0,
              color: "var(--nk-text-primary)",
              fontSize: "0.76rem",
              outline: "none",
            }}
          />
        </div>
      )}
      <div className="nk-tree" role="tree" aria-label={title}>
        {visibleNodes.length === 0 ? (
          <div style={{ padding: "1rem 0.6rem", fontSize: "0.78rem", color: "var(--nk-text-muted)", textAlign: "center" }}>
            No matching files
          </div>
        ) : (
          visibleNodes.map((n) => renderNode(n, 0))
        )}
      </div>
    </Panel>
  );
};
