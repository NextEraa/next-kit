import React from "react";
import { Loader2, Mic, Volume2 } from "lucide-react";
import { cn } from "../utils/cn";
import type { VoiceState } from "./useVoiceEngine";

export interface VoiceStateBadgeProps {
  state: VoiceState;
  liveMic?: boolean;
  className?: string;
}

export const VoiceStateBadge: React.FC<VoiceStateBadgeProps> = ({
  state,
  liveMic = false,
  className,
}) => {
  const label =
    state === "listening"
      ? liveMic
        ? "Listening (Live Mic)"
        : "Listening..."
      : state === "thinking"
        ? "Thinking..."
        : state === "speaking"
          ? "Speaking..."
          : "Voice Ready";

  return (
    <span className={cn("nk-status-pill", `nk-status-pill--voice-${state}`, className)}>
      <span className="nk-status-pill-indicator" aria-hidden="true">
        {state === "listening" ? (
          <Mic size={12} />
        ) : state === "thinking" ? (
          <Loader2 size={12} className="nk-spin" />
        ) : state === "speaking" ? (
          <Volume2 size={12} />
        ) : (
          <span className="nk-dot" />
        )}
      </span>
      <span>{label}</span>
    </span>
  );
};
