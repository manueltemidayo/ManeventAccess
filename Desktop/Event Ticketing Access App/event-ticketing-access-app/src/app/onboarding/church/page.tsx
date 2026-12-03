import type { Metadata } from "next";
import { IndustryWorkspaceForm } from "@/features/onboarding/components/IndustryWorkspaceForm";

export const metadata: Metadata = {
  title: "Church workspace setup",
};

export default function ChurchOnboardingPage() {
  return <IndustryWorkspaceForm industry="CHURCH" />;
}
