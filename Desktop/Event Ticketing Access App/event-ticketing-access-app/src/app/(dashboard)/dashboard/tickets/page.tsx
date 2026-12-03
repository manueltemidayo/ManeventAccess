import type { Metadata } from "next";
import { DashboardModulePlaceholder } from "@/features/dashboard/components/DashboardModulePlaceholder";

export const metadata: Metadata = { title: "Tickets" };

export default function TicketsPage() {
  return <DashboardModulePlaceholder title="Tickets" />;
}
