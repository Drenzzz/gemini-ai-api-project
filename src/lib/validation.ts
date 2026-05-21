import { z } from "zod";
import type { UIMessage } from "ai";
import { dietModeSchema, toneModeSchema } from "@/lib/prompts";

export const chatRequestSchema = z.object({
  messages: z.array(z.custom<UIMessage>()).max(20),
  tone: toneModeSchema.default("santai"),
  dietMode: dietModeSchema.default("normal"),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;
