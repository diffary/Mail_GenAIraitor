"use client";

import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { UpgradeDialog } from "@/components/pricing/upgrade-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { downgradeToFree } from "@/lib/billing/actions";
import type { PlanId } from "@/lib/billing/plan";
import { PLANS } from "@/lib/billing/plans";
import { cn } from "@/lib/utils";

export function PricingPlans({
  currentPlan,
  className,
}: {
  currentPlan: PlanId;
  className?: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleDowngrade() {
    startTransition(async () => {
      await downgradeToFree();
      router.refresh();
    });
  }

  return (
    <div className={cn("grid gap-6 sm:grid-cols-2", className)}>
      {PLANS.map((plan) => {
        const isCurrent = plan.id === currentPlan;

        return (
          <Card
            key={plan.id}
            className={cn(
              "flex flex-col rounded-2xl",
              plan.highlighted && "border-2 border-primary shadow-brand",
            )}
          >
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                {isCurrent ? (
                  <Badge variant="secondary">Ваш план</Badge>
                ) : plan.highlighted ? (
                  <Badge className="border-transparent bg-brand-gradient text-white">
                    Популярный
                  </Badge>
                ) : null}
              </div>
              <CardDescription>{plan.description}</CardDescription>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-3xl font-semibold tracking-tight">{plan.price}</span>
                <span className="text-sm text-muted-foreground">/ {plan.period}</span>
              </div>
            </CardHeader>

            <CardContent className="flex-1">
              <ul className="flex flex-col gap-2 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter>
              {plan.id === "free" ? (
                currentPlan === "pro" ? (
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleDowngrade}
                    disabled={isPending}
                  >
                    {isPending ? "Переключаем…" : "Перейти на Free"}
                  </Button>
                ) : (
                  <Button variant="outline" className="w-full" disabled>
                    Текущий план
                  </Button>
                )
              ) : isCurrent ? (
                <Button className="w-full" disabled>
                  <Check />
                  Активен
                </Button>
              ) : (
                <UpgradeDialog className="w-full" />
              )}
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
