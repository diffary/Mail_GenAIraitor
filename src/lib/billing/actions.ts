"use server";

import { revalidatePath } from "next/cache";

import type { PlanId } from "@/lib/billing/plan";
import { createClient } from "@/lib/supabase/server";

type ActionResult = { ok: true } | { error: string };

async function setPlan(plan: PlanId): Promise<ActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Войдите в аккаунт, чтобы изменить тариф." };
  }

  // Имитация апгрейда без Stripe: сохраняем план в user_metadata.
  const { error } = await supabase.auth.updateUser({ data: { plan } });
  if (error) {
    return { error: "Не удалось обновить тариф. Попробуйте позже." };
  }

  revalidatePath("/pricing");
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function upgradeToPro(): Promise<ActionResult> {
  return setPlan("pro");
}

export async function downgradeToFree(): Promise<ActionResult> {
  return setPlan("free");
}
