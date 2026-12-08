import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getOrdersByUser } from "@/lib/db-queries";

/** List orders for the signed-in user only. Order create goes through /api/checkout. */
export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const orders = await getOrdersByUser(userId);
  return NextResponse.json({ orders });
}

export async function POST() {
  return NextResponse.json(
    { error: "Use POST /api/checkout to place orders" },
    { status: 405 }
  );
}
