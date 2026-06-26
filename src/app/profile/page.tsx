import Link from "next/link";
import { redirect } from "next/navigation";

import { LogoutButton } from "@/components/shared/logout-button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LOGIN_ROUTE } from "@/lib/auth/routes";
import { getUserPlan } from "@/lib/billing/plan";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Профиль — Mail GenAIrator" };

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(LOGIN_ROUTE);
  }

  const plan = getUserPlan(user.user_metadata);

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-md flex-col justify-center gap-4 px-4 py-10">
      <Card>
        <CardHeader>
          <CardTitle>Профиль</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Email</span>
              <span className="font-medium">{user.email}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Тариф</span>
              {plan === "pro" ? (
                <Badge className="border-transparent bg-brand-gradient text-white">Pro</Badge>
              ) : (
                <Badge variant="secondary">Free</Badge>
              )}
            </div>
          </div>

          <LogoutButton className="w-full" />
        </CardContent>
      </Card>

      <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
        <Link href="/dashboard" className="transition-colors hover:text-foreground">
          В кабинет
        </Link>
        <span aria-hidden>·</span>
        <Link href="/pricing" className="transition-colors hover:text-foreground">
          Тарифы
        </Link>
      </div>
    </div>
  );
}
