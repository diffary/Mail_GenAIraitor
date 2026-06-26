import Link from "next/link";
import { redirect } from "next/navigation";

import { SiteHeader } from "@/components/landing/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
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
  const isPro = plan === "pro";

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader isAuthed />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10">
        <h1 className="mb-6 text-3xl font-bold tracking-tight">Профиль</h1>

        <Card>
          <CardHeader>
            <CardTitle>Аккаунт</CardTitle>
            <CardDescription>Данные вашей учётной записи</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-center justify-between gap-4 border-b pb-3">
                <span className="text-muted-foreground">Email</span>
                <span className="font-medium">{user.email}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Тариф</span>
                {isPro ? (
                  <Badge className="border-transparent bg-brand-gradient text-white">Pro</Badge>
                ) : (
                  <Badge variant="secondary">Free</Badge>
                )}
              </div>
            </div>

            <div className="rounded-xl bg-brand-soft p-4">
              <p className="text-sm text-muted-foreground">
                {isPro
                  ? "У вас активен Pro — доступны все возможности генератора."
                  : "На Free доступны базовые возможности. Оформите Pro для безлимитной генерации."}
              </p>
              <Button
                render={<Link href="/pricing" />}
                className="mt-3 rounded-full bg-brand-gradient text-white"
              >
                {isPro ? "Управлять тарифом" : "Перейти на Pro"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
