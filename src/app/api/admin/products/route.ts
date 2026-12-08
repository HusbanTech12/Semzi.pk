import { NextResponse } from "next/server";
import { isAdminAuthError, requireAdmin } from "@/lib/admin-auth";
import { getAdminProducts, createAdminProduct } from "@/lib/admin-queries";

export async function GET() {
  try {
    const gate = await requireAdmin();
    if (isAdminAuthError(gate)) return gate.error;

    const products = await getAdminProducts();
    return NextResponse.json({ products });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const gate = await requireAdmin();
    if (isAdminAuthError(gate)) return gate.error;

    const body = await request.json();
    const product = await createAdminProduct(body);
    return NextResponse.json({ id: product }, { status: 201 });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
