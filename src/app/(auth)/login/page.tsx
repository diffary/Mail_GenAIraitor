import { LoginForm } from "@/components/auth/login-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ registered?: string }>;
}) {
  const { registered } = await searchParams;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Вход</CardTitle>
        <CardDescription>Войдите, чтобы генерировать письма</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {registered ? (
          <p className="rounded-md bg-emerald-500/10 px-3 py-2 text-sm text-emerald-600 dark:text-emerald-400">
            Аккаунт создан. Если включено подтверждение email — проверьте почту, затем войдите.
          </p>
        ) : null}
        <LoginForm />
      </CardContent>
    </Card>
  );
}
