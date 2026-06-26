import { geminiProvider } from "@/lib/ai/gemini";
import { mockProvider } from "@/lib/ai/mock";
import type {
  EmailProvider,
  GenerateEmailInput,
  GenerateEmailResult,
} from "@/lib/ai/types";

/** Выбор провайдера по AI_PROVIDER: "mock" → заглушка, иначе Gemini. */
export function getProvider(): EmailProvider {
  return process.env.AI_PROVIDER === "mock" ? mockProvider : geminiProvider;
}

/**
 * Главная точка входа генерации письма. Делегирует активному провайдеру.
 * Ошибки (RateLimitError, AIProviderError) пробрасываются вызывающему коду
 * (route handler), который решает, как на них реагировать (fallback / JSON-ошибка).
 */
export async function generateEmail(
  input: GenerateEmailInput,
): Promise<GenerateEmailResult> {
  const provider = getProvider();
  const email = await provider.generateEmail(input);
  return { email, provider: provider.name };
}

export { mockProvider } from "@/lib/ai/mock";
export { geminiProvider } from "@/lib/ai/gemini";
export { RateLimitError, AIProviderError } from "@/lib/ai/errors";
export type {
  EmailProvider,
  EmailTone,
  EmailLength,
  GenerateEmailInput,
  GenerateEmailResult,
  ProviderName,
} from "@/lib/ai/types";
