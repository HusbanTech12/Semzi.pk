"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import { useAnimations } from "@/lib/animations";
import { useCart } from "@/context/cart-context";
import CartDrawer from "@/components/CartDrawer";
import SearchDialog from "@/components/SearchDialog";
import SemziLogo from "@/components/SemziLogo";

const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Our Ethos", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const collectionSubLinks = [
  { label: "Hydrating glycerin bars", href: "/collections/hydrating-glycerin-bars" },
  { label: "Cream soap", href: "/collections/radiance-cream-soap" },
  { label: "Shampoos", href: "/collections/hair-rituals" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  const closeMenu = () => {
    setMobileOpen(false);
    setCollectionsOpen(false);
  };

  const { fadeUp } = useAnimations();
  const { isSignedIn, user } = useUser();
  const { totalItems, openCart, hydrated } = useCart();
  const adminIds = (process.env.NEXT_PUBLIC_ADMIN_USER_IDS ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  const showAdmin =
    isSignedIn && !!user?.id && adminIds.includes(user.id);

  useEffect(() => {
    const handleScroll = () => {
      if (pathname === "/") {
        const hero = document.getElementById("scroll-hero");
        if (hero) {
          const announceOffset =
            Number.parseFloat(
              getComputedStyle(document.documentElement).getPropertyValue(
                "--announcement-offset"
              )
            ) || 0;
          setScrolled(
            hero.getBoundingClientRect().bottom <= 88 + announceOffset
          );
          return;
        }
      }
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMobileOpen(false);
    setCollectionsOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setCollectionsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const transparent = isHome && !scrolled;

  return (
    <>
      <motion.header
        {...fadeUp}
        className={`fixed top-[var(--announcement-offset,0px)] right-0 left-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter,top] duration-300 ${
          transparent
            ? "border-b border-transparent bg-transparent"
            : "border-b border-border/70 bg-background/70 shadow-[0_10px_40px_-20px_rgba(28,22,18,0.45)] backdrop-blur-xl"
        }`}
      >
        <div className="flex h-20 w-full items-center justify-between pl-5 pr-5 sm:pl-6 sm:pr-6 lg:pl-8 lg:pr-8">
          <Link href="/" className="group relative shrink-0">
            <SemziLogo
              priority
              surface={transparent ? "onDark" : "onLight"}
              className="transition-all duration-300 group-hover:opacity-90"
              imgClassName="h-12 max-w-[180px] sm:h-14 sm:max-w-[220px]"
            />
          </Link>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                transparent
                  ? "text-white hover:bg-white/15"
                  : "text-foreground hover:bg-accent/10"
              }`}
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <Link
              href={isSignedIn ? "/account" : "/sign-in"}
              aria-label={isSignedIn ? "Account" : "Sign in"}
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                transparent
                  ? "text-white hover:bg-white/15"
                  : "text-foreground hover:bg-accent/10"
              }`}
            >
              <UserRound className="h-[18px] w-[18px]" />
            </Link>
            <Link
              href="/shop"
              className={`hidden min-h-11 items-center rounded-xl px-3.5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.15em] transition-all duration-300 sm:inline-flex sm:px-5 ${
                transparent
                  ? "bg-white/15 text-white backdrop-blur-sm hover:bg-white/25"
                  : "bg-accent text-foreground hover:bg-accent-strong hover:text-background"
              }`}
            >
              Shop
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label={
                totalItems > 0
                  ? `Open cart, ${totalItems} items`
                  : "Open cart"
              }
              className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                transparent
                  ? "text-white hover:bg-white/15"
                  : "text-foreground hover:bg-accent/10"
              }`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {hydrated && totalItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 font-mono text-[10px] font-bold leading-none text-background">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="site-menu"
              className={`group/menu inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-full px-2 py-2.5 transition-all duration-300 hover:bg-white/10 sm:px-3 ${
                transparent ? "text-white" : "text-foreground hover:bg-accent/10"
              }`}
            >
              <span className="hidden font-mono text-[11px] font-bold uppercase tracking-[0.2em] sm:inline">
                Menu
              </span>
              <span className="relative flex h-4 w-5 flex-col justify-between" aria-hidden>
                <span className="h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 group-hover/menu:translate-x-0.5" />
                <span className="h-[1.5px] w-3/4 self-end rounded-full bg-current transition-all duration-300 group-hover/menu:w-full" />
                <span className="h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 group-hover/menu:-translate-x-0.5" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMenu}
              className="fixed inset-0 z-60 bg-foreground/50 backdrop-blur-sm"
              aria-hidden
            />
            <motion.aside
              id="site-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              className="fixed inset-y-0 right-0 z-70 flex w-full max-w-md flex-col overflow-y-auto border-l border-border/50 bg-linear-to-b from-accent-subtle via-background to-background shadow-[-24px_0_80px_-20px_rgba(28,22,18,0.45)]"
            >
              <div className="relative flex h-20 items-center justify-between px-6 lg:px-8">
                <SemziLogo className="h-8 sm:h-9" />
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="rounded-full border border-border/80 p-2.5 text-foreground transition-all duration-300 hover:bg-accent/15 hover:text-accent"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="relative flex flex-1 flex-col justify-center px-6 pb-10 lg:px-8" aria-label="Primary">
                <p className="mb-8 font-mono text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">
                  Navigate
                </p>
                <ul>
                  {[
                    ...navLinks,
                    { label: "Account", href: isSignedIn ? "/account" : "/sign-in" },
                    ...(showAdmin ? [{ label: "Admin", href: "/admin" }] : []),
                  ].map(
                    (link, i) => {
                      const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
                      const isCollections = link.href === "/collections";
                      return (
                        <motion.li
                          key={link.href}
                          initial={{ opacity: 0, x: 24 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.08 + i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className={isCollections ? "border-b border-border/40" : undefined}
                        >
                          <div
                            className={isCollections ? "group/collections" : undefined}
                            onMouseEnter={isCollections ? () => setCollectionsOpen(true) : undefined}
                            onMouseLeave={isCollections ? () => setCollectionsOpen(false) : undefined}
                            onFocus={isCollections ? () => setCollectionsOpen(true) : undefined}
                            onBlur={
                              isCollections
                                ? (event) => {
                                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                                      setCollectionsOpen(false);
                                    }
                                  }
                                : undefined
                            }
                          >
                            <Link
                              href={link.href}
                              onClick={(event) => {
                                if (
                                  isCollections &&
                                  window.matchMedia("(hover: none)").matches &&
                                  !collectionsOpen
                                ) {
                                  event.preventDefault();
                                  setCollectionsOpen(true);
                                  return;
                                }
                                closeMenu();
                              }}
                              aria-current={active ? "page" : undefined}
                              aria-expanded={isCollections ? collectionsOpen : undefined}
                              aria-controls={isCollections ? "collections-subnav" : undefined}
                              className={`group flex items-baseline gap-5 py-5 transition-colors duration-300 ${
                                isCollections ? "" : "border-b border-border/40"
                              } ${
                                active ? "text-accent-strong" : "text-foreground hover:text-accent-strong"
                              }`}
                            >
                              <span className="shrink-0 font-mono text-[11px] font-medium tracking-[0.18em] text-foreground-muted/55">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <span className="font-serif text-2xl font-medium leading-none tracking-tight">
                                {link.label}
                              </span>
                            </Link>
                            {isCollections && collectionsOpen && (
                              <ul id="collections-subnav" className="pb-3 pl-12">
                                {collectionSubLinks.map((subLink) => (
                                  <li key={subLink.href}>
                                    <Link
                                      href={subLink.href}
                                      onClick={closeMenu}
                                      className="flex min-h-11 items-center font-serif text-lg text-foreground-muted transition-colors duration-300 hover:text-accent-strong"
                                    >
                                      {subLink.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </motion.li>
                      );
                    }
                  )}
                </ul>
              </nav>

              <div className="relative border-t border-border/60 px-6 py-6 lg:px-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground-muted/60">
                  Natural soap. Nothing harsh.
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <CartDrawer />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
