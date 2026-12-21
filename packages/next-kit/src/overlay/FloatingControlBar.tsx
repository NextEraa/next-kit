import React, { useState } from "react";
import {
  Eye,
  Keyboard,
  Mic,
  MousePointer2,
  Pause,
  Play,
  Send,
  Square,
} from "lucide-react";
import { cn } from "../utils/cn";
import type { VoiceState } from "../voice/useVoiceEngine";

export type AssistantMode = "guide" | "act";

export interface FloatingControlBarProps {
  state: VoiceState;
  mode: AssistantMode;
  onModeChange?: (mode: AssistantMode) => void;
  bands?: number[];
  paused?: boolean;
  onTogglePause?: () => void;
  onStop?: () => void;
  onToggleMic?: () => void;
  onSendText?: (text: string) => void;
  shortcutHint?: string;
  className?: string;
}

/**
 * Top-center floating desktop command & session bar (inspired by Skydive).
 * Combines Voice/Text dual input, Guide vs Act mode switch, compact mini waveform,
 * and instant Pause / Stop interruption controls.
 */
export const FloatingControlBar: React.FC<FloatingControlBarProps> = ({
  state,
  mode,
  onModeChange,
  bands = [0.2, 0.45, 0.7, 0.5, 0.3, 0.6, 0.4],
  paused = false,
  onTogglePause,
  onStop,
  onToggleMic,
  onSendText,
  shortcutHint = "Ctrl + Space",
  className,
}) => {
  const [inputMode, setInputMode] = useState<"voice" | "text">("voice");
  const [draft, setDraft] = useState("");

  const miniBars = Array.from({ length: 7 }, (_, i) => {
    const idx = Math.floor((i / 7) * bands.length);
    return Math.max(0.18, Math.min(1, bands[idx] ?? 0.2));
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onSendText?.(draft.trim());
    setDraft("");
  };

  return (
    <div
      className={cn("nk-root nk-float-bar", className)}
      role="toolbar"
      aria-label="Desktop assistant control bar"
    >
      {/* Mode Switch: Guide (Annotations) vs Act (Autonomous Cursor) */}
      <div className="nk-seg" role="group" aria-label="Assistant mode">
        <button
          type="button"
          className={cn("nk-seg-btn", mode === "guide" && "nk-seg-btn--active")}
          onClick={() => onModeChange?.("guide")}
        >
          <Eye size={13} />
          <span>Guide</span>
        </button>
        <button
          type="button"
          className={cn("nk-seg-btn", mode === "act" && "nk-seg-btn--active")}
          onClick={() => onModeChange?.("act")}
        >
          <MousePointer2 size={13} />
          <span>Act</span>
        </button>
      </div>

      <span className="nk-float-sep" aria-hidden="true" />

      {/* Center: Live Mini Waveform OR Inline Steering Text Input */}
      {inputMode === "voice" ? (
        <button
          type="button"
          className="nk-mini-wave-btn"
          onClick={onToggleMic}
          aria-label="Toggle voice listening"
        >
          <Mic size={14} />
          <span className="nk-mini-wave" aria-hidden="true">
            {miniBars.map((val, idx) => (
              <span
                key={idx}
                className="nk-mini-wave-bar"
                style={{ height: `${Math.round(4 + val * 14)}px` }}
              />
            ))}
          </span>
          <span style={{ fontSize: "0.78rem", fontWeight: 500 }}>
            {paused
              ? "Paused"
              : state === "listening"
                ? "Listening..."
                : state === "thinking"
                  ? "Thinking..."
                  : state === "speaking"
                    ? "Speaking..."
                    : "Talk or steer"}
          </span>
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="nk-float-form">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type to steer mid-action..."
            aria-label="Steer assistant with text"
            className="nk-float-input"
          />
          <button
            type="submit"
            className="nk-icon-btn"
            disabled={!draft.trim()}
            aria-label="Send steering instruction"
          >
            <Send size={13} />
          </button>
        </form>
      )}

      <span className="nk-float-sep" aria-hidden="true" />

      {/* Right Controls: Voice/Text switch, Pause, Stop, Shortcut */}
      <div style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
        <button
          type="button"
          className={cn("nk-icon-btn", inputMode === "text" && "nk-icon-btn--active")}
          onClick={() => setInputMode((m) => (m === "voice" ? "text" : "voice"))}
          aria-label={inputMode === "voice" ? "Switch to text input" : "Switch to voice input"}
          title={inputMode === "voice" ? "Type to steer" : "Switch to voice"}
        >
          {inputMode === "voice" ? <Keyboard size={14} /> : <Mic size={14} />}
        </button>

        {onTogglePause && (
          <button
            type="button"
            className="nk-icon-btn"
            onClick={onTogglePause}
            aria-label={paused ? "Resume session" : "Pause session"}
            title={paused ? "Resume" : "Pause"}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        )}

        {onStop && (
          <button
            type="button"
            className="nk-desk-pill-btn"
            onClick={onStop}
            aria-label="Stop session"
            title="Stop"
          >
            <Square size={10} fill="currentColor" />
          </button>
        )}

        {shortcutHint && <kbd className="nk-kbd">{shortcutHint}</kbd>}
      </div>
    </div>
  );
};
