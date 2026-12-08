import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { carts, cartItems } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const cart = await db
    .select()
    .from(carts)
    .where(eq(carts.userId, userId))
    .limit(1);

  if (cart.length === 0) {
    return NextResponse.json({ items: [] });
  }

  const items = await db
    .select()
    .from(cartItems)
    .where(eq(cartItems.cartId, cart[0].id));

  return NextResponse.json({ items });
}

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const variantId = Number(body.variantId);
  const quantity = Number(body.quantity);

  if (!Number.isFinite(variantId) || !Number.isFinite(quantity) || quantity < 1) {
    return NextResponse.json({ error: "Invalid cart item" }, { status: 400 });
  }

  const existingCart = await db
    .select()
    .from(carts)
    .where(eq(carts.userId, userId))
    .limit(1);

  let cartId: number;
  if (existingCart.length === 0) {
    const [newCart] = await db
      .insert(carts)
      .values({ userId })
      .returning({ id: carts.id });
    cartId = newCart.id;
  } else {
    cartId = existingCart[0].id;
  }

  const existing = await db
    .select()
    .from(cartItems)
    .where(
      and(eq(cartItems.cartId, cartId), eq(cartItems.variantId, variantId))
    )
    .limit(1);

  if (existing.length > 0) {
    await db
      .update(cartItems)
      .set({ quantity: existing[0].quantity + quantity })
      .where(eq(cartItems.id, existing[0].id));
  } else {
    await db.insert(cartItems).values({ cartId, variantId, quantity });
  }

  return NextResponse.json({ success: true });
}
