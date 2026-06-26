import { NextResponse } from "next/server";

import { RateLimitError, generateEmail, mockProvider } from "@/lib/ai";
import { createClient } from "@/lib/supabase/server";
import { generateEmailSchema } from "@/lib/validations/generate";

/**
 * POST /api/generate — генерация email-письма.
 *
 * Контракт ответа (всегда JSON, никогда не пустой):
 * - 200 { email, provider, notice? } — успех (notice присутствует при fallback на mock)
 * - 400 { error } — некорректный JSON или провал валидации
 * - 500 { error } — ошибка генерации
 * - 503 { error } — недоступно даже после fallback
 */
export async function POST(request: Request) {
  // 1. Разбор тела запроса.
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Некорректный JSON в теле запроса." },
      { status: 400 },
    );
  }

  // 2. Авторизация: эндпоинт доступен только вошедшим (защита ключа Gemini).
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Требуется авторизация." }, { status: 401 });
  }

  // 3. Валидация входа.
  const parsed = generateEmailSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Проверьте введённые данные." },
      { status: 400 },
    );
  }

  // 4. Генерация с явной обработкой ошибок.
  try {
    const result = await generateEmail(parsed.data);
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    // 3a. Превышен лимит Gemini (429) — fallback на mock, чтобы сервис не падал.
    if (error instanceof RateLimitError) {
      try {
        const email = await mockProvider.generateEmail(parsed.data);
        return NextResponse.json(
          {
            email,
            provider: "mock" as const,
            notice:
              "Дневной лимит Gemini превышен — письмо сгенерировано в демо-режиме (mock). Попробуйте позже для генерации через AI.",
          },
          { status: 200 },
        );
      } catch {
        // Даже fallback не сработал — отдаём корректный JSON, не пустой ответ.
        return NextResponse.json(
          { error: "Сервис временно недоступен. Попробуйте позже." },
          { status: 503 },
        );
      }
    }

    // 3b. Любая другая ошибка — корректный JSON с сообщением.
    const message =
      error instanceof Error
        ? error.message
        : "Не удалось сгенерировать письмо. Попробуйте ещё раз.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
