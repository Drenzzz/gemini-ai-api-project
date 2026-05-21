"use client";

import { useCulinaryChat } from "@/hooks/use-culinary-chat";
import { ChatInput } from "./chat-input";
import { MessageList } from "./message-list";
import { EmptyState } from "./empty-state";

export function ChatInterface() {
  const {
    messages,
    status,
    sendPrompt,
    isGenerating,
  } = useCulinaryChat();

  return (
    <div className="flex h-screen flex-col bg-background">
      <div className="flex-1 overflow-y-auto px-4">
        {messages.length === 0 ? (
          <EmptyState onQuickCommand={sendPrompt} />
        ) : (
          <MessageList messages={messages} status={status} />
        )}
      </div>

      <ChatInput
        onSubmit={sendPrompt}
        isGenerating={isGenerating}
      />
    </div>
  );
}
