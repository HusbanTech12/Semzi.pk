import { db } from "@/db";
import { products, productImages, productVariants, collections, orders, orderItems } from "@/db/schema";
import { products as catalogProducts } from "@/lib/products";
import {
  calcShippingCents,
  formatOrderPkr,
  normalizeShippingAddress,
} from "@/lib/commerce";
import type { OrderResult } from "@/lib/order-types";
import { eq, and, asc, desc } from "drizzle-orm";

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

export async function getAllProducts(): Promise<ProductResult[]> {
  return withCatalogFallback(async () => {
    const rows = await getAllProductsRaw();
    return Array.from(buildProductMap(rows).values());
  });
}

function buildProductMap(rows: Awaited<ReturnType<typeof getAllProductsRaw>>): Map<number, ProductResult> {
  const map = new Map<number, ProductResult>();

  const taglines: Record<string, string> = {
    "beach-soap": "Carry the Beach home. Natural Soap. Nothing Harsh.",
    beach: "Carry the Beach home. Natural Soap. Nothing Harsh.",
    "sea-voyage-soap": "Every Bar Tells a Voyage. Natural Soap. Nothing Harsh.",
    "sea-voyage": "Every Bar Tells a Voyage. Natural Soap. Nothing Harsh.",
    "coral-soap": "Where the Ocean Blushes. Natural Soap. Nothing Harsh.",
    coral: "Where the Ocean Blushes. Natural Soap. Nothing Harsh.",
    "cloud-soap": "Above Everything, On Your Skin. Natural Soap. Nothing Harsh.",
    cloud: "Above Everything, On Your Skin. Natural Soap. Nothing Harsh.",
    "flora-soap": "From Petals to Your Palm. Natural Soap. Nothing Harsh.",
    flora: "From Petals to Your Palm. Natural Soap. Nothing Harsh.",
    "nourish-goat-milk-aloe": "Most Gentle Combination. Natural Soap. Nothing Harsh.",
    "goat-milk-aloe-soap": "Most Gentle Combination. Natural Soap. Nothing Harsh.",
    radiance: "Cleanse. Brighten. Glow.",
    clarity: "Clarity From Root to Tip.",
    balance: "Reset. Rebalance. Refresh.",
    restore: "What Hair Remembers",
  };

  const catalogBySlug = new Map(catalogProducts.map((item) => [item.slug, item]));

  for (const row of rows) {
    const p = row.product;
    if (!map.has(p.id)) {
      const catalog = catalogBySlug.get(p.slug);
      map.set(p.id, {
        id: p.id,
        slug: p.slug,
        name: p.name,
        category: p.category ?? "Artisan Soap",
        description: p.description ?? "",
        priceCents: p.priceCents,
        compareAtPriceCents: p.compareAtPriceCents ?? undefined,
        ingredients: (p.ingredients ?? "").split(", ").filter(Boolean),
        howToUse: p.howToUse ?? "",
        caution: catalog?.caution ?? "",
        images: [],
        badge: catalog?.badge,
        tagline: taglines[p.slug] ?? catalog?.tagline ?? undefined,
        collection: row.collection?.name ?? catalog?.collection ?? undefined,
        skinConcern: catalog?.skinConcern,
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
    if (!catalog?.images?.length) continue;
    const preferCatalog =
      entry.slug === "nourish-goat-milk-aloe" ||
      entry.slug === "goat-milk-aloe-soap" ||
      entry.slug === "clarity" ||
      entry.slug === "balance" ||
      entry.slug === "restore" ||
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
    .orderBy(asc(products.id));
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
      .orderBy(asc(products.id));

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

/** Lookup only — never auto-creates variants. */
async function resolveExistingVariant(item: {
  variantId: number;
  productId?: number;
}): Promise<{
  id: number;
  priceCents: number;
  inventoryCount: number;
}> {
  const byVariant = await db
    .select({
      id: productVariants.id,
      priceCents: productVariants.priceCents,
      inventoryCount: productVariants.inventoryCount,
    })
    .from(productVariants)
    .where(eq(productVariants.id, item.variantId))
    .limit(1);

  if (byVariant[0]) return byVariant[0];

  const productId = item.productId;
  if (productId !== undefined) {
    const byProduct = await db
      .select({
        id: productVariants.id,
        priceCents: productVariants.priceCents,
        inventoryCount: productVariants.inventoryCount,
      })
      .from(productVariants)
      .where(eq(productVariants.productId, productId))
      .limit(1);
    if (byProduct[0]) return byProduct[0];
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

  const resolved: {
    variantId: number;
    quantity: number;
    priceCents: number;
  }[] = [];

  let subtotalCents = 0;

  for (const item of data.items) {
    const quantity = Number(item.quantity);
    if (!Number.isFinite(quantity) || quantity < 1 || quantity > 99) {
      throw new Error("Invalid item quantity");
    }

    const variant = await resolveExistingVariant({
      variantId: Number(item.variantId),
      productId:
        item.productId !== undefined ? Number(item.productId) : undefined,
    });

    if (variant.inventoryCount < quantity) {
      throw new Error(
        `Insufficient stock for variant ${variant.id} (have ${variant.inventoryCount}, need ${quantity})`
      );
    }

    resolved.push({
      variantId: variant.id,
      quantity,
      priceCents: variant.priceCents,
    });
    subtotalCents += variant.priceCents * quantity;
  }

  const shippingCents = calcShippingCents(subtotalCents);
  const totalCents = subtotalCents + shippingCents;
  const shippingAddress = normalizeShippingAddress(
    data.shippingAddress ?? undefined
  );

  const [order] = await db
    .insert(orders)
    .values({
      userId: data.userId ?? null,
      status: "pending",
      subtotalCents,
      shippingCents,
      totalCents,
      shippingAddress,
    })
    .returning({ id: orders.id });

  for (const item of resolved) {
    await db.insert(orderItems).values({
      orderId: order.id,
      variantId: item.variantId,
      quantity: item.quantity,
      priceCentsAtPurchase: item.priceCents,
    });
  }

  return order.id;
}
