import { SignUp } from "@clerk/nextjs";
import Link from "next/link";
import AuthBrandLayout from "@/components/AuthBrandLayout";
import { semziClerkAppearance } from "@/lib/clerk-appearance";

export default function SignUpPage() {
  return (
    <AuthBrandLayout
      eyebrow="Create account"
      title="Join Semzi"
      subtitle="Save your details for faster COD checkout. Accounts are optional."
    >
      <SignUp
        routing="hash"
        signInUrl="/sign-in"
        fallbackRedirectUrl="/"
        appearance={{
          variables: { ...semziClerkAppearance.variables },
          elements: {
            ...semziClerkAppearance.elements,
            headerTitle: "hidden",
          },
        }}
      />
      <p className="text-center text-sm text-foreground-muted lg:text-left">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-medium text-accent-strong transition-colors hover:text-accent"
        >
          Sign in
        </Link>
      </p>
    </AuthBrandLayout>
  );
}
