import type { EmailLength, EmailProvider, GenerateEmailInput } from "@/lib/ai/types";

const CLOSINGS: Record<EmailLength, string> = {
  short: "С уважением,\n[Ваше имя]",
  medium: "Буду рад обратной связи.\n\nС уважением,\n[Ваше имя]",
  long: "Готов обсудить детали в удобное для вас время.\n\nС уважением,\n[Ваше имя]",
};

const BODY_BY_LENGTH: Record<EmailLength, (topic: string) => string> = {
  short: (topic) => `Пишу вам по поводу: ${topic}. Прошу рассмотреть этот вопрос.`,
  medium: (topic) =>
    `Пишу вам по поводу: ${topic}.\n\n` +
    "Хотел(а) бы кратко изложить суть и предложить дальнейшие шаги. " +
    "Если потребуется дополнительная информация — с удовольствием предоставлю.",
  long: (topic) =>
    `Пишу вам по поводу: ${topic}.\n\n` +
    "Позвольте подробнее описать контекст и причины обращения. " +
    "Ниже изложены ключевые моменты, которые, надеюсь, помогут принять решение.\n\n" +
    "Со своей стороны готов(а) ответить на любые вопросы и обсудить детали.",
};

/**
 * Заглушка без обращения к внешнему API. Используется при AI_PROVIDER=mock
 * и как fallback, когда Gemini вернул 429.
 */
export const mockProvider: EmailProvider = {
  name: "mock",
  async generateEmail(input: GenerateEmailInput): Promise<string> {
    const subject = input.topic.charAt(0).toUpperCase() + input.topic.slice(1);
    return [
      `Тема: ${subject}`,
      "",
      "Здравствуйте!",
      "",
      BODY_BY_LENGTH[input.length](input.topic),
      "",
      CLOSINGS[input.length],
    ].join("\n");
  },
};
