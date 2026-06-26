import type { PlanId } from "@/lib/billing/plan";

export interface Plan {
  id: PlanId;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "навсегда",
    description: "Для знакомства с сервисом",
    features: [
      "До 5 писем в день",
      "Базовые тоны",
      "Демо-режим генерации",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$9",
    period: "в месяц",
    description: "Для ежедневной работы",
    features: [
      "Безлимитная генерация",
      "Все тоны и длины",
      "Генерация через Gemini",
      "Приоритетная скорость",
      "История писем",
    ],
    highlighted: true,
  },
];

export const PRO_PLAN = PLANS.find((p) => p.id === "pro")!;
