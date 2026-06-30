import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

/**
 * Creates an AI SDK provider that talks to the Lovable AI Gateway.
 * Must only be used in server-only execution paths (server routes /
 * server functions). LOVABLE_API_KEY never reaches the browser.
 */
export function createLovableAiGatewayProvider(lovableApiKey: string) {
  return createOpenAICompatible({
    name: "lovable",
    baseURL: "https://ai.gateway.lovable.dev/v1",
    headers: {
      "Lovable-API-Key": lovableApiKey,
      "X-Lovable-AIG-SDK": "vercel-ai-sdk",
    },
  });
}
