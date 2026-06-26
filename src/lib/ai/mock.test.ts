import { describe, expect, it } from "vitest";

import { mockProvider } from "@/lib/ai/mock";

describe("mockProvider", () => {
  it("имеет имя 'mock'", () => {
    expect(mockProvider.name).toBe("mock");
  });

  it("возвращает непустое письмо с темой и упоминанием topic", async () => {
    const email = await mockProvider.generateEmail({
      topic: "Запрос коммерческого предложения",
      tone: "formal",
      length: "short",
    });

    expect(email.trim().length).toBeGreaterThan(0);
    expect(email).toContain("Тема:");
    expect(email).toContain("коммерческого предложения");
  });

  it("длинное письмо длиннее короткого", async () => {
    const short = await mockProvider.generateEmail({
      topic: "Тема",
      tone: "formal",
      length: "short",
    });
    const long = await mockProvider.generateEmail({
      topic: "Тема",
      tone: "formal",
      length: "long",
    });

    expect(long.length).toBeGreaterThan(short.length);
  });
});
