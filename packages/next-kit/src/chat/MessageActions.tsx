import React, { useState } from "react";
import { Check, Copy, RefreshCw, ThumbsDown, ThumbsUp } from "lucide-react";
import { cn } from "../utils/cn";

export interface MessageActionsProps {
  textToCopy: string;
  onRegenerate?: () => void;
  onFeedback?: (rating: "up" | "down") => void;
  className?: string;
}

export const MessageActions: React.FC<MessageActionsProps> = ({
  textToCopy,
  onRegenerate,
  onFeedback,
  className,
}) => {
  const [copied, setCopied] = useState(false);
  const [rating, setRating] = useState<"up" | "down" | null>(null);

  const handleCopy = () => {
    navigator.clipboard?.writeText(textToCopy).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const handleRate = (next: "up" | "down") => {
    setRating(next);
    onFeedback?.(next);
  };

  return (
    <div className={cn("nk-msg-actions", className)} role="toolbar" aria-label="Message actions">
      <button type="button" className="nk-icon-btn" onClick={handleCopy} aria-label="Copy message" title="Copy">
        {copied ? <Check size={14} color="var(--nk-status-success)" /> : <Copy size={14} />}
      </button>
      {onRegenerate && (
        <button type="button" className="nk-icon-btn" onClick={onRegenerate} aria-label="Regenerate response" title="Regenerate">
          <RefreshCw size={14} />
        </button>
      )}
      <button
        type="button"
        className={cn("nk-icon-btn", rating === "up" && "nk-icon-btn--active")}
        onClick={() => handleRate("up")}
        aria-label="Helpful response"
        title="Helpful"
      >
        <ThumbsUp size={14} />
      </button>
      <button
        type="button"
        className={cn("nk-icon-btn", rating === "down" && "nk-icon-btn--active")}
        onClick={() => handleRate("down")}
        aria-label="Unhelpful response"
        title="Needs improvement"
      >
        <ThumbsDown size={14} />
      </button>
    </div>
  );
};
