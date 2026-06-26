import { redirect } from "next/navigation";

import { EmailGenerator } from "@/components/dashboard/email-generator";
import { SiteHeader } from "@/components/landing/site-header";
import { Badge } from "@/components/ui/badge";
import { LOGIN_ROUTE } from "@/lib/auth/routes";
import { getUserPlan } from "@/lib/billing/plan";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(LOGIN_ROUTE);
  }

  const plan = getUserPlan(user.user_metadata);

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader isAuthed />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        <div className="mb-8 flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">Личный кабинет</h1>
            {plan === "pro" ? (
              <Badge className="border-transparent bg-brand-gradient text-white">Pro</Badge>
            ) : (
              <Badge variant="secondary">Free</Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>

        <EmailGenerator />
      </main>
    </div>
  );
}
