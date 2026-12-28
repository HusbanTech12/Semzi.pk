"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Minus,
  Plus,
  ShoppingBag,
  ChevronDown,
  Check,
  MessageCircle,
} from "lucide-react";
import { formatPkr, useCart } from "@/context/cart-context";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import PriceDisplay from "@/components/PriceDisplay";
import IngredientList from "@/components/IngredientList";
import CautionNotice from "@/components/CautionNotice";
import { useAnimations } from "@/lib/animations";
import {
  FREE_SHIPPING_THRESHOLD_CENTS,
  SHIPPING_CENTS,
  formatFreeShippingThreshold,
} from "@/lib/commerce";
import {
  defaultGiftSetCounts,
  expandGiftSetSelection,
  getGlycerinBars,
  giftSetBarCount,
  selectedGiftSetCount,
  type Product,
} from "@/lib/products";
import GiftSetBarPicker from "@/components/GiftSetBarPicker";
import { formatWeightGrams, normalizeBadge } from "@/lib/product-display";
import {
  productWhatsAppMessage,
  whatsappHref,
} from "@/lib/whatsapp";
import { supportsSubscribeSave } from "@/lib/subscribe-save";
import type { SubscribeIntervalId } from "@/lib/subscribe-save";
import { SUBSCRIBE_SAVE_INTERVALS } from "@/lib/subscribe-save";
import SubscribeSaveOption from "@/components/SubscribeSaveOption";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

type Tab = "description" | "ingredients" | "how-to-use";

type ProductDetailClientProps = {
  product: Product;
  relatedProducts: Product[];
  catalogProducts: Product[];
};

