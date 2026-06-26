import { type NextRequest } from "next/server";

import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Применяем ко всем путям, кроме:
     * - _next/static (статика сборки)
     * - _next/image (оптимизация изображений)
     * - favicon.ico
     * - файлов изображений
     * При необходимости список можно расширить.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
