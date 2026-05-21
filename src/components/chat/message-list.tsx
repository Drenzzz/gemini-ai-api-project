"use client";

import { useEffect, useRef } from "react";
import { MessageBubble } from "./message-bubble";
import type { UIMessage } from "ai";

interface MessageListProps {
  messages: UIMessage[];
  status: string;
}

export function MessageList({ messages, status }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const isGenerating = status === "submitted" || status === "streaming";
  const lastMessageId = messages[messages.length - 1]?.id;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  if (messages.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6 py-4">
      {messages.map((message) => {
        const isStreaming = isGenerating && message.id === lastMessageId && message.role === "assistant";

        return (
          <MessageBubble
            key={message.id}
            role={message.role as "user" | "assistant"}
            content={message.parts
              .filter((part) => part.type === "text")
              .map((part) => part.text)
              .join("")}
            isStreaming={isStreaming}
          />
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}
