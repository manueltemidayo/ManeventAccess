import type { Metadata } from "next";
import { IndustryWorkspaceForm } from "@/features/onboarding/components/IndustryWorkspaceForm";

export const metadata: Metadata = {
  title: "Education workspace setup",
};

export default function EducationOnboardingPage() {
  return <IndustryWorkspaceForm industry="EDUCATION" />;
}
