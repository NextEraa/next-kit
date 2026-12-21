import React from "react";
import { AudioLines, BrainCircuit, Mic, Volume2 } from "lucide-react";
import { Badge, type BadgeTone } from "../primitives/Badge";
import type { VoiceState } from "./useVoiceEngine";

export interface VoiceStateBadgeProps {
  state: VoiceState;
  liveMic?: boolean;
  className?: string;
}

const CONFIG: Record<VoiceState, { label: string; tone: BadgeTone; pulse: boolean }> = {
  idle: { label: "Voice Ready", tone: "neutral", pulse: false },
  listening: { label: "Listening...", tone: "success", pulse: true },
  thinking: { label: "Thinking...", tone: "accent", pulse: true },
  speaking: { label: "Speaking...", tone: "info", pulse: true },
};

export const VoiceStateBadge: React.FC<VoiceStateBadgeProps> = ({
  state,
  liveMic = false,
  className,
}) => {
  const cfg = CONFIG[state];
  const Icon =
    state === "listening"
      ? Mic
      : state === "thinking"
        ? BrainCircuit
        : state === "speaking"
          ? Volume2
          : AudioLines;

  return (
    <Badge tone={cfg.tone} dot pulse={cfg.pulse} className={className}>
      <Icon size={13} />
      <span>{liveMic && state === "listening" ? "Listening (Live Mic)" : cfg.label}</span>
    </Badge>
  );
};
