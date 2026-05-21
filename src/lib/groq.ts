import { createGroq } from "@ai-sdk/groq";

export function createGroqClient() {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY is required.");
  }

  return createGroq({ apiKey });
}

export function getErrorStatus(error: unknown) {
  if (typeof error !== "object" || error === null || !("status" in error)) {
    return undefined;
  }

  const status = Number(error.status);

  return Number.isFinite(status) ? status : undefined;
}
