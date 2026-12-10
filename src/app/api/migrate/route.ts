import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { isAdminUserId } from "@/lib/admin-auth";
import { readdirSync, readFileSync } from "fs";
import { join } from "path";

/**
 * Schema migrate. Requires ADMIN + MIGRATE_SECRET.
 * Runs every `drizzle/*.sql` file in sorted order (idempotent IF NOT EXISTS).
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

  const sql = postgres(process.env.DATABASE_URL!, {
    ssl: "require",
    idle_timeout: 30,
  });

  try {
    const drizzleDir = join(process.cwd(), "drizzle");
    const files = readdirSync(drizzleDir)
      .filter((f) => f.endsWith(".sql"))
      .sort();

    const ran: string[] = [];

    for (const file of files) {
      const migration = readFileSync(join(drizzleDir, file), "utf8");
      const statements = migration
        .split("--> statement-breakpoint")
        .map((s) => s.trim())
        .filter(Boolean);

      for (const stmt of statements) {
        await sql.unsafe(stmt);
      }
      ran.push(file);
    }

    await sql.end();
    return NextResponse.json({
      success: true,
      message: "Migration completed",
      files: ran,
    });
  } catch (e: unknown) {
    await sql.end().catch(() => {});
    const message = e instanceof Error ? e.message : "Migration failed";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
