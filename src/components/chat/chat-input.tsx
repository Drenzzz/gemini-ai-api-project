"use client";

import { useRef, useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface ChatInputProps {
  onSubmit: (message: string) => void;
  isGenerating: boolean;
  placeholder?: string;
}

export function ChatInput({
  onSubmit,
  isGenerating,
  placeholder = "Ask about recipes, ingredients, or cooking tips...",
}: ChatInputProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function handleSubmit() {
    const trimmed = input.trim();

    if (!trimmed || isGenerating) {
      return;
    }

    onSubmit(trimmed);
    setInput("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  function handleInputChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInput(e.target.value);

    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }

  return (
    <div className="flex items-end gap-2 border-t border-border bg-background p-4">
      <Textarea
        ref={textareaRef}
        value={input}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={1}
        className={cn(
          "min-h-[44px] max-h-[200px] resize-none rounded-xl border-border bg-muted/50 px-4 py-3 text-sm",
          "focus-visible:ring-1 focus-visible:ring-primary/30",
        )}
      />
      <Button
        onClick={handleSubmit}
        disabled={!input.trim() || isGenerating}
        size="icon"
        className={cn(
          "h-11 w-11 shrink-0 rounded-xl",
          input.trim() && !isGenerating
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "bg-muted text-muted-foreground",
        )}
      >
        {isGenerating ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4" />
        )}
      </Button>
    </div>
  );
}
