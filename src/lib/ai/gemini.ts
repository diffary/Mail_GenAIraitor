import { AIProviderError, RateLimitError } from "@/lib/ai/errors";
import { MAX_TOKENS_BY_LENGTH, buildPrompt } from "@/lib/ai/prompt";
import type { EmailProvider, GenerateEmailInput } from "@/lib/ai/types";

const DEFAULT_MODEL = "gemini-3.1-flash-lite";
const API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

interface GeminiResponse {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> };
  }>;
}

/**
 * Провайдер на базе Google Gemini (REST API).
 *
 * Работаем через fetch, а не SDK, чтобы напрямую видеть HTTP-статусы — в
 * частности 429, по которому route делает fallback на mock.
 */
export const geminiProvider: EmailProvider = {
  name: "gemini",
  async generateEmail(input: GenerateEmailInput): Promise<string> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new AIProviderError("GEMINI_API_KEY не задан в окружении.");
    }

    const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;

    let response: Response;
    try {
      response = await fetch(`${API_BASE}/${model}:generateContent`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: buildPrompt(input) }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: MAX_TOKENS_BY_LENGTH[input.length],
          },
        }),
      });
    } catch (cause) {
      throw new AIProviderError(
        `Сетевая ошибка при обращении к Gemini: ${cause instanceof Error ? cause.message : "unknown"}`,
      );
    }

    // 429 — превышен лимит. Пробрасываем типизированную ошибку для fallback.
    if (response.status === 429) {
      throw new RateLimitError();
    }

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      throw new AIProviderError(
        `Gemini вернул ошибку ${response.status}. ${detail.slice(0, 200)}`.trim(),
      );
    }

    const data = (await response.json()) as GeminiResponse;
    const text =
      data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text ?? "")
        .join("")
        .trim() ?? "";

    if (!text) {
      throw new AIProviderError("Gemini вернул пустой ответ.");
    }

    return text;
  },
};
