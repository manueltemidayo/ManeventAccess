"use client";

import Stack from "@mui/material/Stack";
import { Building2, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { AccountTypeCard } from "@/components/onboarding/AccountTypeCard";
import { StepActions } from "@/components/onboarding/StepActions";
import { OnboardingLayout } from "@/components/layout/OnboardingLayout";
import { useAuth } from "@/context/AuthContext";
import { useOnboarding } from "@/context/OnboardingContext";
import { ROUTES } from "@/utils/routing";
import type { AccountType } from "@/types/workspace.types";

/** Individual vs Organization account selection. */
export function AccountTypeForm() {
  const router = useRouter();
  const { state, setAccountType } = useOnboarding();
  const { updateProfile } = useAuth();

  function handleContinue() {
    if (!state.accountType) return;
    const nextRoute =
      state.accountType === "INDIVIDUAL" ? ROUTES.profile : ROUTES.organization;
    void updateProfile({ accountType: state.accountType as AccountType });
    router.push(nextRoute);
  }

  return (
    <OnboardingLayout
      heading="How will you be using Gateway?"
      description="Choose the account type that best describes how you want to use the platform."
      activeStep={1}
      maxWidth={760}
      footer={
        <StepActions
          onBack={() => router.push(ROUTES.signUp)}
          onContinue={handleContinue}
          continueDisabled={!state.accountType}
        />
      }
    >
      <Stack spacing={2}>
        <AccountTypeCard
          icon={<UserRound size={24} />}
          title="Individual Account"
          description="For individuals who want to explore events, register for activities, purchase tickets, or manage personal registrations."
          selected={state.accountType === "INDIVIDUAL"}
          onSelect={() => setAccountType("INDIVIDUAL")}
        />
        <AccountTypeCard
          icon={<Building2 size={24} />}
          title="Organization Account"
          description="For businesses, institutions, churches, and organizations that want to manage events, registrations, attendance, and access."
          selected={state.accountType === "ORGANIZATION"}
          onSelect={() => setAccountType("ORGANIZATION")}
        />
      </Stack>
    </OnboardingLayout>
  );
}
