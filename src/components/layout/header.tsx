"use client";

import { ChefHat, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToneToggle } from "@/components/controls/tone-toggle";
import { DietModeSelector } from "@/components/controls/diet-mode-selector";
import { ThemeToggle } from "./theme-toggle";
import type { ToneMode, DietMode } from "@/lib/prompts";

interface HeaderProps {
  tone: ToneMode;
  onToneChange: (tone: ToneMode) => void;
  dietMode: DietMode;
  onDietChange: (dietMode: DietMode) => void;
  onClearChat: () => void;
  hasMessages: boolean;
}

export function Header({
  tone,
  onToneChange,
  dietMode,
  onDietChange,
  onClearChat,
  hasMessages,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <ChefHat className="h-4 w-4 text-primary" />
          </div>
          <span className="font-heading text-base font-semibold text-foreground">
            Culinary
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="hidden sm:flex items-center gap-1.5">
            <ToneToggle tone={tone} onChange={onToneChange} />
            <DietModeSelector dietMode={dietMode} onChange={onDietChange} />
          </div>

          {hasMessages && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-lg text-muted-foreground hover:text-destructive"
              onClick={onClearChat}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}

          <ThemeToggle />
        </div>
      </div>

      <div className="flex sm:hidden items-center gap-2 px-4 pb-3">
        <ToneToggle tone={tone} onChange={onToneChange} />
        <DietModeSelector dietMode={dietMode} onChange={onDietChange} />
      </div>
    </header>
  );
}
