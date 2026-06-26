import Link from "next/link";
import { redirect } from "next/navigation";

import { EmailGenerator } from "@/components/dashboard/email-generator";
import { LogoutButton } from "@/components/shared/logout-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LOGIN_ROUTE } from "@/lib/auth/routes";
import { getUserPlan } from "@/lib/billing/plan";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Защита уровня страницы (middleware тоже редиректит — это второй рубеж).
  if (!user) {
    redirect(LOGIN_ROUTE);
  }

  const plan = getUserPlan(user.user_metadata);

  return (
    <div className="mx-auto flex min-h-svh max-w-6xl flex-col gap-6 px-4 py-10">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">Личный кабинет</h1>
            {plan === "pro" ? (
              <Badge className="border-transparent bg-brand-gradient text-white">Pro</Badge>
            ) : (
              <Badge variant="secondary">Free</Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" render={<Link href="/pricing" />}>
            Тарифы
          </Button>
          <Button variant="ghost" size="sm" render={<Link href="/profile" />}>
            Профиль
          </Button>
          <LogoutButton />
        </div>
      </header>

      <EmailGenerator />
    </div>
  );
}
