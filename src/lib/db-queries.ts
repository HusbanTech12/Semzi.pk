import { db } from "@/db";
import { products, productImages, productVariants, collections, orders, orderItems } from "@/db/schema";
import {
  products as catalogProducts,
  getCatalogImages,
  isLegacyProductImage,
} from "@/lib/products";
import {
  applyGlycerinBundlePricing,
  calcShippingCents,
  formatOrderPkr,
  normalizeShippingAddress,
  type BundlePricedLine,
} from "@/lib/commerce";
import { quoteCoupon, recordCouponRedemption } from "@/lib/coupons";
import type { OrderResult } from "@/lib/order-types";
import { eq, and, asc, desc, gte, sql } from "drizzle-orm";

export type { OrderResult } from "@/lib/order-types";

export interface ProductResult {
  id: number;
  /** Real `product_variants.id` when loaded from DB. */
  variantId?: number;
  slug: string;
  name: string;
  category: string;
  description: string;
  priceCents: number;
  compareAtPriceCents?: number;
  ingredients: string[];
  howToUse: string;
  caution: string;
  images: string[];
  badge?: string;
  tagline?: string;
  collection?: string;
  skinConcern?: string[];
  weightGrams?: number;
  volumeMl?: number;
  rating?: { average: number; count: number };
  pairsWithSlugs?: string[];
  bundleIncludes?: string[];
  inStock: boolean;
  createdAt?: string;
}

function catalogFallback(): ProductResult[] {
  return catalogProducts.map((product) => ({ ...product }));
}

async function withCatalogFallback(
  query: () => Promise<ProductResult[]>,
  fallback: () => ProductResult[] = catalogFallback
): Promise<ProductResult[]> {
  try {
    return await query();
  } catch (error) {
    console.error("Database product query failed; using catalog fallback.", error);
    return fallback();
  }
}

function mergeCatalogOnlyProducts(dbProducts: ProductResult[]): ProductResult[] {
  const bySlug = new Set(dbProducts.map((p) => p.slug));
  const extras = catalogProducts
    .filter((p) => !bySlug.has(p.slug))
    .map((p) => ({ ...p }) as ProductResult);
  return [...dbProducts, ...extras];
}

export async function getAllProducts(): Promise<ProductResult[]> {
  return withCatalogFallback(async () => {
    const rows = await getAllProductsRaw();
    return mergeCatalogOnlyProducts(Array.from(buildProductMap(rows).values()));
  });
}

