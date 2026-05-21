"use client";

import { AlertCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorBannerProps {
  error: Error;
  onDismiss: () => void;
}

export function ErrorBanner({ error, onDismiss }: ErrorBannerProps) {
  return (
    <div className="mx-4 mb-3 rounded-xl border border-destructive/20 bg-destructive/5 p-3">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-destructive">
            Something went wrong
          </p>
          <p className="mt-0.5 text-xs text-destructive/80 break-words">
            {error.message}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 shrink-0 rounded-md"
          onClick={onDismiss}
        >
          <X className="h-3.5 w-3.5 text-destructive" />
        </Button>
      </div>
    </div>
  );
}
