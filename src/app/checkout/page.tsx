"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, Lock, Loader2, MessageCircle } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";
import { FormField, fieldClassName } from "@/components/FormField";
import PaymentMethodPicker, {
  type PaymentMethodId,
} from "@/components/PaymentMethodPicker";
import { formatPkr, useCart } from "@/context/cart-context";
import { useAnimations } from "@/lib/animations";
import { formatFreeShippingThreshold } from "@/lib/commerce";
import {
  collectErrors,
  firstError,
  validateEmail,
  validateName,
  validatePhone,
  validateZip,
  required,
  type FieldErrors,
} from "@/lib/form-validation";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

type Step = "information" | "shipping" | "payment";

const steps: { key: Step; label: string }[] = [
  { key: "information", label: "Information" },
  { key: "shipping", label: "Shipping" },
  { key: "payment", label: "Payment" },
];

type CheckoutForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  apartment: string;
  city: string;
  state: string;
  zip: string;
};

const initialForm: CheckoutForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  apartment: "",
  city: "",
  state: "",
  zip: "",
};

const inputClass = (error?: string) => fieldClassName(error, "bg-background");

function paymentConfirmCopy(method: PaymentMethodId): string {
  if (method === "cod") {
    return "We confirm by WhatsApp/phone before dispatch. Pay when your order arrives.";
  }
  if (method === "jazzcash" || method === "easypaisa") {
    return "We’ll send wallet payment details on WhatsApp after you place the order.";
  }
  if (method === "bank_transfer") {
    return "We’ll send bank account details on WhatsApp after you place the order.";
  }
  if (method === "ubl_card") {
    return "We don’t take card numbers on this site. After you place the order, we’ll send a secure UBL payment link on WhatsApp for your UBL debit/credit card.";
  }
  return "We’ll confirm your order shortly.";
}

