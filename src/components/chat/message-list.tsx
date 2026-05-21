"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { MessageBubble } from "./message-bubble";
import type { UIMessage } from "ai";

interface MessageListProps {
  messages: UIMessage[];
  status: string;
}

export function MessageList({ messages, status }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const isGenerating = status === "submitted" || status === "streaming";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  if (messages.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6 py-4">
      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          role={message.role as "user" | "assistant"}
          content={message.parts
            .filter((part) => part.type === "text")
            .map((part) => part.text)
            .join("")}
          isLoading={
            isGenerating && message.id === messages[messages.length - 1]?.id
          }
        />
      ))}
      {isGenerating &&
        messages[messages.length - 1]?.role === "user" && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <MessageBubble
              role="assistant"
              content=""
              isLoading={true}
            />
          </motion.div>
        )}
      <div ref={bottomRef} />
    </div>
  );
}
