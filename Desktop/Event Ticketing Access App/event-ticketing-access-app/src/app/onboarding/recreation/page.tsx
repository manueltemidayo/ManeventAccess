import type { Metadata } from "next";
import { IndustryWorkspaceForm } from "@/features/onboarding/components/IndustryWorkspaceForm";

export const metadata: Metadata = {
  title: "Recreation workspace setup",
};

export default function RecreationOnboardingPage() {
  return <IndustryWorkspaceForm industry="RECREATION" />;
}
