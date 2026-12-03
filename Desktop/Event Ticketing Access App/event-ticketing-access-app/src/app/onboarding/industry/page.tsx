import type { Metadata } from "next";
import { IndustrySelectionForm } from "@/features/onboarding/components/IndustrySelectionForm";

export const metadata: Metadata = {
  title: "Choose industry",
};

export default function IndustryPage() {
  return <IndustrySelectionForm />;
}
