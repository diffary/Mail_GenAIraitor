import Link from "next/link";

import { Button } from "@/components/ui/button";

export function SiteHeader({ isAuthed = false }: { isAuthed?: boolean }) {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="font-semibold tracking-tight">
          Mail GenAIrator
        </Link>
        <nav className="flex items-center gap-2">
          <Button
            render={<Link href="/pricing" />}
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Тарифы
          </Button>
          {isAuthed ? (
            <>
              <Button render={<Link href="/profile" />} variant="ghost" size="sm">
                Профиль
              </Button>
              <Button
                render={<Link href="/dashboard" />}
                size="sm"
                className="rounded-full bg-brand-gradient text-white"
              >
                Кабинет
              </Button>
            </>
          ) : (
            <>
              <Button render={<Link href="/login" />} variant="ghost" size="sm">
                Войти
              </Button>
              <Button
                render={<Link href="/signup" />}
                size="sm"
                className="rounded-full bg-brand-gradient text-white"
              >
                Начать
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
