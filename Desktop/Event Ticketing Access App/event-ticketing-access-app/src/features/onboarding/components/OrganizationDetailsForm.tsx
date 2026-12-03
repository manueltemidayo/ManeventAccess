"use client";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { OnboardingLayout } from "@/components/layout/OnboardingLayout";
import { StepActions } from "@/components/onboarding/StepActions";
import { ImageUploadField, SelectInput, TextInput } from "@/components/ui";
import { countries, organizationTypes } from "@/config/options";
import { useOnboarding } from "@/context/OnboardingContext";
import type { OrganizationDetails } from "@/types/onboarding.types";
import { ROUTES } from "@/utils/routing";
import { hasErrors, validateOrganization } from "@/utils/validation";

/** Organization identity, contact, and branding details. */
export function OrganizationDetailsForm() {
  const router = useRouter();
  const { state, setOrganization } = useOnboarding();
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const stored = state.organization;
  const details: OrganizationDetails = {
    ...stored,
    contactEmail: stored.contactEmail || state.signUpDraft.email,
  };

  const errors = validateOrganization(details);
  const fieldError = (field: string) => (touched[field] ? errors[field] : undefined);
  const markTouched = (field: string) =>
    setTouched((current) => ({ ...current, [field]: true }));
  const update = (field: keyof OrganizationDetails, value: string) =>
    setOrganization({ [field]: value });

  function handleContinue() {
    setTouched({
      name: true,
      type: true,
      contactEmail: true,
      phone: true,
      country: true,
      address: true,
      website: true,
    });
    if (hasErrors(errors)) return;

    setOrganization(details);
    router.push(ROUTES.industry);
  }

  return (
    <OnboardingLayout
      heading="Tell us about your organization"
      description="Provide a few details to set up your organization on Gateway."
      activeStep={1}
      footer={
        <StepActions
          onBack={() => router.push(ROUTES.accountType)}
          onContinue={handleContinue}
        />
      }
    >
      <Stack spacing={3}>
        <Box>
          <Typography sx={{ fontWeight: 700, mb: 2 }}>Organization</Typography>
          <Stack spacing={2}>
            <TextInput
              label="Organization Name"
              value={details.name}
              onChange={(event) => update("name", event.target.value)}
              onBlur={() => markTouched("name")}
              error={Boolean(fieldError("name"))}
              helperText={fieldError("name")}
            />
            <SelectInput
              label="Organization Type"
              options={organizationTypes}
              value={details.type}
              onChange={(value) => update("type", value)}
              onBlur={() => markTouched("type")}
              error={Boolean(fieldError("type"))}
              helperText={fieldError("type")}
            />
          </Stack>
        </Box>

        <Divider />

        <Box>
          <Typography sx={{ fontWeight: 700, mb: 2 }}>Contact &amp; location</Typography>
          <Stack spacing={2}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextInput
                label="Contact Email"
                type="email"
                value={details.contactEmail}
                onChange={(event) => update("contactEmail", event.target.value)}
                onBlur={() => markTouched("contactEmail")}
                error={Boolean(fieldError("contactEmail"))}
                helperText={fieldError("contactEmail")}
              />
              <TextInput
                label="Phone Number"
                type="tel"
                value={details.phone}
                onChange={(event) => update("phone", event.target.value)}
                onBlur={() => markTouched("phone")}
                error={Boolean(fieldError("phone"))}
                helperText={fieldError("phone")}
              />
            </Stack>
            <SelectInput
              label="Country"
              options={countries}
              value={details.country}
              onChange={(value) => update("country", value)}
              onBlur={() => markTouched("country")}
              error={Boolean(fieldError("country"))}
              helperText={fieldError("country")}
            />
            <TextInput
              label="Business Address"
              value={details.address}
              onChange={(event) => update("address", event.target.value)}
              onBlur={() => markTouched("address")}
              error={Boolean(fieldError("address"))}
              helperText={fieldError("address")}
            />
          </Stack>
        </Box>

        <Divider />

        <Box>
          <Typography sx={{ fontWeight: 700, mb: 2 }}>Branding</Typography>
          <Stack spacing={2.5}>
            <TextInput
              label="Website (optional)"
              value={details.website}
              placeholder="https://yourorganization.com"
              onChange={(event) => update("website", event.target.value)}
              onBlur={() => markTouched("website")}
              error={Boolean(fieldError("website"))}
              helperText={fieldError("website")}
            />
            <ImageUploadField
              label="Organization Logo (optional)"
              value={details.logoUrl}
              onChange={(value) => update("logoUrl", value)}
            />
          </Stack>
        </Box>
      </Stack>
    </OnboardingLayout>
  );
}
