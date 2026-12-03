import type { Metadata } from "next";
import { DashboardModulePlaceholder } from "@/features/dashboard/components/DashboardModulePlaceholder";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return <DashboardModulePlaceholder title="Settings" />;
}
