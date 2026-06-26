import Link from "next/link";

import { Button } from "@/components/ui/button";

export function FinalCta({ isAuthed = false }: { isAuthed?: boolean }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20">
      <div className="flex flex-col items-center gap-6 rounded-2xl border bg-muted/30 px-6 py-16 text-center">
        <h2 className="max-w-xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Перестаньте смотреть на пустой экран
        </h2>
        <p className="max-w-md text-muted-foreground">
          Создайте первое письмо прямо сейчас — это займёт меньше минуты.
        </p>
        <Button render={<Link href={isAuthed ? "/dashboard" : "/signup"} />} size="lg">
          {isAuthed ? "Открыть кабинет" : "Начать бесплатно"}
        </Button>
      </div>
    </section>
  );
}
