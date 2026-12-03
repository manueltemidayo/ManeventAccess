import type { Industry } from "@/types/workspace.types";
import type {
  OrganizationDetails,
  PersonalProfile,
  WorkspaceDetails,
} from "@/types/onboarding.types";
import type { SignInInput, SignUpInput } from "@/types/auth.types";

export type FieldErrors = Record<string, string>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isRequired(value: string): boolean {
  return value.trim().length > 0;
}

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function isValidSlug(value: string): boolean {
  return (
    value.length >= 3 &&
    value.length <= 40 &&
    SLUG_PATTERN.test(value) &&
    !value.startsWith("-") &&
    !value.endsWith("-")
  );
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

export type PasswordRule = {
  id: string;
  label: string;
  valid: boolean;
};

export function getPasswordRules(password: string): PasswordRule[] {
  return [
    { id: "length", label: "At least 8 characters", valid: password.length >= 8 },
    { id: "upper", label: "One uppercase letter", valid: /[A-Z]/.test(password) },
    { id: "lower", label: "One lowercase letter", valid: /[a-z]/.test(password) },
    { id: "number", label: "One number", valid: /\d/.test(password) },
    {
      id: "symbol",
      label: "One special character",
      valid: /[^A-Za-z0-9]/.test(password),
    },
  ];
}

export function isPasswordValid(password: string): boolean {
  return getPasswordRules(password).every((rule) => rule.valid);
}

export function validateSignUp(
  input: SignUpInput & { confirmPassword: string; termsAccepted: boolean },
): FieldErrors {
  const errors: FieldErrors = {};

  if (!isRequired(input.firstName)) errors.firstName = "First name is required.";
  if (!isRequired(input.lastName)) errors.lastName = "Last name is required.";
  if (!isRequired(input.email)) errors.email = "Email address is required.";
  else if (!isValidEmail(input.email)) errors.email = "Enter a valid email address.";

  if (!isRequired(input.password)) errors.password = "Password is required.";
  else if (!isPasswordValid(input.password))
    errors.password = "Password does not meet all requirements.";

  if (!isRequired(input.confirmPassword))
    errors.confirmPassword = "Confirm your password.";
  else if (input.confirmPassword !== input.password)
    errors.confirmPassword = "Passwords do not match.";

  if (!input.termsAccepted)
    errors.termsAccepted = "You must agree to the terms to continue.";

  return errors;
}

export function validateSignIn(input: SignInInput): FieldErrors {
  const errors: FieldErrors = {};

  if (!isRequired(input.email)) errors.email = "Email address is required.";
  else if (!isValidEmail(input.email)) errors.email = "Enter a valid email address.";

  if (!isRequired(input.password)) errors.password = "Password is required.";

  return errors;
}

export function validatePersonalProfile(profile: PersonalProfile): FieldErrors {
  const errors: FieldErrors = {};

  if (!isRequired(profile.firstName)) errors.firstName = "First name is required.";
  if (!isRequired(profile.lastName)) errors.lastName = "Last name is required.";
  if (!isRequired(profile.email)) errors.email = "Email address is required.";
  else if (!isValidEmail(profile.email)) errors.email = "Enter a valid email address.";
  if (!isRequired(profile.country)) errors.country = "Country is required.";

  return errors;
}

export function validateOrganization(details: OrganizationDetails): FieldErrors {
  const errors: FieldErrors = {};

  if (!isRequired(details.name)) errors.name = "Organization name is required.";
  if (!isRequired(details.type)) errors.type = "Organization type is required.";
  if (!isRequired(details.contactEmail))
    errors.contactEmail = "Contact email is required.";
  else if (!isValidEmail(details.contactEmail))
    errors.contactEmail = "Enter a valid email address.";
  if (!isRequired(details.phone)) errors.phone = "Phone number is required.";
  if (!isRequired(details.country)) errors.country = "Country is required.";
  if (!isRequired(details.address)) errors.address = "Business address is required.";
  if (details.website.trim() && !/^https?:\/\/\S+\.\S+/.test(details.website.trim()))
    errors.website = "Use a full URL beginning with http:// or https://.";

  return errors;
}

export function validateWorkspaceDetails(
  industry: Industry,
  details: WorkspaceDetails,
): FieldErrors {
  const errors: FieldErrors = {};

  if (!isRequired(details.name)) errors.name = "Workspace name is required.";
  if (!isRequired(details.contactEmail))
    errors.contactEmail = "Contact email is required.";
  else if (!isValidEmail(details.contactEmail))
    errors.contactEmail = "Enter a valid email address.";
  if (!isRequired(details.phone)) errors.phone = "Phone number is required.";
  if (!isRequired(details.country)) errors.country = "Country is required.";
  if (!isRequired(details.timeZone)) errors.timeZone = "Time zone is required.";

  const resolvedSlug = details.slug.trim() || slugify(details.name);
  if (!isValidSlug(resolvedSlug))
    errors.slug =
      "Use 3–40 lowercase letters, numbers, or single hyphens (no spaces).";

  if (industry === "EVENTS") {
    if (!isRequired(details.organizationType))
      errors.organizationType = "Event organization type is required.";
    if (!isRequired(details.currency)) errors.currency = "Preferred currency is required.";
    if (!isRequired(details.slug)) errors.slug = "Workspace URL / slug is required.";
  }

  if (industry === "EDUCATION") {
    if (!isRequired(details.institutionType))
      errors.institutionType = "Institution type is required.";
    if (!isRequired(details.institutionLocation))
      errors.institutionLocation = "Institution location is required.";
  }

  if (industry === "CHURCH") {
    if (!isRequired(details.churchType))
      errors.churchType = "Church / organization type is required.";
    if (!isRequired(details.branchLocation))
      errors.branchLocation = "Main branch / location is required.";
    if (details.website.trim() && !/^https?:\/\/\S+\.\S+/.test(details.website.trim()))
      errors.website = "Use a full URL beginning with http:// or https://.";
  }

  if (industry === "RECREATION") {
    if (!isRequired(details.facilityType))
      errors.facilityType = "Facility type is required.";
    if (!isRequired(details.facilityLocation))
      errors.facilityLocation = "Main facility location is required.";
  }

  return errors;
}

export function hasErrors(errors: FieldErrors): boolean {
  return Object.keys(errors).length > 0;
}
