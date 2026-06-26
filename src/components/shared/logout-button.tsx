"use client";

import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";
import { signout } from "@/lib/auth/actions";
import { cn } from "@/lib/utils";

function SubmitButton({ className }: { className?: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="outline" size="sm" disabled={pending} className={className}>
      {pending ? "Выходим…" : "Выйти"}
    </Button>
  );
}

export function LogoutButton({ className }: { className?: string }) {
  return (
    <form action={signout} className={cn(className)}>
      <SubmitButton className={className} />
    </form>
  );
}
