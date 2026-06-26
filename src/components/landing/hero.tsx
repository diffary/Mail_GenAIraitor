import Link from "next/link";

import { Button } from "@/components/ui/button";

export function Hero({ isAuthed = false }: { isAuthed?: boolean }) {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 pb-16 pt-20 text-center sm:pt-28">
      <span className="rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground">
        AI-генератор email-писем
      </span>

      <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
        Письма, которые пишут себя
      </h1>

      <p className="max-w-xl text-balance text-lg text-muted-foreground">
        Опишите тему, выберите тон и длину — и получите готовое письмо за секунды.
        Без шаблонов и мучений с формулировками.
      </p>

      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        {isAuthed ? (
          <Button render={<Link href="/dashboard" />} size="lg">
            Открыть кабинет
          </Button>
        ) : (
          <>
            <Button render={<Link href="/signup" />} size="lg">
              Начать бесплатно
            </Button>
            <Button render={<Link href="/login" />} size="lg" variant="outline">
              Войти
            </Button>
          </>
        )}
      </div>
    </section>
  );
}
