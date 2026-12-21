import React from "react";
import { Gauge, Mic, Square } from "lucide-react";
import { cn } from "../utils/cn";
import { VoiceAvatar } from "./VoiceAvatar";
import type { VoiceState } from "./useVoiceEngine";

export interface DesktopAssistantWidgetProps {
  state: VoiceState;
  /** Custom status text override (e.g. "Connecting...", "Listening...") */
  statusText?: string;
  /** Normalized 0..1 live audio level */
  level?: number;
  /** Optional footer pill text (e.g. "Weekly limit · 88% left") */
  metaLabel?: string;
  /** Optional theme override for standalone embedding ("light" | "dark") */
  theme?: "light" | "dark";
  /** Brand orb logo image URL (uses real translucent orb artwork intact) */
  logoSrc?: string;
  onToggle?: () => void;
  className?: string;
}

const DEFAULT_STATUS: Record<VoiceState, string> = {
  idle: "Ready to talk",
  listening: "Listening...",
  thinking: "Connecting...",
  speaking: "Speaking...",
};

/**
 * Floating desktop voice assistant overlay widget with an audio-reactive frosted
 * cloud orb, compact status pill + stop/mic button, and optional usage pill.
 */
export const DesktopAssistantWidget: React.FC<DesktopAssistantWidgetProps> = ({
  state,
  statusText,
  level = 0,
  metaLabel = "Weekly limit · 88% left",
  theme,
  logoSrc,
  onToggle,
  className,
}) => {
  const isActive = state !== "idle";
  const label = statusText ?? DEFAULT_STATUS[state];

  return (
    <div
      data-nk-theme={theme}
      className={cn("nk-root nk-desk-widget", className)}
      role="region"
      aria-label="Desktop voice assistant"
    >
      <div className="nk-desk-orb-wrap">
        <VoiceAvatar
          state={state}
          level={level}
          size={118}
          logoSrc={logoSrc}
          variant="cloud"
          glyph="pointer"
          onClick={onToggle}
        />
      </div>

      <div className="nk-desk-pill">
        <span>{label}</span>
        <button
          type="button"
          className="nk-desk-pill-btn"
          onClick={onToggle}
          aria-label={isActive ? "Stop assistant" : "Start listening"}
        >
          {isActive ? <Square size={11} fill="currentColor" /> : <Mic size={13} />}
        </button>
      </div>

      {metaLabel && (
        <div className="nk-desk-meta-pill">
          <Gauge size={14} color="var(--nk-text-muted)" />
          <span>{metaLabel}</span>
        </div>
      )}
    </div>
  );
};
