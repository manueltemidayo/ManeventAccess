/**
 * Prototype workspace service.
 *
 * All records are kept in the browser store. A real backend can replace these
 * functions without changing the feature components that call them.
 */
import type { Industry, Workspace, WorkspaceMembership } from "@/types/workspace.types";
import type { WorkspaceDetails } from "@/types/onboarding.types";
import { hasErrors, slugify, validateWorkspaceDetails } from "@/utils/validation";
import {
  createId,
  ensureSeeded,
  readSession,
  writeData,
  writeSession,
} from "./prototype-store";

export const PROTOTYPE_INVITE_CODE = "GATEWAY-DEMO";

export type CreateWorkspaceInput = {
  industry: Industry;
  details: WorkspaceDetails;
  organizationName?: string;
  logoUrl?: string | null;
};

export type CreateWorkspaceResult = {
  workspace: Workspace;
  membership: WorkspaceMembership;
};

export async function getUserWorkspaces(userId: string): Promise<Workspace[]> {
  const data = await ensureSeeded();
  const memberships = data.memberships.filter(
    (membership) => membership.userId === userId,
  );
  return data.workspaces.filter((workspace) =>
    memberships.some((membership) => membership.workspaceId === workspace.id),
  );
}

export async function createWorkspace(
  input: CreateWorkspaceInput,
): Promise<CreateWorkspaceResult> {
  const errors = validateWorkspaceDetails(input.industry, input.details);
  if (hasErrors(errors)) {
    throw new Error("Complete all required workspace details before creating it.");
  }

  const data = await ensureSeeded();
  const session = readSession();
  if (!session) throw new Error("Your prototype session has expired. Please sign in again.");

  const slug = input.details.slug.trim() || slugify(input.details.name);
  if (data.workspaces.some((workspace) => workspace.slug === slug)) {
    throw new Error("That workspace URL is already in use. Choose a different slug.");
  }

  const now = new Date().toISOString();
  const workspace: Workspace = {
    id: createId("ws"),
    name: input.details.name.trim(),
    slug,
    industry: input.industry,
    organizationName:
      input.organizationName?.trim() || input.details.name.trim(),
    logo: input.logoUrl?.trim() || null,
    createdAt: now,
  };

  const membership: WorkspaceMembership = {
    id: createId("mem"),
    userId: session.userId,
    workspaceId: workspace.id,
    role: "OWNER",
  };

  writeData({
    ...data,
    workspaces: [...data.workspaces, workspace],
    memberships: [...data.memberships, membership],
  });

  writeSession(
    { ...session, selectedWorkspaceId: workspace.id },
    session.persistent ?? true,
  );

  return { workspace, membership };
}

export async function joinWorkspace(
  invitation: string,
): Promise<{ workspace: Workspace; membership: WorkspaceMembership }> {
  const data = await ensureSeeded();
  const session = readSession();
  if (!session) throw new Error("Your prototype session has expired. Please sign in again.");

  const normalized = invitation.trim().toUpperCase();
  const fromLink = normalized.includes("GATEWAY-DEMO") ? PROTOTYPE_INVITE_CODE : normalized;

  if (fromLink !== PROTOTYPE_INVITE_CODE) {
    throw new Error(
      "This prototype only accepts the demo invitation code GATEWAY-DEMO.",
    );
  }

  const workspace = data.workspaces.find((item) => item.id === "ws-riverside");
  if (!workspace) throw new Error("The demo workspace is unavailable.");

  const existing = data.memberships.find(
    (item) => item.userId === session.userId && item.workspaceId === workspace.id,
  );

  if (existing) {
    writeSession(
      { ...session, selectedWorkspaceId: workspace.id },
      session.persistent ?? true,
    );
    return { workspace, membership: existing };
  }

  const membership: WorkspaceMembership = {
    id: createId("mem"),
    userId: session.userId,
    workspaceId: workspace.id,
    role: "MEMBER",
  };

  writeData({ ...data, memberships: [...data.memberships, membership] });
  writeSession(
    { ...session, selectedWorkspaceId: workspace.id },
    session.persistent ?? true,
  );

  return { workspace, membership };
}

export async function selectWorkspace(workspaceId: string): Promise<Workspace> {
  const data = await ensureSeeded();
  const session = readSession();
  if (!session) throw new Error("Your prototype session has expired. Please sign in again.");

  const canAccess = data.memberships.some(
    (membership) =>
      membership.userId === session.userId && membership.workspaceId === workspaceId,
  );
  if (!canAccess) throw new Error("You do not have access to that workspace.");

  const workspace = data.workspaces.find((item) => item.id === workspaceId);
  if (!workspace) throw new Error("Workspace not found.");

  writeSession(
    { ...session, selectedWorkspaceId: workspaceId },
    session.persistent ?? true,
  );
  return workspace;
}
