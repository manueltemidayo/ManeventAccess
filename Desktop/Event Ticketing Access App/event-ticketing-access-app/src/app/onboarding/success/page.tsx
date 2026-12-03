import type { Metadata } from "next";
import { WorkspaceSuccess } from "@/features/onboarding/components/WorkspaceSuccess";

export const metadata: Metadata = {
  title: "Workspace ready",
};

export default function SuccessPage() {
  return <WorkspaceSuccess />;
}
