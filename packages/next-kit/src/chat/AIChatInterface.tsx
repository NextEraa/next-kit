import React, { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";
import { Badge } from "../primitives/Badge";
import { Panel } from "../primitives/Panel";
import { cn } from "../utils/cn";
import { ChatMessage, type ChatMessageData } from "./ChatMessage";
import { PromptComposer, type PromptChip } from "./PromptComposer";

export interface AIChatInterfaceProps {
  title?: string;
  modelLabel?: string;
  messages: ChatMessageData[];
  chips?: PromptChip[];
  isGenerating?: boolean;
  onSend: (prompt: string) => void;
  onStop?: () => void;
  onRegenerate?: (id: string) => void;
  onInsertCode?: (code: string, language: string) => void;
  onVoiceClick?: () => void;
  className?: string;
}

export const AIChatInterface: React.FC<AIChatInterfaceProps> = ({
  title = "NextDive Assistant",
  modelLabel = "NextDive Ultra",
  messages,
  chips,
  isGenerating = false,
  onSend,
  onStop,
  onRegenerate,
  onInsertCode,
  onVoiceClick,
  className,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  return (
    <Panel padding="none" className={cn("nk-chat", className)}>
      <div className="nk-chat-header">
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Sparkles size={15} color="var(--nk-accent-bright)" />
          <strong style={{ fontSize: "0.875rem", fontFamily: "var(--nk-font-display)" }}>{title}</strong>
        </div>
        <Badge tone="accent" dot pulse={isGenerating}>
          {isGenerating ? "Streaming" : modelLabel}
        </Badge>
      </div>

      <div ref={scrollRef} className="nk-chat-messages" role="log" aria-live="polite">
        {messages.map((msg) => (
          <ChatMessage
            key={msg.id}
            message={msg}
            onRegenerate={onRegenerate}
            onInsertCode={onInsertCode}
          />
        ))}
      </div>

      <PromptComposer
        chips={chips}
        isGenerating={isGenerating}
        onSend={onSend}
        onStop={onStop}
        onVoiceClick={onVoiceClick}
      />
    </Panel>
  );
};
