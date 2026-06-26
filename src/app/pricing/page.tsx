import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { PricingPlans } from "@/components/pricing/pricing-plans";
import { getUserPlan } from "@/lib/billing/plan";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Тарифы — Mail GenAIrator",
  description: "Выберите тариф: Free для знакомства или Pro для ежедневной работы.",
};

export default async function PricingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const currentPlan = getUserPlan(user?.user_metadata);
  const isAuthed = !!user;

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader isAuthed={isAuthed} />
      <main className="flex-1">
        <section className="mx-auto max-w-4xl px-4 py-20">
          <header className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Тарифы</h1>
            <p className="mt-3 text-muted-foreground">
              Начните бесплатно, перейдите на Pro, когда понадобится больше.
            </p>
          </header>

          <PricingPlans currentPlan={currentPlan} className="mt-12" />

          <p className="mt-8 text-center text-xs text-muted-foreground">
            Это демонстрация: оплата не интегрирована, апгрейд имитируется и сохраняется в вашем профиле.
          </p>
        </section>
      </main>
      <SiteFooter isAuthed={isAuthed} />
    </div>
  );
}
