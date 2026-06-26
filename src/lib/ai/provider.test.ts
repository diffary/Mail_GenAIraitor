import { afterEach, describe, expect, it, vi } from "vitest";

import { generateEmail, getProvider } from "@/lib/ai";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("getProvider", () => {
  it("возвращает mock при AI_PROVIDER=mock", () => {
    vi.stubEnv("AI_PROVIDER", "mock");
    expect(getProvider().name).toBe("mock");
  });

  it("по умолчанию (не mock) возвращает gemini", () => {
    vi.stubEnv("AI_PROVIDER", "");
    expect(getProvider().name).toBe("gemini");
  });
});

describe("generateEmail с mock-провайдером", () => {
  it("возвращает email и provider=mock", async () => {
    vi.stubEnv("AI_PROVIDER", "mock");

    const result = await generateEmail({
      topic: "Приглашение на встречу",
      tone: "friendly",
      length: "medium",
    });

    expect(result.provider).toBe("mock");
    expect(result.email.length).toBeGreaterThan(0);
  });
});
