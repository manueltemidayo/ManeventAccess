import type { Metadata } from "next";
import { DashboardModulePlaceholder } from "@/features/dashboard/components/DashboardModulePlaceholder";

export const metadata: Metadata = { title: "Attendance" };

export default function AttendancePage() {
  return <DashboardModulePlaceholder title="Attendance" />;
}
