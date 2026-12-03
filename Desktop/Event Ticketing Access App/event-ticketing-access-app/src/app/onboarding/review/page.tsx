import type { Metadata } from "next";
import { ReviewForm } from "@/features/onboarding/components/ReviewForm";

export const metadata: Metadata = {
  title: "Review workspace",
};

export default function ReviewPage() {
  return <ReviewForm />;
}
