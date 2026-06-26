import { afterEach, describe, expect, it, vi } from "vitest";

import { AIProviderError, RateLimitError } from "@/lib/ai/errors";
import { geminiProvider } from "@/lib/ai/gemini";
import type { GenerateEmailInput } from "@/lib/ai/types";

const input: GenerateEmailInput = {
  topic: "Тема письма",
  tone: "formal",
  length: "short",
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("geminiProvider — обработка ошибок", () => {
  it("без GEMINI_API_KEY бросает AIProviderError", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    await expect(geminiProvider.generateEmail(input)).rejects.toBeInstanceOf(
      AIProviderError,
    );
  });

  it("при HTTP 429 бросает RateLimitError (для fallback на mock)", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({ ok: false, status: 429 }) as unknown as Response),
    );

    await expect(geminiProvider.generateEmail(input)).rejects.toBeInstanceOf(
      RateLimitError,
    );
  });

  it("при прочей HTTP-ошибке бросает AIProviderError", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          ({
            ok: false,
            status: 500,
            text: async () => "internal error",
          }) as unknown as Response,
      ),
    );

    await expect(geminiProvider.generateEmail(input)).rejects.toBeInstanceOf(
      AIProviderError,
    );
  });

  it("при успешном ответе возвращает текст письма", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          ({
            ok: true,
            status: 200,
            json: async () => ({
              candidates: [
                { content: { parts: [{ text: "Тема: Привет\n\nТекст письма" }] } },
              ],
            }),
          }) as unknown as Response,
      ),
    );

    const email = await geminiProvider.generateEmail(input);
    expect(email).toContain("Тема: Привет");
  });
});
