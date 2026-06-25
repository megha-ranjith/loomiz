import {
  createAiProvider,
  getAiModelName,
  getFallbackAiProviders,
} from "@/lib/ai-gateway.server";
import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

type ChatRequestBody = { messages?: unknown };

const SYSTEM_PROMPT = `You are a helpful assistant for the website.
You can help with product questions, onboarding, pricing, and general business guidance.
Be warm, concise, and helpful. Use short paragraphs and bullets when needed.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages } = (await request.json()) as ChatRequestBody;
        if (!Array.isArray(messages)) {
          return new Response("Messages are required", { status: 400 });
        }

        const fallbackProviders = getFallbackAiProviders();
        const firstErrorMessages: string[] = [];

        for (const providerName of fallbackProviders) {
          try {
            const provider = createAiProvider(providerName);
            const modelName = getAiModelName(providerName);
            const model = provider(modelName);
            const convertedMessages = await convertToModelMessages(messages as UIMessage[]);

            const result = await streamText({
              model,
              system: SYSTEM_PROMPT,
              messages: convertedMessages,
            });

            return result.toUIMessageStreamResponse({
              originalMessages: messages as UIMessage[],
            });
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            firstErrorMessages.push(`${providerName}: ${message}`);
            console.error(`Chat provider failed (${providerName})`, error);
          }
        }

        const message =
          firstErrorMessages.length > 0
            ? firstErrorMessages.join(" | ")
            : "AI provider error";
        return new Response(message, { status: 500 });
      },
    },
  },
});
