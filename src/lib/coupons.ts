import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  couponRedemptions,
  coupons,
  newsletterSubscribers,
  orders,
} from "@/db/schema";

export const WELCOME_COUPON_CODE = "SEMZI10";
export const WELCOME_PERCENT_OFF = 10;

function normalizeCode(code: string): string {
  return code.trim().toUpperCase();
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function calcPercentDiscount(
  subtotalCents: number,
  percentOff: number
): number {
  if (subtotalCents <= 0 || percentOff <= 0) return 0;
  return Math.min(
    subtotalCents,
    Math.round((subtotalCents * percentOff) / 100)
  );
}

/** Ensure the shared welcome coupon row exists (idempotent). */
export async function ensureWelcomeCoupon(): Promise<void> {
  const existing = await db
    .select({ id: coupons.id })
    .from(coupons)
    .where(sql`upper(${coupons.code}) = ${WELCOME_COUPON_CODE}`)
    .limit(1);

  if (existing.length) return;

  await db.insert(coupons).values({
    code: WELCOME_COUPON_CODE,
    description: "Newsletter welcome — 10% off first order",
    percentOff: WELCOME_PERCENT_OFF,
    perEmailOnce: true,
    firstOrderOnly: true,
    isActive: true,
  });
}

export async function subscribeNewsletter(input: {
  email: string;
  source?: string;
}): Promise<{ email: string; couponCode: string; alreadySubscribed: boolean }> {
  const email = normalizeEmail(input.email);
  if (!email || !email.includes("@")) {
    throw new Error("Enter a valid email address.");
  }

  await ensureWelcomeCoupon();

  const existing = await db
    .select()
    .from(newsletterSubscribers)
    .where(eq(newsletterSubscribers.email, email))
    .limit(1);

  if (existing[0]) {
    return {
      email,
      couponCode: existing[0].couponCode ?? WELCOME_COUPON_CODE,
      alreadySubscribed: true,
    };
  }

  await db.insert(newsletterSubscribers).values({
    email,
    source: input.source ?? "site",
    couponCode: WELCOME_COUPON_CODE,
  });

  return {
    email,
    couponCode: WELCOME_COUPON_CODE,
    alreadySubscribed: false,
  };
}

export type CouponQuote = {
  couponId: number;
  code: string;
  discountCents: number;
  percentOff: number | null;
};

/**
 * Validate a coupon for checkout. Throws a customer-safe Error on failure.
 */
export async function quoteCoupon(input: {
  code: string;
  email: string;
  subtotalCents: number;
  userId?: string | null;
}): Promise<CouponQuote> {
  const code = normalizeCode(input.code);
  const email = normalizeEmail(input.email);

  if (!code) throw new Error("Enter a coupon code.");
  if (!email) throw new Error("Email is required to apply a coupon.");
  if (input.subtotalCents <= 0) throw new Error("Cart is empty.");

  const [coupon] = await db
    .select()
    .from(coupons)
    .where(sql`upper(${coupons.code}) = ${code}`)
    .limit(1);

  if (!coupon || !coupon.isActive) {
    throw new Error("That coupon code is not valid.");
  }

  if (coupon.expiresAt && coupon.expiresAt.getTime() < Date.now()) {
    throw new Error("That coupon has expired.");
  }

  if (
    coupon.maxRedemptions != null &&
    coupon.redemptionCount >= coupon.maxRedemptions
  ) {
    throw new Error("That coupon has reached its redemption limit.");
  }

  if (coupon.perEmailOnce) {
    const prior = await db
      .select({ id: couponRedemptions.id })
      .from(couponRedemptions)
      .where(
        and(
          eq(couponRedemptions.couponId, coupon.id),
          sql`lower(${couponRedemptions.email}) = ${email}`
        )
      )
      .limit(1);
    if (prior.length) {
      throw new Error("This welcome coupon was already used with this email.");
    }
  }

  if (coupon.firstOrderOnly && input.userId) {
    const priorOrders = await db
      .select({ id: orders.id })
      .from(orders)
      .where(eq(orders.userId, input.userId))
      .limit(1);
    if (priorOrders.length) {
      throw new Error("This coupon is for first orders only.");
    }
  }

  let discountCents = 0;
  if (coupon.percentOff && coupon.percentOff > 0) {
    discountCents = calcPercentDiscount(
      input.subtotalCents,
      coupon.percentOff
    );
  } else if (coupon.amountOffCents && coupon.amountOffCents > 0) {
    discountCents = Math.min(input.subtotalCents, coupon.amountOffCents);
  }

  if (discountCents <= 0) {
    throw new Error("That coupon cannot be applied to this order.");
  }

  return {
    couponId: coupon.id,
    code: coupon.code,
    discountCents,
    percentOff: coupon.percentOff,
  };
}

export async function recordCouponRedemption(input: {
  couponId: number;
  orderId: number;
  email: string;
  discountCents: number;
}): Promise<void> {
  await db.insert(couponRedemptions).values({
    couponId: input.couponId,
    orderId: input.orderId,
    email: normalizeEmail(input.email),
    discountCents: input.discountCents,
  });

  await db
    .update(coupons)
    .set({
      redemptionCount: sql`${coupons.redemptionCount} + 1`,
    })
    .where(eq(coupons.id, input.couponId));
}
