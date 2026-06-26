/**
 * Читает публичные креды Supabase из окружения.
 *
 * Проверка ленивая (вызывается внутри фабрик клиентов, а не на уровне модуля),
 * чтобы сборка не падала, когда `.env.local` ещё не заполнен. При обращении к
 * Supabase без настроенных переменных бросается понятная ошибка.
 */
export function getSupabaseCredentials(): { url: string; anonKey: string } {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  // Поддерживаем и новый publishable-ключ (sb_publishable_...), и старый anon-ключ.
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Не заданы переменные Supabase. Скопируй .env.example в .env.local и заполни " +
        "NEXT_PUBLIC_SUPABASE_URL и NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.",
    );
  }

  return { url, anonKey };
}
