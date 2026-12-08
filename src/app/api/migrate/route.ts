import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { isAdminUserId } from "@/lib/admin-auth";

/**
 * One-off schema migrate. Requires ADMIN + MIGRATE_SECRET.
 * Returns 404 when unauthorized so the route is not discoverable.
 */
export async function GET(request: NextRequest) {
  const secret =
    request.nextUrl.searchParams.get("secret") ??
    request.headers.get("x-migrate-secret");

  const expected = process.env.MIGRATE_SECRET?.trim();
  if (!expected || secret !== expected) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { userId } = await auth();
  if (!isAdminUserId(userId)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { default: postgres } = await import("postgres");
  const { readFileSync } = await import("fs");
  const { join } = await import("path");

  const sql = postgres(process.env.DATABASE_URL!, {
    ssl: "require",
    idle_timeout: 30,
  });

  try {
    const migration = readFileSync(
      join(process.cwd(), "drizzle/0000_sticky_blockbuster.sql"),
      "utf8"
    );
    const statements = migration
      .split("--> statement-breakpoint")
      .map((s) => s.trim())
      .filter(Boolean);

    for (const stmt of statements) {
      await sql.unsafe(stmt);
    }

    await sql.end();
    return NextResponse.json({ success: true, message: "Migration completed" });
  } catch (e: unknown) {
    await sql.end().catch(() => {});
    const message = e instanceof Error ? e.message : "Migration failed";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
