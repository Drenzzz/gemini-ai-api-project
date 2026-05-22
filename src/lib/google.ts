import { createGoogleGenerativeAI } from "@ai-sdk/google";

export function createGoogleClient() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is required.");
  }

  return createGoogleGenerativeAI({ apiKey });
}

export function getErrorStatus(error: unknown) {
  if (typeof error !== "object" || error === null || !("status" in error)) {
    return undefined;
  }

  const status = Number(error.status);

  return Number.isFinite(status) ? status : undefined;
}
