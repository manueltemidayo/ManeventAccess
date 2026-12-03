import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthFormFallback } from "@/components/auth/AuthFormFallback";
import { SignInForm } from "@/features/authentication/components/SignInForm";
import { firstQueryValue } from "@/utils/routing";

export const metadata: Metadata = {
  title: "Sign in",
};

type SignInPageProps = {
  searchParams: Promise<{ email?: string | string[] }>;
};

/** Keeps the shell prerenderable while the query string resolves in Suspense. */
export default function SignInPage({ searchParams }: SignInPageProps) {
  return (
    <Suspense
      fallback={
        <AuthFormFallback
          heading="Welcome back"
          description="Sign in to continue to your Gateway workspaces."
        />
      }
    >
      <SignInRoute searchParams={searchParams} />
    </Suspense>
  );
}

async function SignInRoute({ searchParams }: SignInPageProps) {
  const { email } = await searchParams;
  return <SignInForm initialEmail={firstQueryValue(email)} />;
}
