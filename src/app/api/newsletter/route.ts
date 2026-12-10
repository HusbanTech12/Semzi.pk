import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { subscribeNewsletter, WELCOME_PERCENT_OFF } from "@/lib/coupons";
import { validateEmail } from "@/lib/form-validation";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const email = typeof body.email === "string" ? body.email : "";
    const source =
      typeof body.source === "string" ? body.source : "site";

    const emailError = validateEmail(email);
    if (emailError) {
      return NextResponse.json(
        { success: false, error: emailError },
        { status: 400 }
      );
    }

    const result = await subscribeNewsletter({ email, source });

    return NextResponse.json({
      success: true,
      alreadySubscribed: result.alreadySubscribed,
      couponCode: result.couponCode,
      percentOff: WELCOME_PERCENT_OFF,
      message: result.alreadySubscribed
        ? `You're already on the list. Use code ${result.couponCode} for ${WELCOME_PERCENT_OFF}% off your first order.`
        : `Welcome — use code ${result.couponCode} for ${WELCOME_PERCENT_OFF}% off your first order at checkout.`,
    });
  } catch (e: unknown) {
    console.error("Newsletter API error:", e);
    const message =
      e instanceof Error ? e.message : "Failed to subscribe";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
