import type { Metadata } from "next";
import { EventsOverviewDashboard } from "@/features/events/components/EventsOverviewDashboard";

export const metadata: Metadata = { title: "Events workspace" };

export default function EventsPage() {
  return <EventsOverviewDashboard />;
}
