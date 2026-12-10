import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { createOrder } from "@/lib/db-queries";
import { normalizeShippingAddress } from "@/lib/commerce";

const ALLOWED_PAYMENT_METHODS = new Set([
  "cod",
  "jazzcash",
  "easypaisa",
  "bank_transfer",
  "ubl_card",
  // legacy alias from earlier “Bank Card” option
  "card",
]);

function validateCheckoutAddress(
  raw: Record<string, unknown> | null | undefined
): string | null {
  const address = normalizeShippingAddress(raw);
  if (!address) return "Shipping address is required";

  if (!address.firstName?.trim()) return "First name is required";
  if (!address.lastName?.trim()) return "Last name is required";
  if (!address.phone?.trim()) return "Phone is required";
  if (!address.email?.trim()) return "Email is required";
  if (!address.line1?.trim()) return "Street address is required";
  if (!address.city?.trim()) return "City is required";

  const method = address.paymentMethod?.trim() || "cod";
  if (!ALLOWED_PAYMENT_METHODS.has(method)) {
    return "Invalid payment method";
  }

  return null;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId: clerkUserId } = await auth();

    const items = Array.isArray(body.items) ? body.items : [];
    if (items.length === 0) {
      return NextResponse.json(
        { success: false, error: "Cart is empty" },
        { status: 400 }
      );
    }

    const shippingRaw =
      body.shippingAddress && typeof body.shippingAddress === "object"
        ? (body.shippingAddress as Record<string, unknown>)
        : null;

    const addressError = validateCheckoutAddress(shippingRaw);
    if (addressError) {
      return NextResponse.json(
        { success: false, error: addressError },
        { status: 400 }
      );
    }

    const normalized = normalizeShippingAddress(shippingRaw);
    if (normalized && !normalized.paymentMethod) {
      normalized.paymentMethod = "cod";
    }

    const couponCode =
      typeof body.couponCode === "string" ? body.couponCode.trim() : null;

    const orderId = await createOrder({
      // Never trust body.userId — session only (guests = null)
      userId: clerkUserId ?? undefined,
      shippingAddress: normalized,
      couponCode: couponCode || null,
      items: items.map(
        (item: {
          variantId: number;
          productId?: number;
          quantity: number;
        }) => ({
          variantId: Number(item.variantId),
          productId:
            item.productId !== undefined ? Number(item.productId) : undefined,
          quantity: Number(item.quantity),
        })
      ),
    });

    return NextResponse.json({
      success: true,
      orderId,
      orderNumber: `SEMZI-${orderId.toString().padStart(4, "0")}`,
    });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Failed to create order";
    console.error("Checkout error:", e);
    const status =
      message.includes("Insufficient stock") ||
      message.includes("No variant") ||
      message.includes("Invalid item") ||
      message.includes("must include") ||
      message.includes("coupon") ||
      message.includes("Coupon") ||
      message.includes("welcome")
        ? 400
        : 500;
    return NextResponse.json({ success: false, error: message }, { status });
  }
}
