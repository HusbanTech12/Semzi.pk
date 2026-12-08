import { NextResponse } from "next/server";
import { isAdminAuthError, requireAdmin } from "@/lib/admin-auth";
import { getAdminOrders, updateOrderStatus } from "@/lib/admin-queries";

export async function GET() {
  try {
    const gate = await requireAdmin();
    if (isAdminAuthError(gate)) return gate.error;

    const orders = await getAdminOrders();
    return NextResponse.json({ orders });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const gate = await requireAdmin();
    if (isAdminAuthError(gate)) return gate.error;

    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: "id and status are required" },
        { status: 400 }
      );
    }

    const orderId = typeof id === "string" ? parseInt(id, 10) : id;
    const updated = await updateOrderStatus(orderId, status);

    if (!updated) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({ order: updated });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
