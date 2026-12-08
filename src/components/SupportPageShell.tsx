import Navbar from "@/components/Header";
import Footer from "@/components/Footer";

type SupportPageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
};

/** Shared layout for legal / support content pages. */
export default function SupportPageShell({
  eyebrow,
  title,
  description,
  children,
}: SupportPageShellProps) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-20 text-foreground">
        <section className="relative overflow-hidden border-b border-border/40 py-16 lg:py-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(201,163,107,0.12),transparent_70%)]" />
          <div className="ambient-glow pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative z-10 mx-auto max-w-3xl px-6 text-center lg:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
              {eyebrow}
            </p>
            <h1 className="mt-4 font-serif text-4xl text-foreground sm:text-5xl">
              {title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg">
              {description}
            </p>
          </div>
        </section>

        {/* Content uses child reveals / grids — skip whole-block scrub */}
        <section
          data-scroll-skip
          className="mx-auto max-w-3xl px-6 py-12 lg:px-8 lg:py-16"
        >
          {children}
        </section>
      </main>
      <Footer />
    </>
  );
}
