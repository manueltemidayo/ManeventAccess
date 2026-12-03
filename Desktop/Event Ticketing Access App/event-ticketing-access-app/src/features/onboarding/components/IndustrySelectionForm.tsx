"use client";

import Box from "@mui/material/Box";
import { Church, GraduationCap, Ticket, Trees } from "lucide-react";
import { useRouter } from "next/navigation";
import { OnboardingLayout } from "@/components/layout/OnboardingLayout";
import { IndustryCard } from "@/components/onboarding/IndustryCard";
import { StepActions } from "@/components/onboarding/StepActions";
import { industries } from "@/config/industries";
import { useOnboarding } from "@/context/OnboardingContext";
import type { Industry } from "@/types/workspace.types";
import { onboardingRouteForIndustry, ROUTES } from "@/utils/routing";

const iconByKey = {
  ticket: <Ticket size={23} />,
  education: <GraduationCap size={23} />,
  church: <Church size={23} />,
  recreation: <Trees size={23} />,
} as const;

/** Key industry selection screen with four distinct onboarding destinations. */
export function IndustrySelectionForm() {
  const router = useRouter();
  const { state, setIndustry } = useOnboarding();

  const backRoute =
    state.accountType === "INDIVIDUAL" ? ROUTES.profile : ROUTES.organization;

  function handleContinue() {
    if (!state.industry) return;
    router.push(onboardingRouteForIndustry(state.industry as Industry));
  }

  return (
    <OnboardingLayout
      heading="What would you like to manage?"
      description="Select the industry that best describes your activities. We'll personalize your workspace with the tools you need."
      activeStep={2}
      maxWidth={880}
      footer={
        <StepActions
          onBack={() => router.push(backRoute)}
          onContinue={handleContinue}
          continueDisabled={!state.industry}
        />
      }
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
          gap: 2,
        }}
      >
        {industries.map((industry) => (
          <IndustryCard
            key={industry.value}
            icon={iconByKey[industry.icon]}
            title={industry.label}
            description={industry.description}
            selected={state.industry === industry.value}
            onSelect={() => setIndustry(industry.value)}
          />
        ))}
      </Box>
    </OnboardingLayout>
  );
}
