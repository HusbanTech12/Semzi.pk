import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

/** Comma-separated Clerk user IDs. Prefer server-only ADMIN_USER_IDS. */
export function getAdminUserIds(): string[] {
  const raw =
    process.env.ADMIN_USER_IDS?.trim() ||
    process.env.NEXT_PUBLIC_ADMIN_USER_IDS?.trim() ||
    "";
  return raw
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
}

export function isAdminUserId(userId: string | null | undefined): boolean {
  if (!userId) return false;
  const ids = getAdminUserIds();
  if (ids.length === 0) return false;
  return ids.includes(userId);
}

/** Client-safe check using public allowlist only. */
export function isPublicAdminUserId(userId: string | null | undefined): boolean {
  if (!userId) return false;
  const raw = process.env.NEXT_PUBLIC_ADMIN_USER_IDS?.trim() || "";
  const ids = raw
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  if (ids.length === 0) return false;
  return ids.includes(userId);
}

/**
 * Ensures the current Clerk session is an allowlisted admin.
 * Returns userId or a NextResponse error (401/403).
 */
export async function requireAdmin(): Promise<
  { userId: string } | { error: NextResponse }
> {
  const { userId } = await auth();
  if (!userId) {
    return {
      error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  if (!isAdminUserId(userId)) {
    return {
      error: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }
  return { userId };
}

export function isAdminAuthError(
  result: { userId: string } | { error: NextResponse }
): result is { error: NextResponse } {
  return "error" in result;
}
