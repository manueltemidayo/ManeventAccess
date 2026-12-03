"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { OnboardingLayout } from "@/components/layout/OnboardingLayout";
import { StepActions } from "@/components/onboarding/StepActions";
import { SelectInput, TextInput } from "@/components/ui";
import { useOnboarding } from "@/context/OnboardingContext";
import type { WorkspaceDetails } from "@/types/onboarding.types";
import type { Industry } from "@/types/workspace.types";
import { ROUTES } from "@/utils/routing";
import { hasErrors, slugify, validateWorkspaceDetails } from "@/utils/validation";
import {
  industryWorkspaceConfig,
  type WorkspaceFieldConfig,
} from "../config/industry-workspace";

export type IndustryWorkspaceFormProps = {
  industry: Industry;
};

/** Config-driven workspace form shared by all four industry routes. */
export function IndustryWorkspaceForm({ industry }: IndustryWorkspaceFormProps) {
  const router = useRouter();
  const { state, setWorkspaceDetails } = useOnboarding();
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const config = industryWorkspaceConfig[industry];
  const stored = state.workspaceDetails;
  const details: WorkspaceDetails = {
    ...stored,
    contactEmail:
      stored.contactEmail ||
      state.organization.contactEmail ||
      state.signUpDraft.email,
    phone: stored.phone || state.organization.phone,
    country: stored.country || state.organization.country,
  };

  const errors = validateWorkspaceDetails(industry, details);
  const fieldError = (field: string) => (touched[field] ? errors[field] : undefined);
  const markTouched = (field: string) =>
    setTouched((current) => ({ ...current, [field]: true }));

  const effectiveSlug =
    industry === "EVENTS" ? details.slug.trim() : slugify(details.name);
  const previewSlug = effectiveSlug || "your-workspace";

  function update(field: keyof WorkspaceDetails, value: string) {
    setWorkspaceDetails({ [field]: value });
  }

  function renderField(field: WorkspaceFieldConfig) {
    const error = fieldError(field.key);

    if (field.kind === "select") {
      return (
        <SelectInput
          key={field.key}
          label={field.label}
          options={field.options ?? []}
          value={details[field.key]}
          onChange={(value) => update(field.key, value)}
          onBlur={() => markTouched(field.key)}
          error={Boolean(error)}
          helperText={error}
        />
      );
    }

    return (
      <TextInput
        key={field.key}
        label={field.label}
        type={field.kind === "email" ? "email" : field.kind === "tel" ? "tel" : "text"}
        placeholder={field.placeholder}
        value={details[field.key]}
        onChange={(event) => update(field.key, event.target.value)}
        onBlur={() => markTouched(field.key)}
        error={Boolean(error)}
        helperText={error}
      />
    );
  }

  function handleContinue() {
    const nextTouched = Object.fromEntries(
      config.fields.map((field) => [field.key, true]),
    );
    setTouched(nextTouched);
    if (hasErrors(errors)) return;

    setWorkspaceDetails({
      ...details,
      slug: industry === "EVENTS" ? details.slug.trim() : slugify(details.name),
    });
    router.push(ROUTES.review);
  }

  return (
    <OnboardingLayout
      heading={config.heading}
      description={config.description}
      activeStep={3}
      maxWidth={820}
      footer={
        <StepActions
          onBack={() => router.push(ROUTES.industry)}
          onContinue={handleContinue}
        />
      }
    >
      <Stack spacing={2.5}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
            gap: 2,
          }}
        >
          {config.fields.map((field) => (
            <Box
              key={field.key}
              sx={{ gridColumn: field.kind === "slug" ? { sm: "1 / -1" } : "auto" }}
            >
              {renderField(field)}
            </Box>
          ))}
        </Box>

        <Alert severity="info" icon={false} sx={{ borderRadius: 3 }}>
          <Typography variant="body2" color="text.secondary">
            Workspace URL:{" "}
            <Typography component="span" sx={{ fontWeight: 700, color: "primary.main" }}>
              gateway.com/workspace/{previewSlug}
            </Typography>
          </Typography>
          {industry !== "EVENTS" ? (
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
              Generated automatically from your workspace name.
            </Typography>
          ) : null}
        </Alert>
      </Stack>
    </OnboardingLayout>
  );
}
