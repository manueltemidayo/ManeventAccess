import type { AccountType, Industry } from "./workspace.types";

export type SignUpDraft = {
  firstName: string;
  lastName: string;
  email: string;
  termsAccepted: boolean;
};

export type PersonalProfile = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  avatarUrl: string;
};

export type OrganizationDetails = {
  name: string;
  type: string;
  contactEmail: string;
  phone: string;
  country: string;
  address: string;
  website: string;
  logoUrl: string;
};

/** Flat, extensible detail bag for all four industry onboarding variants. */
export type WorkspaceDetails = {
  name: string;
  slug: string;
  organizationType: string;
  currency: string;
  institutionType: string;
  institutionLocation: string;
  academicSession: string;
  churchType: string;
  branchLocation: string;
  website: string;
  facilityType: string;
  facilityLocation: string;
  operatingHours: string;
  contactEmail: string;
  phone: string;
  country: string;
  timeZone: string;
};

export type OnboardingState = {
  signUpDraft: SignUpDraft;
  accountType: AccountType | null;
  personalProfile: PersonalProfile;
  organization: OrganizationDetails;
  industry: Industry | null;
  workspaceDetails: WorkspaceDetails;
  createdWorkspaceId: string | null;
};

export function emptyOnboardingState(): OnboardingState {
  return {
    signUpDraft: {
      firstName: "",
      lastName: "",
      email: "",
      termsAccepted: false,
    },
    accountType: null,
    personalProfile: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      country: "",
      avatarUrl: "",
    },
    organization: {
      name: "",
      type: "",
      contactEmail: "",
      phone: "",
      country: "",
      address: "",
      website: "",
      logoUrl: "",
    },
    industry: null,
    workspaceDetails: {
      name: "",
      slug: "",
      organizationType: "",
      currency: "",
      institutionType: "",
      institutionLocation: "",
      academicSession: "",
      churchType: "",
      branchLocation: "",
      website: "",
      facilityType: "",
      facilityLocation: "",
      operatingHours: "",
      contactEmail: "",
      phone: "",
      country: "",
      timeZone: "",
    },
    createdWorkspaceId: null,
  };
}
