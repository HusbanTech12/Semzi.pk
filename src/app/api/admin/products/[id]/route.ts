import { NextResponse } from "next/server";
import { isAdminAuthError, requireAdmin } from "@/lib/admin-auth";
import {
  getAdminProductById,
  updateAdminProduct,
  deleteAdminProduct,
} from "@/lib/admin-queries";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const gate = await requireAdmin();
    if (isAdminAuthError(gate)) return gate.error;

    const { id } = await context.params;
    const productId = parseInt(id, 10);
    const product = await getAdminProductById(productId);

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ product });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const gate = await requireAdmin();
    if (isAdminAuthError(gate)) return gate.error;

    const { id } = await context.params;
    const productId = parseInt(id, 10);
    const body = await request.json();
    const product = await updateAdminProduct(productId, body);

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ product });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const gate = await requireAdmin();
    if (isAdminAuthError(gate)) return gate.error;

    const { id } = await context.params;
    const productId = parseInt(id, 10);
    await deleteAdminProduct(productId);
    return NextResponse.json({ success: true });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
