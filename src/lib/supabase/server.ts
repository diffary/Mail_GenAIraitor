import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

import { getSupabaseCredentials } from "@/lib/supabase/credentials";

/**
 * Supabase-клиент для серверного кода (Server Components, Route Handlers,
 * Server Actions). Каждый вызов создаёт новый клиент, привязанный к cookie
 * текущего запроса.
 */
export async function createClient() {
  // cookies() читаем первым — это помечает рендер как динамический, поэтому
  // страница не пытается пререндериться на сборке (где env ещё нет).
  const cookieStore = await cookies();
  const { url, anonKey } = getSupabaseCredentials();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Вызов из Server Component, где запись cookie запрещена.
          // Это нормально: сессию обновляет middleware на каждом запросе.
        }
      },
    },
  });
}
