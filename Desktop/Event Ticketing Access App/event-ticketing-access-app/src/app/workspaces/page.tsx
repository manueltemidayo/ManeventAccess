import type { Metadata } from "next";
import { WorkspaceSelection } from "@/features/workspaces/components/WorkspaceSelection";

export const metadata: Metadata = {
  title: "Workspaces",
};

export default function WorkspacesPage() {
  return <WorkspaceSelection />;
}
