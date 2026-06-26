import type { EmailLength, EmailTone, GenerateEmailInput } from "@/lib/ai/types";

const TONE_LABELS: Record<EmailTone, string> = {
  formal: "формальный, деловой",
  friendly: "дружелюбный, тёплый",
  persuasive: "убедительный, продающий",
  concise: "лаконичный, по делу",
};

const LENGTH_LABELS: Record<EmailLength, string> = {
  short: "короткое — 2–3 предложения",
  medium: "среднее — 1–2 абзаца",
  long: "развёрнутое — 3–4 абзаца",
};

/** Ориентир по длине ответа в токенах — передаётся в generationConfig. */
export const MAX_TOKENS_BY_LENGTH: Record<EmailLength, number> = {
  short: 256,
  medium: 512,
  long: 1024,
};

export function buildPrompt(input: GenerateEmailInput): string {
  return [
    "Ты — помощник по написанию деловых и личных email-писем.",
    "Напиши письмо на русском языке по заданным параметрам.",
    "",
    `Тема письма: ${input.topic}`,
    `Тон: ${TONE_LABELS[input.tone]}`,
    `Длина: ${LENGTH_LABELS[input.length]}`,
    "",
    "Верни только готовый текст письма: строку «Тема: ...», затем тело письма.",
    "Без пояснений, без markdown-разметки и без обратных кавычек.",
  ].join("\n");
}
