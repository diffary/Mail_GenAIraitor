"use client";

import { Check, CreditCard, Loader2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { upgradeToPro } from "@/lib/billing/actions";
import { PRO_PLAN } from "@/lib/billing/plans";
import { cn } from "@/lib/utils";

type Step = "confirm" | "processing" | "success" | "error";

export function UpgradeDialog({ className }: { className?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("confirm");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleOpenChange(next: boolean) {
    setOpen(next);
    // Сброс состояния при закрытии, чтобы при повторном открытии был шаг confirm.
    if (!next) {
      setTimeout(() => {
        setStep("confirm");
        setErrorMessage(null);
      }, 200);
    }
  }

  async function handleConfirm() {
    setStep("processing");
    setErrorMessage(null);

    // Имитация обработки платежа.
    await new Promise((resolve) => setTimeout(resolve, 1400));

    const result = await upgradeToPro();

    if ("error" in result) {
      setErrorMessage(result.error);
      setStep("error");
      return;
    }

    setStep("success");
    router.refresh();
  }

  return (
    <>
      <Button
        className={cn("rounded-full bg-brand-gradient text-white", className)}
        onClick={() => setOpen(true)}
      >
        <Sparkles />
        Оформить Pro
      </Button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent>
          {step === "confirm" ? (
            <>
              <DialogHeader>
                <DialogTitle>Оформление Pro</DialogTitle>
                <DialogDescription>
                  {PRO_PLAN.price} / {PRO_PLAN.period}. Это демонстрация — реальная оплата
                  не взимается.
                </DialogDescription>
              </DialogHeader>

              <ul className="flex flex-col gap-2 text-sm">
                {PRO_PLAN.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="size-4 text-emerald-600 dark:text-emerald-400" />
                    {feature}
                  </li>
                ))}
              </ul>

              <DialogFooter>
                <Button variant="outline" onClick={() => handleOpenChange(false)}>
                  Отмена
                </Button>
                <Button onClick={handleConfirm}>
                  <CreditCard />
                  Оплатить {PRO_PLAN.price}
                </Button>
              </DialogFooter>
            </>
          ) : null}

          {step === "processing" ? (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <Loader2 className="size-8 animate-spin text-muted-foreground" />
              <div>
                <p className="font-medium">Обрабатываем оплату…</p>
                <p className="text-sm text-muted-foreground">Это займёт пару секунд.</p>
              </div>
            </div>
          ) : null}

          {step === "success" ? (
            <div className="flex flex-col items-center gap-4 py-6 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-emerald-500/10">
                <Check className="size-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-lg font-semibold">Добро пожаловать в Pro! 🎉</p>
                <p className="text-sm text-muted-foreground">
                  Тариф обновлён. Статус виден в профиле и кабинете.
                </p>
              </div>
              <div className="flex w-full flex-col gap-2 sm:flex-row">
                <Button variant="outline" className="flex-1" onClick={() => handleOpenChange(false)}>
                  Закрыть
                </Button>
                <Button className="flex-1" render={<Link href="/dashboard" />}>
                  В кабинет
                </Button>
              </div>
            </div>
          ) : null}

          {step === "error" ? (
            <div className="flex flex-col gap-4 py-2 text-center">
              <DialogHeader>
                <DialogTitle>Не получилось</DialogTitle>
                <DialogDescription>{errorMessage}</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                {errorMessage?.includes("Войдите") ? (
                  <Button render={<Link href="/login" />}>Войти</Button>
                ) : (
                  <Button onClick={() => setStep("confirm")}>Попробовать снова</Button>
                )}
              </DialogFooter>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
