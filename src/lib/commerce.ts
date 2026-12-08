/** Prices stored as paise (cents): PKR 1 = 100. */

/** Free shipping at PKR 2,500 (Pakistan launch target). */
export const FREE_SHIPPING_THRESHOLD_CENTS = 250_000;
export const SHIPPING_CENTS = 80_000; // PKR 800

export function calcShippingCents(subtotalCents: number): number {
  return subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : SHIPPING_CENTS;
}

export function formatOrderPkr(cents: number): string {
  return `PKR ${(cents / 100).toLocaleString("en-PK")}`;
}

/** Human threshold for UI copy (e.g. "PKR 2,500"). */
export function formatFreeShippingThreshold(): string {
  return formatOrderPkr(FREE_SHIPPING_THRESHOLD_CENTS);
}

export type NormalizedShippingAddress = {
  firstName?: string;
  lastName?: string;
  name: string;
  email?: string;
  phone?: string;
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode: string;
  paymentMethod?: string;
  [key: string]: unknown;
};

/** Normalize checkout / legacy address shapes for admin UI. */
export function normalizeShippingAddress(
  raw: Record<string, unknown> | null | undefined
): NormalizedShippingAddress | null {
  if (!raw || typeof raw !== "object") return null;

  const firstName =
    typeof raw.firstName === "string" ? raw.firstName.trim() : "";
  const lastName = typeof raw.lastName === "string" ? raw.lastName.trim() : "";
  const nameFromParts = `${firstName} ${lastName}`.trim();
  const name =
    (typeof raw.name === "string" && raw.name.trim()) || nameFromParts || "Customer";

  const line1 =
    (typeof raw.line1 === "string" && raw.line1.trim()) ||
    (typeof raw.address === "string" && raw.address.trim()) ||
    "";

  const line2 =
    (typeof raw.line2 === "string" && raw.line2.trim()) ||
    (typeof raw.apartment === "string" && raw.apartment.trim()) ||
    undefined;

  const postalCode =
    (typeof raw.postalCode === "string" && raw.postalCode.trim()) ||
    (typeof raw.zip === "string" && raw.zip.trim()) ||
    "";

  return {
    ...raw,
    firstName: firstName || undefined,
    lastName: lastName || undefined,
    name,
    email: typeof raw.email === "string" ? raw.email.trim() : undefined,
    phone: typeof raw.phone === "string" ? raw.phone.trim() : undefined,
    line1,
    line2: line2 || undefined,
    city: typeof raw.city === "string" ? raw.city.trim() : "",
    state: typeof raw.state === "string" ? raw.state.trim() : undefined,
    postalCode,
    paymentMethod:
      typeof raw.paymentMethod === "string" ? raw.paymentMethod : undefined,
  };
}