export default function CheckoutPage() {
  const [step, setStep] = useState<Step>("information");
  const [form, setForm] = useState<CheckoutForm>(initialForm);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("cod");
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscountCents, setCouponDiscountCents] = useState(0);
  const [couponAppliedCode, setCouponAppliedCode] = useState<string | null>(
    null
  );
  const [couponBusy, setCouponBusy] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const {
    items,
    totalCents,
    bundleDiscountCents,
    payableCents,
    shippingCents,
    clearCart,
  } = useCart();
  const { fadeUp } = useAnimations();
  const { isSignedIn } = useUser();
  const router = useRouter();

  const currentIdx = steps.findIndex((s) => s.key === step);
  const discountedPayable = Math.max(0, payableCents - couponDiscountCents);
  const grandTotal = discountedPayable + shippingCents;

  async function applyCoupon() {
    if (!couponCode.trim()) {
      toast.error("Coupon required", "Enter a code like SEMZI10.");
      return;
    }
    if (!form.email.trim()) {
      toast.error("Email required", "Enter your email in Information first.");
      setStep("information");
      return;
    }
    setCouponBusy(true);
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: couponCode.trim(),
          email: form.email.trim(),
          subtotalCents: payableCents,
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        code?: string;
        discountCents?: number;
        error?: string;
      };
      if (!res.ok || !data.success || !data.discountCents || !data.code) {
        throw new Error(data.error || "Invalid coupon");
      }
      setCouponDiscountCents(data.discountCents);
      setCouponAppliedCode(data.code);
      setCouponCode(data.code);
      toast.success(
        "Coupon applied",
        `${data.code} saves ${formatPkr(data.discountCents)}.`
      );
    } catch (err) {
      setCouponDiscountCents(0);
      setCouponAppliedCode(null);
      toast.error(
        "Coupon failed",
        err instanceof Error ? err.message : "Could not apply coupon."
      );
    } finally {
      setCouponBusy(false);
    }
  }

  function setField<K extends keyof CheckoutForm>(key: K, value: CheckoutForm[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function validateInformation(): FieldErrors {
    return collectErrors([
      ["firstName", validateName(form.firstName, "First name")],
      ["lastName", validateName(form.lastName, "Last name")],
      ["email", validateEmail(form.email)],
      ["phone", validatePhone(form.phone, false)],
    ]);
  }

  function validateShipping(): FieldErrors {
    return collectErrors([
      ["address", required(form.address, "Street address")],
      ["city", required(form.city, "City")],
      ["zip", validateZip(form.zip, true)],
    ]);
  }

  function goToShipping(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validateInformation();
    setErrors(nextErrors);
    const message = firstError(nextErrors);
    if (message) {
      toast.error("Check your details", message);
      return;
    }
    setStep("shipping");
    toast.info("Shipping details", "Where should we send your order?");
  }

  function goToPayment(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validateShipping();
    setErrors(nextErrors);
    const message = firstError(nextErrors);
    if (message) {
      toast.error("Check shipping", message);
      return;
    }
    setStep("payment");
    toast.info("Payment", "Cash on Delivery is ready — or choose another option.");
  }

  async function placeOrder(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;

    if (items.length === 0) {
      toast.error("Cart is empty", "Add a product before checking out.");
      return;
    }

    const infoErrors = validateInformation();
    const shipErrors = validateShipping();
    const nextErrors = { ...infoErrors, ...shipErrors };
    setErrors(nextErrors);
    const message = firstError(nextErrors);
    if (message) {
      toast.error("Check your details", message);
      setStep(Object.keys(infoErrors).length ? "information" : "shipping");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shippingAddress: {
            email: form.email.trim(),
            phone: form.phone.trim(),
            firstName: form.firstName.trim(),
            lastName: form.lastName.trim(),
            name: `${form.firstName.trim()} ${form.lastName.trim()}`.trim(),
            line1: form.address.trim(),
            line2: form.apartment.trim() || undefined,
            city: form.city.trim(),
            state: form.state.trim() || undefined,
            postalCode: form.zip.trim() || "",
            paymentMethod,
          },
          couponCode: couponAppliedCode || couponCode.trim() || undefined,
          items: items.map((item) => ({
            variantId: item.variantId,
            productId: item.productId,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        orderId?: number;
        orderNumber?: string;
        error?: string;
      };

      if (!res.ok || !data.success || !data.orderNumber) {
        throw new Error(data.error || "Failed to place order");
      }

      clearCart();
      toast.success(
        "Order placed",
        `${data.orderNumber} — we’ll confirm by WhatsApp or phone.`
      );
      router.push(
        `/order/success?order=${encodeURIComponent(data.orderNumber)}&pay=${encodeURIComponent(paymentMethod)}`
      );
    } catch (err) {
      toast.error(
        "Order failed",
        err instanceof Error ? err.message : "Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const placeLabel =
    paymentMethod === "cod"
      ? `Place COD order · ${formatPkr(grandTotal)}`
      : `Place order · ${formatPkr(grandTotal)}`;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-20">
        <section
          data-scroll-skip
          className="relative overflow-hidden py-12 lg:py-16"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(201,163,107,0.12),transparent_50%)]" />

          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
            <Link
              href="/cart"
              className="mb-8 inline-flex items-center gap-1 text-sm text-foreground-muted transition-colors hover:text-accent"
            >
              <ChevronLeft className="h-4 w-4" />
              Back to Cart
            </Link>

            <div data-scroll-reveal className="mb-10 space-y-3 text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-accent">
                Secure Checkout
              </p>
              <h1 className="font-serif text-3xl text-foreground md:text-4xl">
                Complete Your Order
              </h1>
              <p className="mx-auto max-w-md text-sm text-foreground-muted">
                Guest checkout welcome — no account required. We deliver across
                Pakistan with care.
              </p>
            </div>

            <div className="mb-10 flex items-center justify-center gap-2">
              {steps.map((s, i) => (
                <div key={s.key} className="flex items-center gap-2">
                  <div
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs transition-colors",
                      i <= currentIdx
                        ? "bg-accent text-background"
                        : "bg-surface-muted text-foreground-muted"
                    )}
                  >
                    {i + 1}
                  </div>
                  <span
                    className={cn(
                      "hidden text-xs uppercase tracking-wider transition-colors sm:inline",
                      i <= currentIdx ? "text-foreground" : "text-foreground-muted"
                    )}
                  >
                    {s.label}
                  </span>
                  {i < steps.length - 1 && (
                    <div
                      className={cn(
                        "mx-1 h-px w-8 sm:w-12",
                        i < currentIdx ? "bg-accent" : "bg-border"
                      )}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
              <div className="lg:col-span-3">
                <motion.div
                  key={step}
                  {...fadeUp}
                  className="rounded-2xl border border-border/70 bg-surface p-6 card-glow-brown sm:p-8"
                >
                  {step === "information" && (
                    <form className="space-y-5" onSubmit={goToShipping} noValidate>
                      <div className="space-y-1">
                        <h2 className="font-serif text-2xl text-foreground">
                          Your Details
                        </h2>
                        <p className="text-sm text-foreground-muted">
                          We&apos;ll use these to confirm and deliver your order.
                        </p>
                      </div>

                      {!isSignedIn && (
                        <p className="rounded-lg border border-border bg-surface-muted/60 px-3 py-2.5 text-xs text-foreground-muted">
                          Already have an account?{" "}
                          <Link
                            href="/sign-in"
                            className="font-medium text-accent-strong hover:underline"
                          >
                            Sign in
                          </Link>{" "}
                          — or continue as a guest.
                        </p>
                      )}

                      <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                          id="firstName"
                          label="First name"
                          error={errors.firstName}
                        >
                          <input
                            id="firstName"
                            type="text"
                            name="firstName"
                            autoComplete="given-name"
                            value={form.firstName}
                            onChange={(e) => setField("firstName", e.target.value)}
                            aria-invalid={!!errors.firstName}
                            aria-describedby={
                              errors.firstName ? "firstName-error" : undefined
                            }
                            placeholder="First name"
                            className={inputClass(errors.firstName)}
                          />
                        </FormField>
                        <FormField
                          id="lastName"
                          label="Last name"
                          error={errors.lastName}
                        >
                          <input
                            id="lastName"
                            type="text"
                            name="lastName"
                            autoComplete="family-name"
                            value={form.lastName}
                            onChange={(e) => setField("lastName", e.target.value)}
                            aria-invalid={!!errors.lastName}
                            aria-describedby={
                              errors.lastName ? "lastName-error" : undefined
                            }
                            placeholder="Last name"
                            className={inputClass(errors.lastName)}
                          />
                        </FormField>
                      </div>

                      <FormField id="email" label="Email" error={errors.email}>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => setField("email", e.target.value)}
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? "email-error" : undefined}
                          placeholder="your@email.com"
                          className={inputClass(errors.email)}
                        />
                      </FormField>

                      <FormField id="phone" label="Phone" error={errors.phone}>
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          autoComplete="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setField("phone", e.target.value)}
                          aria-invalid={!!errors.phone}
                          aria-describedby={errors.phone ? "phone-error" : undefined}
                          placeholder="03XX XXXXXXX"
                          className={inputClass(errors.phone)}
                        />
                      </FormField>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full rounded-lg bg-accent py-3.5 text-sm uppercase tracking-wider text-background shadow-[0_10px_30px_-12px_rgba(142,106,56,0.65)] transition-colors hover:bg-accent-strong"
                      >
                        Continue to Shipping
                      </motion.button>
                    </form>
                  )}

                  {step === "shipping" && (
                    <form className="space-y-5" onSubmit={goToPayment} noValidate>
                      <div className="space-y-1">
                        <h2 className="font-serif text-2xl text-foreground">
                          Shipping Address
                        </h2>
                        <p className="text-sm text-foreground-muted">
                          Where should we send your Semzi order?
                        </p>
                      </div>

                      <FormField
                        id="address"
                        label="Street address"
                        error={errors.address}
                      >
                        <input
                          id="address"
                          type="text"
                          name="address"
                          autoComplete="street-address"
                          value={form.address}
                          onChange={(e) => setField("address", e.target.value)}
                          aria-invalid={!!errors.address}
                          aria-describedby={
                            errors.address ? "address-error" : undefined
                          }
                          placeholder="House / street / area"
                          className={inputClass(errors.address)}
                        />
                      </FormField>

                      <FormField id="apartment" label="Apartment / landmark (optional)">
                        <input
                          id="apartment"
                          type="text"
                          name="apartment"
                          autoComplete="address-line2"
                          value={form.apartment}
                          onChange={(e) => setField("apartment", e.target.value)}
                          placeholder="Apartment, floor, or nearby landmark"
                          className={inputClass()}
                        />
                      </FormField>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <FormField id="city" label="City" error={errors.city}>
                          <input
                            id="city"
                            type="text"
                            name="city"
                            autoComplete="address-level2"
                            value={form.city}
                            onChange={(e) => setField("city", e.target.value)}
                            aria-invalid={!!errors.city}
                            aria-describedby={errors.city ? "city-error" : undefined}
                            placeholder="City"
                            className={inputClass(errors.city)}
                          />
                        </FormField>
                        <FormField id="state" label="Province (optional)">
                          <input
                            id="state"
                            type="text"
                            name="state"
                            autoComplete="address-level1"
                            value={form.state}
                            onChange={(e) => setField("state", e.target.value)}
                            placeholder="Province"
                            className={inputClass()}
                          />
                        </FormField>
                        <FormField
                          id="zip"
                          label="Postal code (optional)"
                          error={errors.zip}
                        >
                          <input
                            id="zip"
                            type="text"
                            name="zip"
                            autoComplete="postal-code"
                            value={form.zip}
                            onChange={(e) => setField("zip", e.target.value)}
                            aria-invalid={!!errors.zip}
                            aria-describedby={errors.zip ? "zip-error" : undefined}
                            placeholder="Postal code"
                            className={inputClass(errors.zip)}
                          />
                        </FormField>
                      </div>

                      <div className="flex gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setErrors({});
                            setStep("information");
                          }}
                          className="rounded-lg border border-border px-6 py-3.5 text-sm uppercase tracking-wider text-foreground-muted transition-all hover:border-accent/40 hover:text-foreground"
                        >
                          Back
                        </button>
                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex-1 rounded-lg bg-accent py-3.5 text-sm uppercase tracking-wider text-background shadow-[0_10px_30px_-12px_rgba(142,106,56,0.65)] transition-colors hover:bg-accent-strong"
                        >
                          Continue to Payment
                        </motion.button>
                      </div>
                    </form>
                  )}

                  {step === "payment" && (
                    <form className="space-y-5" onSubmit={placeOrder} noValidate>
                      <div className="space-y-1">
                        <h2 className="font-serif text-2xl text-foreground">
                          Payment
                        </h2>
                        <p className="text-sm text-foreground-muted">
                          Cash on Delivery is selected by default — pay when your
                          order arrives.
                        </p>
                      </div>

                      <PaymentMethodPicker
                        value={paymentMethod}
                        onChange={setPaymentMethod}
                      />

                      <div className="space-y-2">
                        <FormField id="coupon-code" label="Coupon code (optional)">
                          <div className="flex gap-2">
                            <input
                              id="coupon-code"
                              type="text"
                              name="coupon"
                              autoComplete="off"
                              value={couponCode}
                              onChange={(e) => {
                                setCouponCode(e.target.value.toUpperCase());
                                if (couponAppliedCode) {
                                  setCouponAppliedCode(null);
                                  setCouponDiscountCents(0);
                                }
                              }}
                              placeholder="SEMZI10"
                              className={inputClass()}
                            />
                            <button
                              type="button"
                              onClick={() => void applyCoupon()}
                              disabled={couponBusy}
                              className="min-h-11 shrink-0 rounded-lg border border-border px-4 text-sm font-bold uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent-strong disabled:opacity-60"
                            >
                              {couponBusy ? "…" : "Apply"}
                            </button>
                          </div>
                        </FormField>
                        {couponAppliedCode && couponDiscountCents > 0 && (
                          <p className="font-mono text-xs text-success">
                            {couponAppliedCode} −{formatPkr(couponDiscountCents)}
                          </p>
                        )}
                      </div>

                      <div className="flex gap-2 rounded-xl border border-accent/25 bg-accent-subtle/30 px-4 py-3 text-sm text-foreground">
                        <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" />
                        <p>{paymentConfirmCopy(paymentMethod)}</p>
                      </div>

                      <p className="text-xs leading-relaxed text-foreground-muted">
                        By placing your order you agree to our{" "}
                        <Link
                          href="/terms"
                          className="font-medium text-accent-strong underline-offset-2 hover:underline"
                        >
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link
                          href="/privacy"
                          className="font-medium text-accent-strong underline-offset-2 hover:underline"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </p>

                      <div className="flex gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setErrors({});
                            setStep("shipping");
                          }}
                          className="rounded-lg border border-border px-6 py-3.5 text-sm uppercase tracking-wider text-foreground-muted transition-all hover:border-accent/40 hover:text-foreground"
                        >
                          Back
                        </button>
                        <motion.button
                          type="submit"
                          disabled={submitting || items.length === 0}
                          whileHover={
                            submitting || items.length === 0 ? undefined : { scale: 1.01 }
                          }
                          whileTap={
                            submitting || items.length === 0 ? undefined : { scale: 0.98 }
                          }
                          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3.5 text-sm uppercase tracking-wider text-background shadow-[0_10px_30px_-12px_rgba(142,106,56,0.65)] transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {submitting ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Lock className="h-4 w-4" />
                          )}
                          {submitting ? "Placing order…" : placeLabel}
                        </motion.button>
                      </div>
                    </form>
                  )}
                </motion.div>
              </div>

              <div className="lg:col-span-2">
                <div className="sticky top-28 space-y-5 rounded-2xl border border-border/70 bg-surface p-6 card-glow-brown">
                  <h3 className="font-serif text-xl text-foreground">
                    Order Summary
                  </h3>
                  {items.length === 0 ? (
                    <p className="text-sm text-foreground-muted">
                      Your cart is empty.{" "}
                      <Link
                        href="/shop"
                        className="text-accent-strong hover:underline"
                      >
                        Shop products
                      </Link>
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {items.map((item) => (
                        <div key={item.variantId} className="flex gap-3">
                          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-surface-muted">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="object-cover"
                              sizes="64px"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-foreground">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-xs text-foreground-muted">
                              Qty {item.quantity}
                            </p>
                          </div>
                          <p className="shrink-0 font-mono text-sm text-foreground">
                            {formatPkr(item.priceCents * item.quantity)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="space-y-2.5 border-t border-border pt-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-foreground-muted">Subtotal</span>
                      <span className="font-mono">{formatPkr(totalCents)}</span>
                    </div>
                    {bundleDiscountCents > 0 && (
                      <div className="flex justify-between text-success">
                        <span>Bundle savings</span>
                        <span className="font-mono">
                          −{formatPkr(bundleDiscountCents)}
                        </span>
                      </div>
                    )}
                    {couponDiscountCents > 0 && couponAppliedCode && (
                      <div className="flex justify-between text-success">
                        <span>Coupon ({couponAppliedCode})</span>
                        <span className="font-mono">
                          −{formatPkr(couponDiscountCents)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-foreground-muted">Shipping</span>
                      <span className="font-mono">
                        {shippingCents === 0 ? "Free" : formatPkr(shippingCents)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-border pt-3 font-semibold">
                      <span>Total</span>
                      <span className="font-mono text-base">
                        {formatPkr(grandTotal)}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-foreground-muted">
                    Free delivery on orders over {formatFreeShippingThreshold()}.
                    Pay with Cash on Delivery — we confirm by WhatsApp/phone before
                    dispatch.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
