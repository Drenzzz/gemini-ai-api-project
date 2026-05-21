import { convertToModelMessages, streamText } from "ai";
import { ZodError } from "zod";
import { createGroqClient, getErrorStatus } from "@/lib/groq";
import { GROQ_MODELS, isLastModel } from "@/lib/models";
import { buildSystemPrompt } from "@/lib/prompts";
import { chatRequestSchema } from "@/lib/validation";

export const runtime = "edge";
export const maxDuration = 30;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { messages, tone, dietMode } = chatRequestSchema.parse(body);
    const groq = createGroqClient();
    const modelMessages = await convertToModelMessages(messages.slice(-20));
    const system = buildSystemPrompt(tone, dietMode);

    for (const model of GROQ_MODELS) {
      try {
        const result = streamText({
          model: groq(model),
          system,
          messages: modelMessages,
          maxOutputTokens: 1200,
        });

        return result.toUIMessageStreamResponse();
      } catch (error) {
        const status = getErrorStatus(error);

        if (status === 429 && !isLastModel(model)) {
          continue;
        }

        throw error;
      }
    }

    return Response.json(
      { error: "All models are currently unavailable. Please try again later." },
      { status: 503 },
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return Response.json({ error: "Invalid chat request." }, { status: 400 });
    }

    if (error instanceof Error && error.message === "GROQ_API_KEY is required.") {
      return Response.json({ error: "Server configuration is incomplete." }, { status: 500 });
    }

    return Response.json({ error: "Unable to process chat request." }, { status: 500 });
  }
}
