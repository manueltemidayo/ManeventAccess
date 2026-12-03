import type { Metadata } from "next";
import { EducationOverviewDashboard } from "@/features/education/components/EducationOverviewDashboard";

export const metadata: Metadata = { title: "Education workspace" };

export default function EducationPage() {
  return <EducationOverviewDashboard />;
}