export default function ProductDetailClient({
  product,
  relatedProducts,
  catalogProducts,
}: ProductDetailClientProps) {
  const { fadeUp } = useAnimations();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<Tab>("description");
  const [justAdded, setJustAdded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showStickyCart, setShowStickyCart] = useState(false);
  const [shippingOpen, setShippingOpen] = useState(true);
  const [subscribeInterval, setSubscribeInterval] =
    useState<SubscribeIntervalId | null>(null);
  const [giftSetCounts, setGiftSetCounts] = useState<Record<string, number>>(
    () => defaultGiftSetCounts(product)
  );
  const primaryCartRef = useRef<HTMLButtonElement>(null);
  const { addItem, addProducts } = useCart();
  const canSubscribe = supportsSubscribeSave(product.collection);
  const setSize = giftSetBarCount(product);
  const glycerinBars = getGlycerinBars(catalogProducts);
  const selectedBars = selectedGiftSetCount(giftSetCounts);
  const chosenGiftSetBars = expandGiftSetSelection(
    catalogProducts,
    giftSetCounts
  );
  const giftSetReady =
    setSize === 0 ||
    (selectedBars === setSize &&
      chosenGiftSetBars.length === setSize &&
      chosenGiftSetBars.every((bar) => bar.inStock));

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!justAdded) return;
    const t = window.setTimeout(() => setJustAdded(false), 1800);
    return () => window.clearTimeout(t);
  }, [justAdded]);

  useEffect(() => {
    const target = primaryCartRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyCart(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "-80px 0px 0px 0px" }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [product.id]);

  const handleAddToCart = () => {
    if (!product.inStock) return;
    if (setSize > 0) {
      if (!giftSetReady) {
        toast.error(
          "Choose your bars",
          `Select ${setSize} in-stock glycerin bars for this set.`
        );
        return;
      }
      addProducts(chosenGiftSetBars);
    } else {
      addItem(product, quantity);
    }
    if (subscribeInterval) {
      const interval = SUBSCRIBE_SAVE_INTERVALS.find(
        (o) => o.id === subscribeInterval
      );
      toast.success(
        "Subscribe noted",
        `We'll confirm a ${interval?.label.toLowerCase() ?? "scheduled"} reorder on WhatsApp after checkout.`
      );
      try {
        window.localStorage.setItem(
          `semzi-subscribe-${product.slug}`,
          subscribeInterval
        );
      } catch {
        // ignore
      }
    }
    setJustAdded(true);
  };

  const tabs: { key: Tab; label: string }[] = [
    { key: "description", label: "Description" },
    { key: "ingredients", label: "Ingredients" },
    { key: "how-to-use", label: "How to Use" },
  ];

  const badge = normalizeBadge(product.badge);
  const weightLabel = formatWeightGrams(product.weightGrams);
  const whatsappUrl = whatsappHref(productWhatsAppMessage(product));
  const imageAlt = `${product.name} handmade Semzi ${product.category.toLowerCase()}${
    weightLabel ? `, ${weightLabel}` : ""
  }`;

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          <div
            data-scroll-reveal
            className="grid lg:grid-cols-2 gap-12 lg:gap-16"
          >
            <motion.div {...fadeUp} className="space-y-4">
              <div className="relative aspect-4/5 rounded-lg overflow-hidden bg-surface-muted">
                <Image
                  src={product.images[selectedImage] ?? product.images[0]}
                  alt={imageAlt}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {badge && (
                  <span className="absolute top-4 left-4 rounded-full bg-surface/95 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent-strong shadow-sm ring-1 ring-border/60">
                    {badge}
                  </span>
                )}
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSelectedImage(i)}
                      aria-label={`View ${product.name} image ${i + 1} of ${product.images.length}`}
                      aria-pressed={i === selectedImage}
                      className={cn(
                        "relative w-20 h-20 rounded-lg overflow-hidden bg-surface-muted border-2 transition-all duration-300 hover:shadow-[0_0_16px_-2px_rgba(199,154,86,0.3)]",
                        i === selectedImage
                          ? "border-accent shadow-[0_0_16px_-2px_rgba(199,154,86,0.3)]"
                          : "border-transparent hover:border-accent/50"
                      )}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} packshot angle ${i + 1}`}
                        fill
                        className="object-cover transition-transform duration-300 hover:scale-110"
                        sizes="80px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            <motion.div {...fadeUp} className="space-y-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-xs tracking-wider uppercase text-foreground-muted">
                    {product.collection} Collection
                  </p>
                  {weightLabel && (
                    <span className="font-mono text-xs text-foreground-muted/70">
                      {weightLabel}
                    </span>
                  )}
                  <span className="font-mono text-xs text-foreground-muted/70">
                    {product.inStock ? "In stock" : "Out of stock"}
                  </span>
                </div>
                <h1 className="font-serif text-3xl md:text-4xl text-foreground">
                  {product.name}
                </h1>
                {product.tagline && (
                  <p className="text-sm italic font-medium text-accent-strong">
                    &ldquo;{product.tagline}&rdquo;
                  </p>
                )}
                <PriceDisplay
                  priceCents={product.priceCents}
                  compareAtCents={product.compareAtPriceCents}
                  showSavings
                  className="text-2xl"
                />
              </div>

              <SubscribeSaveOption
                enabled={canSubscribe && setSize === 0}
                intervalId={subscribeInterval}
                onChange={setSubscribeInterval}
              />

              {setSize > 0 && (
                <GiftSetBarPicker
                  bars={glycerinBars}
                  requiredCount={setSize}
                  counts={giftSetCounts}
                  onChange={setGiftSetCounts}
                />
              )}

              <div className="flex items-center gap-4">
                {setSize === 0 && (
                  <div
                    className="flex items-center border border-border rounded-lg"
                    role="group"
                    aria-label="Quantity"
                  >
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      aria-label="Decrease quantity"
                      disabled={quantity <= 1}
                      className="p-3 text-foreground-muted hover:text-foreground transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span
                      className="w-12 text-center font-mono text-sm"
                      aria-live="polite"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      aria-label="Increase quantity"
                      className="p-3 text-foreground-muted hover:text-foreground transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                )}
                <button
                  ref={primaryCartRef}
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!product.inStock || !giftSetReady}
                  aria-live="polite"
                  className={cn(
                    "flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-3 text-sm font-semibold tracking-wider uppercase transition-all sm:px-8",
                    !product.inStock || !giftSetReady
                      ? "cursor-not-allowed bg-foreground-muted/20 text-foreground-muted"
                      : justAdded
                        ? "bg-success text-white"
                        : "bg-accent text-foreground hover:bg-accent-strong hover:text-background"
                  )}
                >
                  {justAdded ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <ShoppingBag className="w-4 h-4" />
                  )}
                  {!product.inStock
                    ? "Out of Stock"
                    : justAdded
                      ? "Added to Cart"
                      : setSize > 0 && !giftSetReady
                        ? `Choose ${setSize} bars`
                        : setSize > 0
                          ? "Add Set to Cart"
                          : "Add to Cart"}
                </button>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-accent/5"
              >
                <MessageCircle className="h-4 w-4 text-success" />
                Order via WhatsApp
              </a>

              <div className="overflow-hidden rounded-xl border border-border bg-surface">
                <button
                  type="button"
                  onClick={() => setShippingOpen((open) => !open)}
                  aria-expanded={shippingOpen}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-surface-muted/50"
                >
                  Shipping &amp; payment
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-foreground-muted transition-transform",
                      shippingOpen && "rotate-180 text-accent"
                    )}
                  />
                </button>
                <AnimatePresence>
                  {shippingOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-2 border-t border-border px-4 py-3 text-sm text-foreground-muted">
                        <p>
                          <span className="font-medium text-foreground">
                            Delivery:
                          </span>{" "}
                          {formatPkr(SHIPPING_CENTS)} — free on orders over{" "}
                          {formatFreeShippingThreshold()}
                          {product.priceCents >= FREE_SHIPPING_THRESHOLD_CENTS
                            ? " (this item qualifies alone)."
                            : `. Add ${formatPkr(FREE_SHIPPING_THRESHOLD_CENTS - product.priceCents)} more for free delivery.`}
                        </p>
                        <p>
                          <span className="font-medium text-foreground">
                            Cash on Delivery
                          </span>{" "}
                          — pay when your order arrives. We confirm by
                          WhatsApp/phone before dispatch.
                        </p>
                        <p>
                          JazzCash, Easypaisa, and bank transfer are also
                          available at checkout.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {setSize > 0 && (
                <p className="text-xs leading-relaxed text-foreground-muted">
                  Choose {setSize} bars above. They go into your cart, and
                  Glycerin Duo / Trio / Discovery pricing is applied
                  automatically.
                </p>
              )}

              <div>
                <div
                  className="flex border-b border-border"
                  role="tablist"
                  aria-label="Product details"
                >
                  {tabs.map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={cn(
                        "flex-1 sm:flex-none whitespace-nowrap px-3 sm:px-6 py-3 text-[11px] sm:text-xs font-semibold tracking-wider uppercase transition-colors border-b-2 -mb-px",
                        activeTab === tab.key
                          ? "text-accent border-accent"
                          : "text-foreground-muted border-transparent hover:text-foreground"
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <div className="pt-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                    >
                      {activeTab === "description" && (
                        <div className="space-y-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xs tracking-wider uppercase text-accent font-medium">
                              {product.slug === "nourish-goat-milk-aloe" ||
                              product.slug === "goat-milk-aloe-soap" ||
                              product.slug === "radiance" ||
                              product.slug === "clarity" ||
                              product.slug === "balance" ||
                              product.slug === "restore"
                                ? "It's handmade"
                                : "It's handcrafted"}
                            </span>
                          </div>
                          <p className="text-sm text-foreground-muted leading-relaxed">
                            {product.description}
                          </p>
                        </div>
                      )}
                      {activeTab === "ingredients" &&
                        (product.ingredients.length > 0 ? (
                          <IngredientList items={product.ingredients} />
                        ) : (
                          <p className="text-sm text-foreground-muted">
                            See each bar in this set for full INCI lists.
                          </p>
                        ))}
                      {activeTab === "how-to-use" && (
                        <div className="space-y-4">
                          <p className="text-sm text-foreground-muted leading-relaxed">
                            {product.howToUse}
                          </p>
                          {product.caution && (
                            <CautionNotice text={product.caution} />
                          )}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>

          {relatedProducts.length > 0 && (
            <section className="mt-24 pt-16 border-t border-border">
              <h2 className="font-serif text-2xl text-foreground mb-8">
                Pairs well with
              </h2>
              <div
                data-scroll-grid
                className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10"
              >
                {relatedProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    animateEntrance={false}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
      {mounted &&
        showStickyCart &&
        createPortal(
          <div
            data-scroll-skip
            className="pointer-events-none fixed inset-x-0 bottom-0 z-50 lg:hidden"
          >
            <div className="pointer-events-auto border-t border-border bg-surface/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_-12px_rgba(28,22,18,0.25)] backdrop-blur-md">
              <div className="mx-auto flex max-w-7xl items-center gap-4 px-6">
                <PriceDisplay
                  priceCents={product.priceCents}
                  compareAtCents={product.compareAtPriceCents}
                />
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!product.inStock || !giftSetReady}
                  className={cn(
                    "flex flex-1 items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold tracking-wider uppercase transition-all",
                    !product.inStock || !giftSetReady
                      ? "cursor-not-allowed bg-foreground-muted/20 text-foreground-muted"
                      : justAdded
                        ? "bg-success text-white"
                        : "bg-accent text-background hover:bg-accent-strong"
                  )}
                >
                  {justAdded ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <ShoppingBag className="h-4 w-4" />
                  )}
                  {!product.inStock
                    ? "Out of Stock"
                    : justAdded
                      ? "Added"
                      : setSize > 0 && !giftSetReady
                        ? `Choose ${setSize} bars`
                        : setSize > 0
                          ? "Add Set"
                          : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
