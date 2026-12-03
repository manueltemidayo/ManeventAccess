import type { Metadata } from "next";
import { IndustryDashboardPlaceholder } from "@/features/dashboard/components/IndustryDashboardPlaceholder";

export const metadata: Metadata = { title: "Church workspace" };

export default function ChurchPage() {
  return <IndustryDashboardPlaceholder industry="CHURCH" />;
}
