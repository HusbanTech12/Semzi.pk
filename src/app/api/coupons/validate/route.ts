import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { quoteCoupon } from "@/lib/coupons";
import { validateEmail } from "@/lib/form-validation";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const code = typeof body.code === "string" ? body.code : "";
    const email = typeof body.email === "string" ? body.email : "";
    const subtotalCents = Number(body.subtotalCents);

    const emailError = validateEmail(email);
    if (emailError) {
      return NextResponse.json(
        { success: false, error: emailError },
        { status: 400 }
      );
    }
    if (!Number.isFinite(subtotalCents) || subtotalCents <= 0) {
      return NextResponse.json(
        { success: false, error: "Cart subtotal is required." },
        { status: 400 }
      );
    }

    const { userId } = await auth();
    const quote = await quoteCoupon({
      code,
      email,
      subtotalCents,
      userId,
    });

    return NextResponse.json({
      success: true,
      code: quote.code,
      discountCents: quote.discountCents,
      percentOff: quote.percentOff,
    });
  } catch (e: unknown) {
    const message =
      e instanceof Error ? e.message : "Could not validate coupon";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
