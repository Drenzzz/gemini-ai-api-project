export const GROQ_MODELS = [
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
  "openai/gpt-oss-20b",
] as const;

export type GroqModel = (typeof GROQ_MODELS)[number];

export function isLastModel(model: GroqModel) {
  return model === GROQ_MODELS[GROQ_MODELS.length - 1];
}
