"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useMemo, useState } from "react";
import type { DietMode, ToneMode } from "@/lib/prompts";

export function useCulinaryChat() {
  const [tone, setTone] = useState<ToneMode>("santai");
  const [dietMode, setDietMode] = useState<DietMode>("normal");

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        body: {
          tone,
          dietMode,
        },
      }),
    [tone, dietMode],
  );

  const chat = useChat({
    transport,
  });

  const isGenerating = chat.status === "submitted" || chat.status === "streaming";

  function clearChat() {
    chat.stop();
    chat.clearError();
    chat.setMessages([]);
  }

  async function sendPrompt(prompt: string) {
    const trimmedPrompt = prompt.trim();

    if (!trimmedPrompt || isGenerating) {
      return;
    }

    await chat.sendMessage({ text: trimmedPrompt });
  }

  return {
    ...chat,
    tone,
    setTone,
    dietMode,
    setDietMode,
    isGenerating,
    clearChat,
    sendPrompt,
  };
}
