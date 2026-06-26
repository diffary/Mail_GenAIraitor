"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { DEFAULT_AUTHED_ROUTE, LOGIN_ROUTE } from "@/lib/auth/routes";
import { createClient } from "@/lib/supabase/server";
import { loginSchema, registerSchema } from "@/lib/validations/auth";

/** Состояние формы для useActionState: ошибка или её отсутствие. */
export type AuthFormState = { error: string } | null;

export async function login(
  _prevState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Проверьте введённые данные" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    return { error: "Неверный email или пароль" };
  }

  revalidatePath("/", "layout");
  redirect(DEFAULT_AUTHED_ROUTE);
}

export async function register(
  _prevState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = registerSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Проверьте введённые данные" };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp(parsed.data);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");

  // Если подтверждение email отключено — сразу есть сессия, ведём в кабинет.
  if (data.session) {
    redirect(DEFAULT_AUTHED_ROUTE);
  }

  // Иначе письмо с подтверждением отправлено — возвращаем на вход с подсказкой.
  redirect(`${LOGIN_ROUTE}?registered=1`);
}

export async function signout(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect(LOGIN_ROUTE);
}
