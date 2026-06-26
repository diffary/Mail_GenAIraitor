import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-muted-foreground">404</p>
        <h1 className="text-3xl font-semibold tracking-tight">Страница не найдена</h1>
        <p className="max-w-md text-muted-foreground">
          Возможно, ссылка устарела или страница была перемещена.
        </p>
      </div>
      <Button render={<Link href="/" />}>На главную</Button>
    </div>
  );
}
