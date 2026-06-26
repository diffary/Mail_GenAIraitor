import { z } from "zod";

import { EMAIL_LENGTHS, EMAIL_TONES } from "@/lib/ai/types";

export const generateEmailSchema = z.object({
  topic: z
    .string()
    .trim()
    .min(3, "Опишите тему письма (минимум 3 символа)")
    .max(500, "Тема слишком длинная (максимум 500 символов)"),
  tone: z.enum(EMAIL_TONES, { message: "Недопустимый тон письма" }),
  length: z.enum(EMAIL_LENGTHS, { message: "Недопустимая длина письма" }),
});

export type GenerateEmailRequest = z.infer<typeof generateEmailSchema>;
