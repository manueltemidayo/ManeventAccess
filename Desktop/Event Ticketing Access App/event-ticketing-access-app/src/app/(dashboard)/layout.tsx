import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DashboardShell } from "@/features/dashboard/components/DashboardShell";

export const metadata: Metadata = {
  title: "Dashboard",
};

/** Shared shell for every route inside the dashboard route group. */
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