function buildProductMap(rows: Awaited<ReturnType<typeof getAllProductsRaw>>): Map<number, ProductResult> {
  const map = new Map<number, ProductResult>();

  const catalogBySlug = new Map(catalogProducts.map((item) => [item.slug, item]));

  for (const row of rows) {
    const p = row.product;
    if (!map.has(p.id)) {
      const catalog =
        catalogBySlug.get(p.slug) ??
        (p.slug === "goat-milk-aloe-soap"
          ? catalogBySlug.get("nourish-goat-milk-aloe")
          : undefined);
      map.set(p.id, {
        id: p.id,
        slug: p.slug,
        name:
          p.slug === "radiance"
            ? (catalog?.name ?? "Radiance Cream Soap")
            : p.name,
        category: p.category ?? catalog?.category ?? "Artisan Soap",
        description:
          p.slug === "glycerin-duo" ||
          p.slug === "glycerin-trio" ||
          p.slug === "discovery-set"
            ? (catalog?.description ?? p.description ?? "")
            : (p.description ?? catalog?.description ?? ""),
        priceCents: p.priceCents,
        compareAtPriceCents:
          p.compareAtPriceCents ?? catalog?.compareAtPriceCents ?? undefined,
        ingredients: (p.ingredients ?? "").split(", ").filter(Boolean),
        howToUse: p.howToUse ?? catalog?.howToUse ?? "",
        caution: catalog?.caution ?? "",
        images: [],
        badge: catalog?.badge,
        tagline: catalog?.tagline ?? undefined,
        collection: row.collection?.name ?? catalog?.collection ?? undefined,
        skinConcern: catalog?.skinConcern,
        weightGrams: catalog?.weightGrams,
        volumeMl: catalog?.volumeMl,
        rating: catalog?.rating,
        pairsWithSlugs: catalog?.pairsWithSlugs,
        bundleIncludes: catalog?.bundleIncludes,
        inStock: true,
        createdAt: p.createdAt?.toISOString(),
      });
    }

    const entry = map.get(p.id)!;
    if (row.image && !entry.images.includes(row.image.url)) {
      entry.images.push(row.image.url);
    }

    if (row.variant) {
      if (entry.variantId === undefined) {
        entry.variantId = row.variant.id;
      }
      entry.priceCents = row.variant.priceCents;
      entry.inStock = row.variant.inventoryCount > 0;
    }
  }

  for (const entry of map.values()) {
    const catalog =
      catalogBySlug.get(entry.slug) ??
      (entry.slug === "goat-milk-aloe-soap"
        ? catalogBySlug.get("nourish-goat-milk-aloe")
        : undefined);
    if (
      entry.images.length > 0 &&
      entry.images.every(isLegacyProductImage)
    ) {
      const replacement = getCatalogImages(entry.slug);
      if (replacement.length > 0) {
        entry.images = [...replacement];
        continue;
      }
    }
    if (!catalog?.images?.length) continue;
    const preferCatalog =
      entry.slug === "nourish-goat-milk-aloe" ||
      entry.slug === "goat-milk-aloe-soap" ||
      entry.slug === "clarity" ||
      entry.slug === "balance" ||
      entry.slug === "restore" ||
      entry.slug === "radiance" ||
      entry.images.length === 0 ||
      entry.images.every((url) => url.startsWith("http"));
    if (preferCatalog) {
      entry.images = [...catalog.images];
    }
  }

  return map;
}

type AwaitedAllProductsRaw = {
  product: typeof products.$inferSelect;
  image: typeof productImages.$inferSelect | null;
  variant: typeof productVariants.$inferSelect | null;
  collection: typeof collections.$inferSelect | null;
}[];

async function getAllProductsRaw() {
  return db
    .select({
      product: products,
      image: productImages,
      variant: productVariants,
      collection: collections,
    })
    .from(products)
    .leftJoin(productImages, eq(productImages.productId, products.id))
    .leftJoin(productVariants, eq(productVariants.productId, products.id))
    .leftJoin(collections, eq(collections.id, products.collectionId))
    .where(eq(products.isActive, true))
    .orderBy(asc(products.id), asc(productImages.sortOrder), asc(productImages.id));
}

export async function getFeaturedProducts(): Promise<ProductResult[]> {
  return withCatalogFallback(async () => {
    const rows = await db
      .select({
        product: products,
        image: productImages,
        variant: productVariants,
        collection: collections,
      })
      .from(products)
      .leftJoin(productImages, eq(productImages.productId, products.id))
      .leftJoin(productVariants, eq(productVariants.productId, products.id))
      .leftJoin(collections, eq(collections.id, products.collectionId))
      .where(and(eq(products.isActive, true), eq(products.isFeatured, true)))
      .orderBy(asc(products.id), asc(productImages.sortOrder), asc(productImages.id));

    const featured = Array.from(buildProductMap(rows).values());
    if (featured.length > 0) return featured;

    return catalogFallback()
      .filter((p) => p.inStock && p.category !== "Shampoo" && p.category !== "Glycerin Soap")
      .slice(0, 4);
  });
}

export async function getRecentProducts(
  limit: number = 8
): Promise<ProductResult[]> {
  return withCatalogFallback(async () => {
    const rows = await db
      .select({
        product: products,
        image: productImages,
        variant: productVariants,
        collection: collections,
      })
      .from(products)
      .leftJoin(productImages, eq(productImages.productId, products.id))
      .leftJoin(productVariants, eq(productVariants.productId, products.id))
      .leftJoin(collections, eq(collections.id, products.collectionId))
      .where(eq(products.isActive, true))
      .orderBy(desc(products.createdAt))
      .limit(limit);

    return Array.from(buildProductMap(rows).values());
  }, () => catalogFallback().slice(0, limit));
}

