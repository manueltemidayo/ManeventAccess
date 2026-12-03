import type { Metadata } from "next";
import { DashboardModulePlaceholder } from "@/features/dashboard/components/DashboardModulePlaceholder";

export const metadata: Metadata = { title: "Reports" };

export default function ReportsPage() {
  return <DashboardModulePlaceholder title="Reports" />;
}
