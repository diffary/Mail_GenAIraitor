export const EMAIL_TONES = ["formal", "friendly", "persuasive", "concise"] as const;
export type EmailTone = (typeof EMAIL_TONES)[number];

export const EMAIL_LENGTHS = ["short", "medium", "long"] as const;
export type EmailLength = (typeof EMAIL_LENGTHS)[number];

export type ProviderName = "gemini" | "mock";

export interface GenerateEmailInput {
  topic: string;
  tone: EmailTone;
  length: EmailLength;
}

export interface GenerateEmailResult {
  email: string;
  provider: ProviderName;
}

/**
 * Единый интерфейс провайдера генерации. mock и gemini реализуют его одинаково,
 * поэтому взаимозаменяемы без изменений в вызывающем коде.
 */
export interface EmailProvider {
  readonly name: ProviderName;
  generateEmail(input: GenerateEmailInput): Promise<string>;
}
