import type { Metadata } from "next";
import { IndustryWorkspaceForm } from "@/features/onboarding/components/IndustryWorkspaceForm";

export const metadata: Metadata = {
  title: "Events workspace setup",
};

export default function EventsOnboardingPage() {
  return <IndustryWorkspaceForm industry="EVENTS" />;
}
