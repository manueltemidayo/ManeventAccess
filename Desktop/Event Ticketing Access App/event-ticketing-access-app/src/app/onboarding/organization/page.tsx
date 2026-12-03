import type { Metadata } from "next";
import { OrganizationDetailsForm } from "@/features/onboarding/components/OrganizationDetailsForm";

export const metadata: Metadata = {
  title: "Organization details",
};

export default function OrganizationPage() {
  return <OrganizationDetailsForm />;
}
