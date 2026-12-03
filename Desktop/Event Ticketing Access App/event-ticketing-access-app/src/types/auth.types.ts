import type { AccountType } from "./workspace.types";

/** Prototype user model. Extensible when a real identity provider is added. */
export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  accountType: AccountType | null;
  phone?: string;
  country?: string;
  avatarUrl?: string | null;
  createdAt: string;
};

/** Prototype session. Not a secure token and not suitable for production. */
export type Session = {
  token: string;
  userId: string;
  createdAt: string;
  selectedWorkspaceId?: string | null;
  persistent?: boolean;
};

export type SignUpInput = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export type SignInInput = {
  email: string;
  password: string;
};

export type AuthResult = {
  user: User;
  memberships: import("./workspace.types").WorkspaceMembership[];
  workspaces: import("./workspace.types").Workspace[];
};
