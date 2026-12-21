import React from "react";
import { Bot, User } from "lucide-react";
import { cn } from "../utils/cn";
import { MarkdownRenderer } from "./MarkdownRenderer";
import { MessageActions } from "./MessageActions";
import { ThinkingIndicator } from "./ThinkingIndicator";
import { ToolCallCard, type ToolCallData } from "./ToolCallCard";

export interface ChatMessageData {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
  streaming?: boolean;
  thinking?: {
    mode: "thinking" | "generating" | "done";
    durationSec?: number;
    trace?: string;
  };
  toolCalls?: ToolCallData[];
}

export interface ChatMessageProps {
  message: ChatMessageData;
  onRegenerate?: (id: string) => void;
  onInsertCode?: (code: string, language: string) => void;
  className?: string;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  onRegenerate,
  onInsertCode,
  className,
}) => {
  const isUser = message.role === "user";

  return (
    <div className={cn("nk-msg", isUser && "nk-msg--user", className)}>
      <div className="nk-msg-avatar" aria-hidden="true">
        {isUser ? <User size={15} /> : <Bot size={15} />}
      </div>
      <div className="nk-msg-body">
        {!isUser && message.thinking && (
          <ThinkingIndicator
            mode={message.thinking.mode}
            durationSec={message.thinking.durationSec}
            trace={message.thinking.trace}
          />
        )}

        {!isUser && message.toolCalls && message.toolCalls.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem", width: "100%" }}>
            {message.toolCalls.map((tc) => (
              <ToolCallCard key={tc.id} tool={tc} />
            ))}
          </div>
        )}

        {(message.content.length > 0 || message.streaming) && (
          <div className="nk-msg-bubble">
            <MarkdownRenderer
              content={message.content}
              streaming={message.streaming}
              onInsertCode={onInsertCode}
            />
          </div>
        )}

        <div className="nk-msg-meta">
          <span>{isUser ? "You" : "NextEraa AI"}</span>
          {message.timestamp && <span>· {message.timestamp}</span>}
          {!isUser && !message.streaming && message.content.length > 0 && (
            <MessageActions
              textToCopy={message.content}
              onRegenerate={onRegenerate ? () => onRegenerate(message.id) : undefined}
            />
          )}
        </div>
      </div>
    </div>
  );
};
