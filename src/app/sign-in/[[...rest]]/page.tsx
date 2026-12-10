import { SignIn } from "@clerk/nextjs";
import Link from "next/link";
import AuthBrandLayout from "@/components/AuthBrandLayout";
import { semziClerkAppearance } from "@/lib/clerk-appearance";

export default function SignInPage() {
  return (
    <AuthBrandLayout
      eyebrow="Account"
      title="Welcome back"
      subtitle="Sign in to track orders in PKR — or continue as a guest at checkout."
    >
      <SignIn
        routing="hash"
        signUpUrl="/sign-up"
        fallbackRedirectUrl="/"
        appearance={semziClerkAppearance}
      />
      <p className="text-center text-sm text-foreground-muted lg:text-left">
        Don&apos;t have an account?{" "}
        <Link
          href="/sign-up"
          className="font-medium text-accent-strong transition-colors hover:text-accent"
        >
          Sign up
        </Link>
      </p>
    </AuthBrandLayout>
  );
}
