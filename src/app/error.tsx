"use client";

import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";

/**
 * Error boundary уровня приложения. Ловит ошибки рендера в любой странице под app/
 * (включая dashboard и auth) и показывает понятный fallback вместо белого экрана.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-muted-foreground">Что-то пошло не так</p>
        <h1 className="text-3xl font-semibold tracking-tight">Произошла ошибка</h1>
        <p className="max-w-md text-muted-foreground">
          Не удалось отобразить страницу. Попробуйте ещё раз или вернитесь на главную.
        </p>
      </div>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button
          onClick={reset}
          className="rounded-full bg-brand-gradient text-white shadow-brand"
        >
          Попробовать снова
        </Button>
        <Button variant="outline" render={<Link href="/" />} className="rounded-full">
          На главную
        </Button>
      </div>
    </div>
  );
}
