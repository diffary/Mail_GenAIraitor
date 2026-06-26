import Link from "next/link";

import { Button } from "@/components/ui/button";

export function FinalCta({ isAuthed = false }: { isAuthed?: boolean }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20">
      <div className="overflow-hidden rounded-[2rem] bg-brand-gradient px-6 py-20 text-center shadow-brand">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-6">
          <h2 className="text-balance text-3xl font-extrabold text-white sm:text-4xl">
            Перестаньте смотреть на пустой экран
          </h2>
          <p className="max-w-md text-white/85">
            Создайте первое письмо прямо сейчас — это займёт меньше минуты.
          </p>
          <Button
            render={<Link href={isAuthed ? "/dashboard" : "/signup"} />}
            size="lg"
            className="h-12 rounded-full bg-white px-8 text-base font-semibold text-foreground hover:bg-white/90"
          >
            {isAuthed ? "Открыть кабинет" : "Начать бесплатно"}
          </Button>
        </div>
      </div>
    </section>
  );
}
