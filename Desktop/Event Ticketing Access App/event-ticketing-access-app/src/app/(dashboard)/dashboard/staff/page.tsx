import type { Metadata } from "next";
import { DashboardModulePlaceholder } from "@/features/dashboard/components/DashboardModulePlaceholder";

export const metadata: Metadata = { title: "Staff" };

export default function StaffPage() {
  return <DashboardModulePlaceholder title="Staff" />;
}
