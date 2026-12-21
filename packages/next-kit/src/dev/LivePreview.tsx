import React, { useState } from "react";
import { Monitor, RefreshCw, Smartphone, Tablet } from "lucide-react";
import { Panel } from "../primitives/Panel";
import { cn } from "../utils/cn";

export interface LivePreviewProps {
  title?: string;
  url?: string;
  html: string;
  height?: number;
  className?: string;
}

type ViewportMode = "desktop" | "tablet" | "mobile";

const WIDTHS: Record<ViewportMode, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "375px",
};

export const LivePreview: React.FC<LivePreviewProps> = ({
  title = "Live Preview",
  url = "http://localhost:3000/preview",
  html,
  height = 320,
  className,
}) => {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [nonce, setNonce] = useState(0);

  return (
    <Panel padding="none" className={cn("nk-preview", className)}>
      <div className="nk-dev-header" style={{ flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{ display: "inline-flex", gap: "5px" }} aria-hidden="true">
            <span style={{ width: 9, height: 9, borderRadius: 99, background: "#fb7185" }} />
            <span style={{ width: 9, height: 9, borderRadius: 99, background: "#fbbf24" }} />
            <span style={{ width: 9, height: 9, borderRadius: 99, background: "#34d399" }} />
          </span>
          <span
            style={{
              padding: "0.2rem 0.65rem",
              borderRadius: "var(--nk-radius-full)",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid var(--nk-border-subtle)",
              fontFamily: "var(--nk-font-mono)",
              fontSize: "0.72rem",
              color: "var(--nk-text-muted)",
            }}
          >
            {url}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
          <button
            type="button"
            className={cn("nk-icon-btn", viewport === "desktop" && "nk-icon-btn--active")}
            onClick={() => setViewport("desktop")}
            aria-label="Desktop viewport"
            title="Desktop"
          >
            <Monitor size={14} />
          </button>
          <button
            type="button"
            className={cn("nk-icon-btn", viewport === "tablet" && "nk-icon-btn--active")}
            onClick={() => setViewport("tablet")}
            aria-label="Tablet viewport"
            title="Tablet"
          >
            <Tablet size={14} />
          </button>
          <button
            type="button"
            className={cn("nk-icon-btn", viewport === "mobile" && "nk-icon-btn--active")}
            onClick={() => setViewport("mobile")}
            aria-label="Mobile viewport"
            title="Mobile"
          >
            <Smartphone size={14} />
          </button>
          <button
            type="button"
            className="nk-icon-btn"
            onClick={() => setNonce((n) => n + 1)}
            aria-label="Reload preview"
            title="Reload"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          background: "var(--nk-bg-code)",
          padding: viewport === "desktop" ? 0 : "0.75rem",
        }}
      >
        <iframe
          key={nonce}
          title={title}
          srcDoc={html}
          sandbox="allow-scripts"
          style={{
            width: WIDTHS[viewport],
            maxWidth: "100%",
            height,
            border: viewport === "desktop" ? 0 : "1px solid var(--nk-border-default)",
            borderRadius: viewport === "desktop" ? 0 : "var(--nk-radius-md)",
            background: "var(--nk-bg-base)",
            transition: "width 220ms ease",
          }}
        />
      </div>
    </Panel>
  );
};
