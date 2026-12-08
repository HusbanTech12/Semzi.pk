"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Package, MapPin, User, ArrowRight, Loader2 } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";
import { useAnimations } from "@/lib/animations";
import type { OrderResult } from "@/lib/order-types";
import { cn } from "@/lib/utils";

function statusClass(status: string) {
  const s = status.toLowerCase();
  if (s === "delivered") return "bg-success/10 text-success";
  if (s === "shipped" || s === "processing") {
    return "bg-accent-subtle text-accent-strong";
  }
  if (s === "cancelled") return "bg-destructive/10 text-destructive";
  return "bg-surface-muted text-foreground-muted";
}

function OrderHistory() {
  const [orders, setOrders] = useState<OrderResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/orders");
        const data = (await res.json()) as {
          orders?: OrderResult[];
          error?: string;
        };
        if (!res.ok) {
          throw new Error(data.error || "Failed to load orders");
        }
        if (!cancelled) setOrders(data.orders ?? []);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load orders");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 border border-border py-16 text-sm text-foreground-muted">
        <Loader2 className="h-4 w-4 animate-spin" />
        Loading orders…
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
        {error}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="rounded-lg border border-border py-16 text-center">
        <Package className="mx-auto mb-4 h-12 w-12 text-foreground-muted/30" />
        <p className="text-sm text-foreground-muted">No orders yet</p>
        <Link
          href="/shop"
          className="mt-4 inline-block rounded-lg bg-accent px-6 py-2 text-sm uppercase tracking-wider text-background"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {orders.map((order) => (
        <div
          key={order.id}
          className="group flex cursor-default items-center justify-between rounded-lg border border-border bg-surface p-4 transition-all duration-300 hover:border-accent/30"
        >
          <div className="space-y-1">
            <p className="font-mono text-xs text-foreground-muted">
              {order.orderNumber}
            </p>
            <p className="text-sm text-foreground">{order.date}</p>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs capitalize",
                  statusClass(order.status)
                )}
              >
                {order.status}
              </span>
              <span className="text-xs text-foreground-muted">
                {order.items} {order.items === 1 ? "item" : "items"}
              </span>
              <span className="font-mono text-xs">{order.total}</span>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-foreground-muted opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
      ))}
    </div>
  );
}

export default function AccountPage() {
  const { fadeUp } = useAnimations();
  const { user, isSignedIn, isLoaded } = useUser();

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          {!isLoaded ? (
            <div className="flex items-center justify-center gap-2 py-24 text-sm text-foreground-muted">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading account…
            </div>
          ) : !isSignedIn ? (
            <motion.div
              {...fadeUp}
              data-scroll-reveal
              className="mx-auto max-w-md space-y-6 rounded-2xl border border-border/70 bg-surface p-8 text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-subtle">
                <User className="h-6 w-6 text-accent" />
              </div>
              <h1 className="font-serif text-2xl text-foreground">My Account</h1>
              <p className="text-sm text-foreground-muted">
                Sign in to view your order history and profile.
              </p>
              <Link
                href="/sign-in"
                className="block w-full rounded-lg bg-accent py-3 text-sm uppercase tracking-wider text-background transition-colors hover:bg-accent-strong"
              >
                Sign In
              </Link>
            </motion.div>
          ) : (
            <>
              <motion.div
                {...fadeUp}
                data-scroll-reveal
                className="mb-10 flex items-center gap-4"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-subtle">
                  <User className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h1 className="font-serif text-2xl text-foreground">
                    My Account
                  </h1>
                  <p className="text-sm text-foreground-muted">
                    {user?.primaryEmailAddress?.emailAddress ??
                      "Manage your orders and profile"}
                  </p>
                </div>
              </motion.div>

              <div data-scroll-reveal className="grid gap-8 lg:grid-cols-3">
                <div className="space-y-8 lg:col-span-2">
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <h2 className="font-serif text-xl text-foreground">
                        Order History
                      </h2>
                    </div>
                    <OrderHistory />
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4 rounded-lg border border-border bg-surface p-6">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-accent" />
                      <h3 className="font-serif text-base text-foreground">
                        Saved Addresses
                      </h3>
                    </div>
                    <p className="text-sm text-foreground-muted">
                      Addresses from checkout are stored with each order. A saved
                      address book comes in a later update.
                    </p>
                  </div>

                  <div className="space-y-4 rounded-lg border border-border bg-surface p-6">
                    <div className="flex items-center gap-3">
                      <User className="h-5 w-5 text-accent" />
                      <h3 className="font-serif text-base text-foreground">
                        Profile
                      </h3>
                    </div>
                    <p className="text-sm text-foreground-muted">
                      {user?.fullName || "Your Semzi account"}
                    </p>
                  </div>

                  <Link
                    href="/shop"
                    className="block w-full rounded-lg border border-border py-3 text-center text-sm uppercase tracking-wider text-foreground-muted transition-all hover:text-foreground"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
