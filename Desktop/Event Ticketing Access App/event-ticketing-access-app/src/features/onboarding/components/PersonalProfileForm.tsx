"use client";

import Stack from "@mui/material/Stack";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { OnboardingLayout } from "@/components/layout/OnboardingLayout";
import { StepActions } from "@/components/onboarding/StepActions";
import { ImageUploadField, SelectInput, TextInput } from "@/components/ui";
import { countries } from "@/config/options";
import { useAuth } from "@/context/AuthContext";
import { useOnboarding } from "@/context/OnboardingContext";
import type { PersonalProfile } from "@/types/onboarding.types";
import { ROUTES } from "@/utils/routing";
import { hasErrors, validatePersonalProfile } from "@/utils/validation";

/** Individual account profile setup. No business fields are requested. */
export function PersonalProfileForm() {
  const router = useRouter();
  const { state, setPersonalProfile } = useOnboarding();
  const { updateProfile } = useAuth();
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const stored = state.personalProfile;
  const profile: PersonalProfile = {
    firstName: stored.firstName || state.signUpDraft.firstName,
    lastName: stored.lastName || state.signUpDraft.lastName,
    email: stored.email || state.signUpDraft.email,
    phone: stored.phone,
    country: stored.country,
    avatarUrl: stored.avatarUrl,
  };

  const errors = validatePersonalProfile(profile);
  const fieldError = (field: string) => (touched[field] ? errors[field] : undefined);
  const markTouched = (field: string) =>
    setTouched((current) => ({ ...current, [field]: true }));
  const update = (field: keyof PersonalProfile, value: string) =>
    setPersonalProfile({ [field]: value });

  function handleContinue() {
    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      phone: true,
      country: true,
    });
    if (hasErrors(errors)) return;

    setPersonalProfile(profile);
    void updateProfile({
      firstName: profile.firstName,
      lastName: profile.lastName,
      email: profile.email,
      phone: profile.phone,
      country: profile.country,
      avatarUrl: profile.avatarUrl,
    });
    router.push(ROUTES.industry);
  }

  return (
    <OnboardingLayout
      heading="Complete your personal profile"
      description="Tell us a little about yourself so we can personalize your Gateway experience."
      activeStep={1}
      footer={
        <StepActions
          onBack={() => router.push(ROUTES.accountType)}
          onContinue={handleContinue}
        />
      }
    >
      <Stack spacing={2.5}>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <TextInput
            label="First Name"
            value={profile.firstName}
            onChange={(event) => update("firstName", event.target.value)}
            onBlur={() => markTouched("firstName")}
            error={Boolean(fieldError("firstName"))}
            helperText={fieldError("firstName")}
          />
          <TextInput
            label="Last Name"
            value={profile.lastName}
            onChange={(event) => update("lastName", event.target.value)}
            onBlur={() => markTouched("lastName")}
            error={Boolean(fieldError("lastName"))}
            helperText={fieldError("lastName")}
          />
        </Stack>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <TextInput
            label="Email Address"
            type="email"
            value={profile.email}
            onChange={(event) => update("email", event.target.value)}
            onBlur={() => markTouched("email")}
            error={Boolean(fieldError("email"))}
            helperText={fieldError("email")}
          />
          <TextInput
            label="Phone Number (optional)"
            type="tel"
            value={profile.phone}
            onChange={(event) => update("phone", event.target.value)}
          />
        </Stack>

        <SelectInput
          label="Country"
          options={countries}
          value={profile.country}
          onChange={(value) => update("country", value)}
          onBlur={() => markTouched("country")}
          error={Boolean(fieldError("country"))}
          helperText={fieldError("country")}
        />

        <ImageUploadField
          label="Profile Image (optional)"
          value={profile.avatarUrl}
          onChange={(value) => update("avatarUrl", value)}
        />
      </Stack>
    </OnboardingLayout>
  );
}
