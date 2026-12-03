import type { Metadata } from "next";
import { DashboardModulePlaceholder } from "@/features/dashboard/components/DashboardModulePlaceholder";

export const metadata: Metadata = { title: "People" };

export default function PeoplePage() {
  return <DashboardModulePlaceholder title="People" />;
}
