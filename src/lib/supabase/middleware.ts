import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import {
  DEFAULT_AUTHED_ROUTE,
  LOGIN_ROUTE,
  isGuestOnlyPath,
  isProtectedPath,
} from "@/lib/auth/routes";

/**
 * Обновляет сессию Supabase на каждом запросе.
 *
 * Вызывается из корневого middleware. Считывает cookie запроса, при
 * необходимости продлевает токены и переносит обновлённые cookie в ответ —
 * иначе истёкшую сессию серверные компоненты увидеть не смогут.
 */
export async function updateSession(request: NextRequest): Promise<NextResponse> {
  let supabaseResponse = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Supabase ещё не настроен — пропускаем обновление сессии, чтобы публичные
  // страницы не падали. Защита роутов начнёт работать после заполнения .env.local.
  if (!url || !anonKey) {
    return supabaseResponse;
  }

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });
      },
    },
  });

  // ВАЖНО: между createServerClient и getUser() не должно быть другого кода —
  // иначе возможны трудноуловимые баги с разлогином пользователей.
  // getUser() обращается к Auth-серверу и валидирует токен (в отличие от getSession()).
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  // Неавторизованного — с приватных роутов на вход.
  if (!user && isProtectedPath(pathname)) {
    return redirectKeepingCookies(request, supabaseResponse, LOGIN_ROUTE);
  }

  // Авторизованного — со страниц входа/регистрации в кабинет.
  if (user && isGuestOnlyPath(pathname)) {
    return redirectKeepingCookies(request, supabaseResponse, DEFAULT_AUTHED_ROUTE);
  }

  return supabaseResponse;
}

/**
 * Делает redirect, перенося cookie из supabaseResponse — чтобы не потерять
 * только что обновлённые middleware токены сессии.
 */
function redirectKeepingCookies(
  request: NextRequest,
  supabaseResponse: NextResponse,
  pathname: string,
): NextResponse {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  const redirectResponse = NextResponse.redirect(url);
  supabaseResponse.cookies.getAll().forEach((cookie) => {
    redirectResponse.cookies.set(cookie);
  });
  return redirectResponse;
}
