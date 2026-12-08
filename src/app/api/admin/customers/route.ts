import { NextResponse } from "next/server";
import { isAdminAuthError, requireAdmin } from "@/lib/admin-auth";
import { getAdminCustomers } from "@/lib/admin-queries";

export async function GET() {
  try {
    const gate = await requireAdmin();
    if (isAdminAuthError(gate)) return gate.error;

    const customers = await getAdminCustomers();
    return NextResponse.json({ customers });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
