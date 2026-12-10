import Link from "next/link";
import Image from "next/image";
import SemziLogo from "@/components/SemziLogo";

type AuthBrandLayoutProps = {
  children: React.ReactNode;
  eyebrow: string;
  title: string;
  subtitle: string;
};

export default function AuthBrandLayout({
  children,
  eyebrow,
  title,
  subtitle,
}: AuthBrandLayoutProps) {
  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-foreground lg:block">
        <Image
          src="/videos/soap-preview.jpg"
          alt="Semzi handmade glycerin soap still"
          fill
          priority
          sizes="50vw"
          className="object-cover object-[center_40%] opacity-80"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-foreground via-foreground/55 to-foreground/30"
        />
        <div className="relative z-10 flex h-full flex-col justify-between p-10 xl:p-14">
          <Link href="/" className="inline-flex w-fit">
            <SemziLogo surface="onDark" className="h-10" priority />
          </Link>
          <div className="max-w-md space-y-4 pb-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              Natural Soap. Nothing Harsh.
            </p>
            <h1 className="font-serif text-4xl font-bold leading-tight text-white xl:text-5xl">
              Small-batch bars for skin you can trust.
            </h1>
            <p className="text-sm leading-relaxed text-white/80">
              Cash on Delivery across Pakistan · Free delivery from PKR 2,500 ·
              Guest checkout always welcome.
            </p>
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen flex-col justify-center px-6 py-12 sm:px-10">
        <div className="mx-auto w-full max-w-md space-y-8">
          <div className="space-y-3 text-center lg:text-left">
            <Link href="/" className="inline-flex justify-center lg:hidden">
              <SemziLogo className="mx-auto h-12 sm:h-14" priority />
            </Link>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent-strong">
              {eyebrow}
            </p>
            <h2 className="font-serif text-3xl text-foreground">{title}</h2>
            <p className="text-sm text-foreground-muted">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
