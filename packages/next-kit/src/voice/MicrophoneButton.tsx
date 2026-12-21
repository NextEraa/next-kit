import React from "react";
import { Loader2, Mic, MicOff, Volume2 } from "lucide-react";
import { cn } from "../utils/cn";
import type { VoiceState } from "./useVoiceEngine";

export interface MicrophoneButtonProps {
  state: VoiceState;
  /** Normalized 0..1 live audio level */
  level?: number;
  muted?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
}

export const MicrophoneButton: React.FC<MicrophoneButtonProps> = ({
  state,
  level = 0,
  muted = false,
  onClick,
  ariaLabel = "Toggle microphone",
  className,
}) => {
  const innerScale = 1 + level * 0.35;
  const outerScale = 1 + level * 0.6;
  const ringOpacity = state === "idle" ? 0.2 : Math.min(0.95, 0.3 + level * 0.7);

  return (
    <div className={cn("nk-mic-wrap", className)}>
      <span
        className="nk-mic-ring"
        aria-hidden="true"
        style={{
          transform: `scale(${innerScale.toFixed(3)})`,
          opacity: ringOpacity,
        }}
      />
      <span
        className="nk-mic-ring nk-mic-ring--outer"
        aria-hidden="true"
        style={{
          transform: `scale(${outerScale.toFixed(3)})`,
          opacity: ringOpacity * 0.7,
        }}
      />
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        aria-pressed={state === "listening"}
        className={cn("nk-mic-btn", `nk-mic-btn--${state}`)}
      >
        {muted ? (
          <MicOff size={26} />
        ) : state === "thinking" ? (
          <Loader2 size={26} className="nk-spin" />
        ) : state === "speaking" ? (
          <Volume2 size={26} />
        ) : (
          <Mic size={26} />
        )}
      </button>
    </div>
  );
};
