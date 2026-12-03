/** Workspace and platform enums/types shared across features. */

export type Industry = "EVENTS" | "EDUCATION" | "CHURCH" | "RECREATION";

export type AccountType = "INDIVIDUAL" | "ORGANIZATION";

export type Role = "OWNER" | "ADMIN" | "STAFF" | "MEMBER";

export type Workspace = {
  id: string;
  name: string;
  slug: string;
  industry: Industry;
  organizationName: string;
  logo?: string | null;
  createdAt: string;
};

export type WorkspaceMembership = {
  id: string;
  userId: string;
  workspaceId: string;
  role: Role;
};
