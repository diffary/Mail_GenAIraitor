import Link from "next/link";

import { Button } from "@/components/ui/button";

export function Hero({ isAuthed = false }: { isAuthed?: boolean }) {
  return (
    <section className="bg-brand-soft">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 pb-20 pt-20 text-center sm:pt-28">
        <span className="rounded-full border border-primary/20 bg-background/70 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur">
          ✦ AI-генератор email-писем
        </span>

        <h1 className="text-balance text-5xl font-extrabold leading-[1.05] sm:text-6xl md:text-7xl">
          Письма, которые{" "}
          <span className="text-brand-gradient">пишут себя</span>
        </h1>

        <p className="max-w-xl text-balance text-lg text-muted-foreground">
          Опишите тему, выберите тон и длину — и получите готовое письмо за секунды.
          Без шаблонов и мучений с формулировками.
        </p>

        <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row">
          {isAuthed ? (
            <Button
              render={<Link href="/dashboard" />}
              size="lg"
              className="h-12 rounded-full bg-brand-gradient px-8 text-base text-white shadow-brand transition-transform hover:scale-[1.03]"
            >
              Открыть кабинет
            </Button>
          ) : (
            <>
              <Button
                render={<Link href="/signup" />}
                size="lg"
                className="h-12 rounded-full bg-brand-gradient px-8 text-base text-white shadow-brand transition-transform hover:scale-[1.03]"
              >
                Начать бесплатно
              </Button>
              <Button
                render={<Link href="/login" />}
                size="lg"
                variant="outline"
                className="h-12 rounded-full px-8 text-base"
              >
                Войти
              </Button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