export async function getProductBySlug(slug: string): Promise<ProductResult | undefined> {
  const all = await getAllProducts();
  return all.find((p) => p.slug === slug);
}

export async function getOrdersByUser(userId: string): Promise<OrderResult[]> {
  const rows = await db
    .select()
    .from(orders)
    .leftJoin(orderItems, eq(orderItems.orderId, orders.id))
    .where(eq(orders.userId, userId))
    .orderBy(desc(orders.createdAt));

  const map = new Map<number, OrderResult>();

  for (const row of rows) {
    const o = row.orders;
    if (!map.has(o.id)) {
      const created = o.createdAt ? new Date(o.createdAt) : null;
      map.set(o.id, {
        id: o.id,
        orderNumber: `SEMZI-${o.id.toString().padStart(4, "0")}`,
        date: created
          ? created.toLocaleDateString("en-PK", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })
          : "",
        status: o.status,
        total: formatOrderPkr(o.totalCents),
        items: 0,
      });
    }
    const entry = map.get(o.id)!;
    entry.items += row.order_items?.quantity ?? 0;
  }

  return Array.from(map.values());
}

type ResolvedVariant = {
  id: number;
  productId: number;
  slug: string;
  priceCents: number;
  inventoryCount: number;
  collectionName: string | null;
};

type DbExecutor = Pick<typeof db, "select" | "insert" | "update">;

function mapResolvedVariant(row: {
  id: number;
  productId: number;
  slug: string;
  priceCents: number;
  inventoryCount: number;
  collectionName: string | null;
}): ResolvedVariant {
  return {
    id: row.id,
    productId: row.productId,
    slug: row.slug,
    priceCents: row.priceCents,
    inventoryCount: row.inventoryCount,
    collectionName: row.collectionName,
  };
}

/** Lookup only — never auto-creates variants. */
async function resolveExistingVariant(
  tx: DbExecutor,
  item: {
    variantId: number;
    productId?: number;
  }
): Promise<ResolvedVariant> {
  const selectShape = {
    id: productVariants.id,
    productId: productVariants.productId,
    slug: products.slug,
    priceCents: productVariants.priceCents,
    inventoryCount: productVariants.inventoryCount,
    collectionName: collections.name,
  };

  const byVariant = await tx
    .select(selectShape)
    .from(productVariants)
    .innerJoin(products, eq(products.id, productVariants.productId))
    .leftJoin(collections, eq(collections.id, products.collectionId))
    .where(eq(productVariants.id, item.variantId))
    .limit(1);

  if (byVariant[0]) return mapResolvedVariant(byVariant[0]);

  const productId = item.productId;
  if (productId !== undefined) {
    const byProduct = await tx
      .select(selectShape)
      .from(productVariants)
      .innerJoin(products, eq(products.id, productVariants.productId))
      .leftJoin(collections, eq(collections.id, products.collectionId))
      .where(eq(productVariants.productId, productId))
      .limit(1);
    if (byProduct[0]) return mapResolvedVariant(byProduct[0]);
  }

  throw new Error(
    `No variant found for variantId=${item.variantId}` +
      (productId !== undefined ? ` productId=${productId}` : "")
  );
}

