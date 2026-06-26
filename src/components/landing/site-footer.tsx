import Link from "next/link";

import { Logo } from "@/components/shared/logo";

export function SiteFooter({ isAuthed = false }: { isAuthed?: boolean }) {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row">
        <Logo className="text-base" />
        <nav className="flex items-center gap-6">
          <Link href="/pricing" className="transition-colors hover:text-foreground">
            Тарифы
          </Link>
          {isAuthed ? (
            <>
              <Link href="/dashboard" className="transition-colors hover:text-foreground">
                Кабинет
              </Link>
              <Link href="/profile" className="transition-colors hover:text-foreground">
                Профиль
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="transition-colors hover:text-foreground">
                Войти
              </Link>
              <Link href="/signup" className="transition-colors hover:text-foreground">
                Регистрация
              </Link>
            </>
          )}
        </nav>
        <span>© 2026 Mail GenAIrator</span>
      </div>
    </footer>
  );
}
