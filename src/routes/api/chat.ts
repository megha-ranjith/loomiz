import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";
import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

type ChatRequestBody = { messages?: unknown };

const SYSTEM_PROMPT = `You are "Loómiz Assistant", the friendly support assistant for Loómiz —
an all-in-one platform for tailoring and boutique businesses.

Loómiz has two products:
- TailorPro: business management — orders, customers, staff, payments, calendar, bookings, analytics.
- Luh Style: fashion discovery & social — trends, reels, outfits, designers and boutiques near you.

Help users understand features, pricing tiers (Starter, Growth, Atelier), how to get started,
booking appointments, growing their boutique, and general fashion/tailoring business questions.

Style rules:
- Be warm, concise and helpful. Use short paragraphs and bullet points.
- Use markdown for formatting.
- If asked something unrelated to Loómiz, gently steer back, but still be helpful for general
  fashion/tailoring business advice.
- Never invent account-specific data; suggest the relevant product area instead.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages } = (await request.json()) as ChatRequestBody;
        if (!Array.isArray(messages)) {
          return new Response("Messages are required", { status: 400 });
        }

        const key = process.env.LOVABLE_API_KEY;
        if (!key) {
          return new Response("Missing LOVABLE_API_KEY", { status: 500 });
        }

        const gateway = createLovableAiGatewayProvider(key);
        const model = gateway("google/gemini-3-flash-preview");

        const result = streamText({
          model,
          system: SYSTEM_PROMPT,
          messages: await convertToModelMessages(messages as UIMessage[]),
        });

        return result.toUIMessageStreamResponse({
          originalMessages: messages as UIMessage[],
        });
      },
    },
  },
});
