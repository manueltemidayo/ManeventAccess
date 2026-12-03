import type { Metadata } from "next";
import { IndustryDashboardPlaceholder } from "@/features/dashboard/components/IndustryDashboardPlaceholder";

export const metadata: Metadata = { title: "Recreation workspace" };

export default function RecreationPage() {
  return <IndustryDashboardPlaceholder industry="RECREATION" />;
}
