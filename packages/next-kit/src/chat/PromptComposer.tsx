import React, { useState } from "react";
import { Mic, Send, Sparkles, Square } from "lucide-react";
import { cn } from "../utils/cn";

export interface PromptChip {
  label: string;
  prompt: string;
}

export interface PromptComposerProps {
  placeholder?: string;
  chips?: PromptChip[];
  isGenerating?: boolean;
  onSend: (prompt: string) => void;
  onStop?: () => void;
  onVoiceClick?: () => void;
  className?: string;
}

export const PromptComposer: React.FC<PromptComposerProps> = ({
  placeholder = "Ask NextEraa anything...",
  chips,
  isGenerating = false,
  onSend,
  onStop,
  onVoiceClick,
  className,
}) => {
  const [value, setValue] = useState("");

  const submit = (text = value) => {
    const trimmed = text.trim();
    if (!trimmed || isGenerating) return;
    onSend(trimmed);
    setValue("");
  };

  return (
    <div className={cn("nk-composer-wrap", className)}>
      <div className="nk-composer">
        <div className="nk-composer-row">
          <Sparkles size={16} color="var(--nk-accent-bright)" style={{ marginBottom: "4px", flexShrink: 0 }} />
          <textarea
            rows={1}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            placeholder={placeholder}
            aria-label={placeholder}
          />
          {onVoiceClick && (
            <button
              type="button"
              className="nk-icon-btn"
              onClick={onVoiceClick}
              aria-label="Open voice input"
              title="Voice input"
            >
              <Mic size={16} />
            </button>
          )}
          {isGenerating && onStop ? (
            <button
              type="button"
              className="nk-btn nk-btn--danger nk-btn--sm"
              onClick={onStop}
              aria-label="Stop generation"
            >
              <Square size={12} fill="currentColor" />
              Stop
            </button>
          ) : (
            <button
              type="button"
              className="nk-btn nk-btn--primary nk-btn--sm"
              onClick={() => submit()}
              disabled={!value.trim()}
              aria-label="Send message"
            >
              <Send size={13} />
            </button>
          )}
        </div>

        {chips && chips.length > 0 && (
          <div className="nk-composer-chips">
            {chips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                className="nk-chip"
                onClick={() => submit(chip.prompt)}
                disabled={isGenerating}
              >
                {chip.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
