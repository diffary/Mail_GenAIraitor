/** Куда вести после успешного входа/регистрации. */
export const DEFAULT_AUTHED_ROUTE = "/dashboard";

/** Страница входа. */
export const LOGIN_ROUTE = "/login";

/**
 * Префиксы приватных роутов. Неавторизованный пользователь, попавший на любой
 * из них, редиректится на /login (логика — в middleware).
 */
export const PROTECTED_PREFIXES = ["/dashboard", "/profile"] as const;

/** Роуты только для гостей: авторизованного отсюда уводим в кабинет. */
export const GUEST_ONLY_PREFIXES = ["/login", "/register"] as const;

export function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function isGuestOnlyPath(pathname: string): boolean {
  return GUEST_ONLY_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}
