import "dotenv/config";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

const DEFAULT_OPENAI_BASE_URL = "https://api.openai.com/v1";
const DEFAULT_GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai";

export type AiProviderName = "openai" | "gemini";

function getProviderConfig(providerName: AiProviderName) {
  const provider = providerName.toLowerCase() as AiProviderName;
  const baseURL =
    provider === "gemini"
      ? process.env.GEMINI_BASE_URL ?? DEFAULT_GEMINI_BASE_URL
      : process.env.OPENAI_BASE_URL ?? DEFAULT_OPENAI_BASE_URL;

  const apiKey =
    provider === "gemini"
      ? process.env.GEMINI_API_KEY
      : process.env.OPENAI_API_KEY;

  return {
    provider,
    baseURL,
    apiKey,
  };
}

function getDefaultModel(providerName: AiProviderName) {
  return providerName === "gemini" ? "gemini-1.5-flash" : "gpt-4o-mini";
}

function getOrderedProviders() {
  const preferred = (process.env.AI_PROVIDER ?? "openai").toLowerCase();
  const providers: AiProviderName[] =
    preferred === "gemini"
      ? ["gemini", "openai"]
      : ["openai", "gemini"];

  return providers.filter((provider) => {
    const config = getProviderConfig(provider);
    return Boolean(config.apiKey);
  });
}

/**
 * Creates a generic OpenAI-compatible provider for either OpenAI/ChatGPT or Google Gemini.
 * Must only be used in server-only execution paths.
 */
export function createAiProvider(providerName: AiProviderName = "openai") {
  const { provider, baseURL, apiKey } = getProviderConfig(providerName);

  if (!apiKey) {
    throw new Error(
      provider === "gemini"
        ? "Missing GEMINI_API_KEY"
        : "Missing OPENAI_API_KEY",
    );
  }

  return createOpenAICompatible({
    name: provider,
    baseURL,
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
  });
}

export function getAiModelName(providerName: AiProviderName = "openai") {
  return process.env.AI_MODEL ?? getDefaultModel(providerName);
}

export function getFallbackAiProviders() {
  return getOrderedProviders();
}