export async function createOrder(data: {
  userId?: string;
  /** Client totals are ignored — recalculated from DB. */
  subtotalCents?: number;
  shippingCents?: number;
  totalCents?: number;
  shippingAddress?: Record<string, unknown> | null;
  /** Optional newsletter / promo code — validated server-side. */
  couponCode?: string | null;
  items: {
    variantId: number;
    productId?: number;
    quantity: number;
    priceCents?: number;
  }[];
}): Promise<number> {
  if (!data.items.length) {
    throw new Error("Order must include at least one item");
  }

  const shippingAddress = normalizeShippingAddress(
    data.shippingAddress ?? undefined
  );

  type CreatedOrder = {
    id: number;
    couponId: number | null;
    discountCents: number;
    email: string;
  };

  const created = await db.transaction(async (tx): Promise<CreatedOrder> => {
    const listLines: BundlePricedLine[] = [];

    for (const item of data.items) {
      const quantity = Number(item.quantity);
      if (!Number.isFinite(quantity) || quantity < 1 || quantity > 99) {
        throw new Error("Invalid item quantity");
      }

      const variant = await resolveExistingVariant(tx, {
        variantId: Number(item.variantId),
        productId:
          item.productId !== undefined ? Number(item.productId) : undefined,
      });

      if (variant.inventoryCount < quantity) {
        throw new Error(
          `Insufficient stock for variant ${variant.id} (have ${variant.inventoryCount}, need ${quantity})`
        );
      }

      // Prefer catalog collection when DB join is null so set pricing still applies.
      const catalog = catalogProducts.find((p) => p.slug === variant.slug);
      const collectionName =
        variant.collectionName ?? catalog?.collection ?? null;

      listLines.push({
        variantId: variant.id,
        quantity,
        listPriceCents: variant.priceCents,
        priceCents: variant.priceCents,
        collection: collectionName,
      });
    }

    const { lines: pricedLines, savingsCents } =
      applyGlycerinBundlePricing(listLines);

    const listSubtotal = listLines.reduce(
      (sum, line) => sum + line.listPriceCents * line.quantity,
      0
    );
    const subtotalCents = Math.max(0, listSubtotal - savingsCents);

    let discountCents = 0;
    let appliedCouponCode: string | null = null;
    let appliedCouponId: number | null = null;

    const rawCoupon = data.couponCode?.trim();
    if (rawCoupon) {
      const email =
        typeof shippingAddress?.email === "string"
          ? shippingAddress.email
          : "";
      const quote = await quoteCoupon({
        code: rawCoupon,
        email,
        subtotalCents,
        userId: data.userId,
      });
      discountCents = quote.discountCents;
      appliedCouponCode = quote.code;
      appliedCouponId = quote.couponId;
    }

    const discountedSubtotal = Math.max(0, subtotalCents - discountCents);
    const shippingCents = calcShippingCents(discountedSubtotal);
    const totalCents = discountedSubtotal + shippingCents;

    const [order] = await tx
      .insert(orders)
      .values({
        userId: data.userId ?? null,
        status: "pending",
        subtotalCents,
        shippingCents,
        discountCents,
        couponCode: appliedCouponCode,
        totalCents,
        shippingAddress,
      })
      .returning({ id: orders.id });

    for (const line of pricedLines) {
      await tx.insert(orderItems).values({
        orderId: order.id,
        variantId: line.variantId,
        quantity: line.quantity,
        priceCentsAtPurchase: line.priceCents,
      });

      const decremented = await tx
        .update(productVariants)
        .set({
          inventoryCount: sql`${productVariants.inventoryCount} - ${line.quantity}`,
        })
        .where(
          and(
            eq(productVariants.id, line.variantId),
            gte(productVariants.inventoryCount, line.quantity)
          )
        )
        .returning({ id: productVariants.id });

      if (!decremented.length) {
        throw new Error(
          `Insufficient stock for variant ${line.variantId} (concurrent update)`
        );
      }
    }

    return {
      id: order.id,
      couponId: appliedCouponId,
      discountCents,
      email:
        typeof shippingAddress?.email === "string"
          ? shippingAddress.email
          : "",
    };
  });

  if (created.couponId && created.discountCents > 0 && created.email) {
    await recordCouponRedemption({
      couponId: created.couponId,
      orderId: created.id,
      email: created.email,
      discountCents: created.discountCents,
    });
  }

  return created.id;
}
