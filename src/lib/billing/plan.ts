export type PlanId = "free" | "pro";

/** Достаёт план пользователя из user_metadata. По умолчанию — free. */
export function getUserPlan(
  metadata: Record<string, unknown> | null | undefined,
): PlanId {
  return metadata?.plan === "pro" ? "pro" : "free";
}
