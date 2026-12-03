import type { Metadata } from "next";
import { JoinWorkspaceForm } from "@/features/workspaces/components/JoinWorkspaceForm";

export const metadata: Metadata = {
  title: "Join workspace",
};

export default function JoinWorkspacePage() {
  return <JoinWorkspaceForm />;
}
