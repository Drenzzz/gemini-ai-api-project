"use client";

import { motion } from "motion/react";
import { ChefHat, Sparkles, Clock, Leaf, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

const quickCommands = [
  {
    icon: Sparkles,
    label: "Resep dari bahan yang ada",
    prompt: "Aku punya telur, tempe, dan bawang. Masak apa ya?",
  },
  {
    icon: Leaf,
    label: "Versi lebih sehat",
    prompt: "Beri saya versi lebih sehat dari nasi goreng",
  },
  {
    icon: Clock,
    label: "Masak < 30 menit",
    prompt: "Resep makan malam cepat di bawah 30 menit",
  },
  {
    icon: Flame,
    label: "Tips memasak",
    prompt: "Tips supaya ayam goreng renyahnya tahan lama",
  },
];

interface EmptyStateProps {
  onQuickCommand: (prompt: string) => void;
}

export function EmptyState({ onQuickCommand }: EmptyStateProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-12">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5, ease: "easeOut" }} className="flex flex-col items-center gap-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
          <ChefHat className="h-10 w-10 text-primary" />
        </div>
        <div className="text-center">
          <h2 className="font-heading text-2xl font-semibold text-foreground">Selamat datang di Culinary</h2>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">Asisten masak berbasis AI. Tanyakan resep, pengganti bahan, teknik memasak, atau ide perencanaan makanan.</p>
        </div>
      </motion.div>

      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className="grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
        {quickCommands.map((cmd) => (
          <Button key={cmd.label} variant="outline" onClick={() => onQuickCommand(cmd.prompt)} className="h-auto justify-start gap-3 rounded-xl border-border bg-card px-4 py-3 text-left hover:bg-accent">
            <cmd.icon className="h-4 w-4 shrink-0 text-primary" />
            <span className="text-sm font-medium">{cmd.label}</span>
          </Button>
        ))}
      </motion.div>
    </div>
  );
}
