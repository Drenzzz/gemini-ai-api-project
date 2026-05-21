"use client";

import { ChevronDown, Leaf, Beef, WheatOff, Salad } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DietMode } from "@/lib/prompts";

interface DietModeSelectorProps {
  dietMode: DietMode;
  onChange: (dietMode: DietMode) => void;
}

const options: { value: DietMode; label: string; icon: React.ElementType }[] = [
  { value: "normal", label: "Normal", icon: Beef },
  { value: "vegetarian", label: "Vegetarian", icon: Salad },
  { value: "vegan", label: "Vegan", icon: Leaf },
  { value: "low-carb", label: "Low Carb", icon: WheatOff },
];

export function DietModeSelector({ dietMode, onChange }: DietModeSelectorProps) {
  const active = options.find((o) => o.value === dietMode) ?? options[0];
  const Icon = active.icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <button className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs hover:bg-accent">
          <Icon className="h-3.5 w-3.5 text-primary" />
          <span className="hidden sm:inline">{active.label}</span>
          <ChevronDown className="h-3 w-3 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[140px]">
        {options.map((opt) => {
          const OptIcon = opt.icon;
          return (
            <DropdownMenuItem
              key={opt.value}
              onClick={() => onChange(opt.value)}
              className={cn(
                "gap-2 text-xs",
                dietMode === opt.value && "bg-accent",
              )}
            >
              <OptIcon className="h-3.5 w-3.5 text-primary" />
              {opt.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
