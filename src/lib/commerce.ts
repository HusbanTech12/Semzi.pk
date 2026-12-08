/** Prices stored as paise (cents): PKR 1 = 100. */

/** Free shipping at PKR 2,500 (Pakistan launch target). */
export const FREE_SHIPPING_THRESHOLD_CENTS = 250_000;
export const SHIPPING_CENTS = 80_000; // PKR 800

/**
 * Illustrative glycerin-bar set pricing (Audit PDF / AGENTS open decision).
 * Applied to units in the Hydrating Glycerin Bars collection until client
 * confirms final cost sheet.
 */
export const BUNDLE_COLLECTION = "Hydrating Glycerin Bars";
export const BUNDLE_DUO_CENTS = 129_900; // PKR 1,299 for 2 bars
export const BUNDLE_TRIO_CENTS = 189_900; // PKR 1,899 for 3 bars
export const BUNDLE_DISCOVERY_CENTS = 299_900; // PKR 2,999 for 5 bars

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

export type BundlePricedLine = {
  variantId: number;
  quantity: number;
  /** Full unit price before bundle discount. */
  listPriceCents: number;
  /** Unit price charged after set pricing. */
  priceCents: number;
  collection?: string | null;
};

/** Greedy set packing: Discovery (5) → Trio (3) → Duo (2). */
function packGlycerinSetCharge(unitCount: number): {
  bundledUnits: number;
  chargeCents: number;
} {
  let remaining = unitCount;
  let bundledUnits = 0;
  let chargeCents = 0;

  const discoverySets = Math.floor(remaining / 5);
  if (discoverySets > 0) {
    bundledUnits += discoverySets * 5;
    chargeCents += discoverySets * BUNDLE_DISCOVERY_CENTS;
    remaining -= discoverySets * 5;
  }
  if (remaining >= 3) {
    bundledUnits += 3;
    chargeCents += BUNDLE_TRIO_CENTS;
    remaining -= 3;
  }
  if (remaining >= 2) {
    bundledUnits += 2;
    chargeCents += BUNDLE_DUO_CENTS;
  }

  return { bundledUnits, chargeCents };
}

/**
 * Apply Duo / Trio / Discovery set pricing across glycerin-bar units.
 * Remaining units keep list price. Returns per-line charged unit prices
 * and total savings vs list.
 */
export function applyGlycerinBundlePricing(
  lines: BundlePricedLine[]
): { lines: BundlePricedLine[]; savingsCents: number } {
  type Unit = { lineIndex: number; listPriceCents: number };
  const units: Unit[] = [];

  lines.forEach((line, lineIndex) => {
    if (line.collection !== BUNDLE_COLLECTION) return;
    for (let i = 0; i < line.quantity; i++) {
      units.push({ lineIndex, listPriceCents: line.listPriceCents });
    }
  });

  if (units.length < 2) {
    return {
      lines: lines.map((line) => ({ ...line, priceCents: line.listPriceCents })),
      savingsCents: 0,
    };
  }

  const { bundledUnits, chargeCents } = packGlycerinSetCharge(units.length);
  if (bundledUnits === 0) {
    return {
      lines: lines.map((line) => ({ ...line, priceCents: line.listPriceCents })),
      savingsCents: 0,
    };
  }

  const unitCharge = new Array<number>(units.length);
  const baseShare = Math.floor(chargeCents / bundledUnits);
  let allocated = 0;
  for (let i = 0; i < units.length; i++) {
    if (i < bundledUnits) {
      unitCharge[i] = baseShare;
      allocated += baseShare;
    } else {
      unitCharge[i] = units[i].listPriceCents;
    }
  }
  // Put rounding remainder on the last bundled unit.
  if (bundledUnits > 0) {
    unitCharge[bundledUnits - 1] += chargeCents - allocated;
  }

  const lineTotals = lines.map((line) => ({
    listTotal: line.listPriceCents * line.quantity,
    chargedTotal: 0,
  }));
  units.forEach((unit, i) => {
    lineTotals[unit.lineIndex].chargedTotal += unitCharge[i];
  });

  const priced = lines.map((line, index) => {
    if (line.collection !== BUNDLE_COLLECTION || line.quantity < 1) {
      return { ...line, priceCents: line.listPriceCents };
    }
    return {
      ...line,
      priceCents: Math.round(lineTotals[index].chargedTotal / line.quantity),
    };
  });

  const listTotal = lines.reduce(
    (sum, line) => sum + line.listPriceCents * line.quantity,
    0
  );
  const chargedTotal = priced.reduce(
    (sum, line) => sum + line.priceCents * line.quantity,
    0
  );

  return {
    lines: priced,
    savingsCents: Math.max(0, listTotal - chargedTotal),
  };
}

/** Client-cart helper: savings for glycerin set pricing. */
export function calcBundleSavingsCents(
  items: {
    quantity: number;
    priceCents: number;
    collection?: string | null;
  }[]
): number {
  const lines: BundlePricedLine[] = items.map((item, index) => ({
    variantId: index + 1,
    quantity: item.quantity,
    listPriceCents: item.priceCents,
    priceCents: item.priceCents,
    collection: item.collection,
  }));
  return applyGlycerinBundlePricing(lines).savingsCents;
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
