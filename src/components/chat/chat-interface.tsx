"use client";

import { useCulinaryChat } from "@/hooks/use-culinary-chat";
import { Header } from "@/components/layout/header";
import { ErrorBanner } from "./error-banner";
import { ChatInput } from "./chat-input";
import { MessageList } from "./message-list";
import { EmptyState } from "./empty-state";

export function ChatInterface() {
  const {
    messages,
    status,
    error,
    sendPrompt,
    isGenerating,
    tone,
    setTone,
    dietMode,
    setDietMode,
    clearChat,
    clearError,
  } = useCulinaryChat();

  return (
    <div className="flex h-screen flex-col bg-background">
      <Header
        tone={tone}
        onToneChange={setTone}
        dietMode={dietMode}
        onDietChange={setDietMode}
        onClearChat={clearChat}
        hasMessages={messages.length > 0}
      />

      {error && <ErrorBanner error={error} onDismiss={clearError} />}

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
