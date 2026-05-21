"use client";

import { cn } from "@/lib/utils";
import type { ToneMode } from "@/lib/prompts";

interface ToneToggleProps {
  tone: ToneMode;
  onChange: (tone: ToneMode) => void;
}

const options: { value: ToneMode; label: string }[] = [
  { value: "casual", label: "Casual" },
  { value: "formal", label: "Formal" },
];

export function ToneToggle({ tone, onChange }: ToneToggleProps) {
  return (
    <div className="inline-flex rounded-lg bg-muted p-0.5">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={cn(
            "px-2.5 py-1 text-xs font-medium rounded-md transition-colors",
            tone === opt.value
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
