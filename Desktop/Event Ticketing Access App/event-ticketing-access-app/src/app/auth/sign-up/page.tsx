import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthFormFallback } from "@/components/auth/AuthFormFallback";
import { SignUpForm } from "@/features/authentication/components/SignUpForm";
import { firstQueryValue } from "@/utils/routing";

export const metadata: Metadata = {
  title: "Create account",
};

type SignUpPageProps = {
  searchParams: Promise<{ email?: string | string[] }>;
};

/** Keeps the shell prerenderable while the query string resolves in Suspense. */
export default function SignUpPage({ searchParams }: SignUpPageProps) {
  return (
    <Suspense
      fallback={
        <AuthFormFallback
          heading="Create your account"
          description="Get started with your unified organization workspace."
        />
      }
    >
      <SignUpRoute searchParams={searchParams} />
    </Suspense>
  );
}

async function SignUpRoute({ searchParams }: SignUpPageProps) {
  const { email } = await searchParams;
  return <SignUpForm initialEmail={firstQueryValue(email)} />;
}
