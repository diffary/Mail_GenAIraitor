import { createBrowserClient } from "@supabase/ssr";

import { getSupabaseCredentials } from "@/lib/supabase/credentials";

/**
 * Supabase-клиент для Client Components (исполняется в браузере).
 * Хранит сессию в cookie, доступных и серверу.
 */
export function createClient() {
  const { url, anonKey } = getSupabaseCredentials();
  return createBrowserClient(url, anonKey);
}
