import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-brand-soft px-4 text-center">
      <p className="text-brand-gradient text-7xl font-extrabold sm:text-8xl">404</p>
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Страница не найдена</h1>
        <p className="max-w-md text-muted-foreground">
          Возможно, ссылка устарела или страница была перемещена.
        </p>
      </div>
      <Button
        render={<Link href="/" />}
        size="lg"
        className="h-12 rounded-full bg-brand-gradient px-8 text-base text-white shadow-brand"
      >
        На главную
      </Button>
    </div>
  );
}
