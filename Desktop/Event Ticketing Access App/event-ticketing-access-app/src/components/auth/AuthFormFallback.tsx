import { AuthCard } from "@/components/auth/AuthCard";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { LoadingState } from "@/components/ui";

export type AuthFormFallbackProps = {
  heading: string;
  description: string;
};

/** Static shell shown while an auth page resolves its query string. */
export function AuthFormFallback({
  heading,
  description,
}: AuthFormFallbackProps) {
  return (
    <AuthLayout brand={{ variant: "welcome" }} maxWidth={500}>
      <AuthCard heading={heading} description={description}>
        <LoadingState message="Preparing your form…" />
      </AuthCard>
    </AuthLayout>
  );
}
