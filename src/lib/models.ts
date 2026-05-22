export const GOOGLE_MODELS = [
  "gemini-3.5-flash",
  "gemini-3.1-flash-lite",
  "gemini-3-flash-preview",
] as const;

export type GoogleModel = (typeof GOOGLE_MODELS)[number];

export function isLastModel(model: GoogleModel) {
  return model === GOOGLE_MODELS[GOOGLE_MODELS.length - 1];
}
