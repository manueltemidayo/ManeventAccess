"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { OnboardingLayout } from "@/components/layout/OnboardingLayout";
import { StepActions } from "@/components/onboarding/StepActions";
import { WorkspaceSummaryCard, type SummaryRow } from "@/components/onboarding/WorkspaceSummaryCard";
import { industryInfo } from "@/config/industries";
import { useAuth } from "@/context/AuthContext";
import { useOnboarding } from "@/context/OnboardingContext";
import type { OrganizationDetails, PersonalProfile, WorkspaceDetails } from "@/types/onboarding.types";
import { onboardingRouteForIndustry, ROUTES } from "@/utils/routing";
import {
  hasErrors,
  slugify,
  validateOrganization,
  validatePersonalProfile,
  validateWorkspaceDetails,
} from "@/utils/validation";
import { industryWorkspaceConfig } from "../config/industry-workspace";

/** Final review step that validates and creates the prototype workspace. */
export function ReviewForm() {
  const router = useRouter();
  const { state, setCreatedWorkspaceId } = useOnboarding();
  const { user, createWorkspace } = useAuth();
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const industry = state.industry;
  const details: WorkspaceDetails = {
    ...state.workspaceDetails,
    contactEmail:
      state.workspaceDetails.contactEmail ||
      state.organization.contactEmail ||
      state.signUpDraft.email,
    phone: state.workspaceDetails.phone || state.organization.phone,
    country: state.workspaceDetails.country || state.organization.country,
  };
  const resolvedSlug =
    details.slug.trim() || (details.name ? slugify(details.name) : "");

  const personal: PersonalProfile = {
    firstName: state.personalProfile.firstName || state.signUpDraft.firstName,
    lastName: state.personalProfile.lastName || state.signUpDraft.lastName,
    email: state.personalProfile.email || state.signUpDraft.email,
    phone: state.personalProfile.phone,
    country: state.personalProfile.country,
    avatarUrl: state.personalProfile.avatarUrl,
  };
  const organization: OrganizationDetails = {
    ...state.organization,
    contactEmail: state.organization.contactEmail || state.signUpDraft.email,
  };

  const profileErrors = validatePersonalProfile(personal);
  const organizationErrors = validateOrganization(organization);
  const workspaceErrors = industry
    ? validateWorkspaceDetails(industry, details)
    : { industry: "Select an industry." };

  const missingSections: string[] = [];
  if (!state.accountType) missingSections.push("account type");
  if (state.accountType === "INDIVIDUAL" && hasErrors(profileErrors))
    missingSections.push("personal profile");
  if (state.accountType === "ORGANIZATION" && hasErrors(organizationErrors))
    missingSections.push("organization details");
  if (!industry) missingSections.push("industry");
  if (hasErrors(workspaceErrors)) missingSections.push("workspace details");

  const canCreate = missingSections.length === 0;

  const accountRows: SummaryRow[] = [
    {
      label: "Name",
      value: `${user?.firstName || state.signUpDraft.firstName} ${user?.lastName || state.signUpDraft.lastName}`.trim(),
    },
    { label: "Email", value: user?.email || state.signUpDraft.email },
  ];

  const identityRows: SummaryRow[] =
    state.accountType === "ORGANIZATION"
      ? [
          { label: "Organization", value: organization.name },
          { label: "Type", value: organization.type },
          { label: "Contact email", value: organization.contactEmail },
          { label: "Phone", value: organization.phone },
          { label: "Country", value: organization.country },
          { label: "Address", value: organization.address },
          { label: "Website", value: organization.website },
        ]
      : [
          {
            label: "Name",
            value: `${personal.firstName} ${personal.lastName}`.trim(),
          },
          { label: "Email", value: personal.email },
          { label: "Phone", value: personal.phone },
          { label: "Country", value: personal.country },
        ];

  const workspaceRows: SummaryRow[] = industry
    ? [
        ...industryWorkspaceConfig[industry].fields.map((field) => ({
          label: field.label,
          value: details[field.key],
        })),
        {
          label: "Workspace URL",
          value: `gateway.com/workspace/${resolvedSlug}`,
        },
      ]
    : [];

  async function handleCreate() {
    if (!canCreate || !industry) return;

    setLoading(true);
    setSubmitError(null);
    try {
      const result = await createWorkspace({
        industry,
        details: { ...details, slug: resolvedSlug },
        organizationName:
          state.accountType === "ORGANIZATION"
            ? organization.name
            : `${personal.firstName} ${personal.lastName}`.trim(),
        logoUrl:
          state.accountType === "ORGANIZATION" ? organization.logoUrl : personal.avatarUrl,
      });
      setCreatedWorkspaceId(result.workspace.id);
      router.push(ROUTES.success);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "We couldn't create your workspace.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <OnboardingLayout
      heading="Review your workspace details"
      description="Check everything below before creating your workspace. You can edit any section."
      activeStep={3}
      maxWidth={820}
      footer={
        <Stack spacing={2}>
          {!canCreate ? (
            <Alert severity="warning">
              Complete these sections before creating your workspace:{" "}
              {missingSections.join(", ")}.
            </Alert>
          ) : null}
          {submitError ? <Alert severity="error">{submitError}</Alert> : null}
          <StepActions
            onBack={() =>
              router.push(
                industry ? onboardingRouteForIndustry(industry) : ROUTES.industry,
              )
            }
            onContinue={handleCreate}
            continueLabel="Create My Workspace"
            continueDisabled={!canCreate}
            loading={loading}
          />
        </Stack>
      }
    >
      <Stack spacing={2}>
        <WorkspaceSummaryCard
          title="Account Information"
          rows={accountRows}
          editHref={ROUTES.signUp}
        />
        <WorkspaceSummaryCard
          title="Account Type"
          rows={[
            {
              label: "Account type",
              value:
                state.accountType === "INDIVIDUAL"
                  ? "Individual Account"
                  : state.accountType === "ORGANIZATION"
                    ? "Organization Account"
                    : "Not selected",
            },
          ]}
          editHref={ROUTES.accountType}
        />
        <WorkspaceSummaryCard
          title={
            state.accountType === "INDIVIDUAL"
              ? "Personal Information"
              : "Organization Information"
          }
          rows={identityRows}
          editHref={
            state.accountType === "INDIVIDUAL" ? ROUTES.profile : ROUTES.organization
          }
        />
        <WorkspaceSummaryCard
          title="Selected Industry"
          rows={[
            {
              label: "Industry",
              value: industry ? industryInfo(industry).label : "Not selected",
            },
          ]}
          editHref={ROUTES.industry}
        />
        <WorkspaceSummaryCard
          title="Workspace Details"
          rows={workspaceRows}
          editHref={
            industry ? onboardingRouteForIndustry(industry) : ROUTES.industry
          }
        />

        <Box>
          <Typography variant="caption" color="text.secondary">
            Workspace records and memberships in this phase are stored locally in
            your browser as a prototype.
          </Typography>
        </Box>
      </Stack>
    </OnboardingLayout>
  );
}
