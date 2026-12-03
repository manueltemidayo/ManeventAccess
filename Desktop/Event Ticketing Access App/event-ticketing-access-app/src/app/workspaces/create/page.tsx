import type { Metadata } from "next";
import { WorkspaceCreateEntry } from "@/features/workspaces/components/WorkspaceCreateEntry";

export const metadata: Metadata = {
  title: "Create workspace",
};

export default function CreateWorkspacePage() {
  return <WorkspaceCreateEntry />;
}
