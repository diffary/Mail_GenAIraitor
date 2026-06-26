import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({
  className,
  href = "/",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "font-heading text-brand-gradient text-xl font-extrabold tracking-tight",
        className,
      )}
    >
      Mail GenAIrator
    </Link>
  );
}
