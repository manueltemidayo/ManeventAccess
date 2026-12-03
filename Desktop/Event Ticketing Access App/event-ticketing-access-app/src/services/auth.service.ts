/**
 * Prototype authentication service.
 *
 * This is intentionally separated from UI so it can be replaced by a real
 * identity provider later. It is NOT production security: the session is a
 * browser-stored token and credentials are SHA-256 digests, not server-issued.
 */
import type { AuthResult, Session, SignInInput, SignUpInput, User } from "@/types/auth.types";
import type { Workspace, WorkspaceMembership } from "@/types/workspace.types";
import {
  createId,
  ensureSeeded,
  hashPassword,
  readSession,
  writeData,
  writeSession,
} from "./prototype-store";

function toUser(account: User): User {
  const { id, firstName, lastName, email, accountType, phone, country, avatarUrl, createdAt } =
    account;
  return { id, firstName, lastName, email, accountType, phone, country, avatarUrl, createdAt };
}

function buildResult(
  data: Awaited<ReturnType<typeof ensureSeeded>>,
  userId: string,
): AuthResult {
  const account = data.accounts.find((item) => item.id === userId);
  if (!account) throw new Error("Account not found.");

  const memberships = data.memberships.filter(
    (membership) => membership.userId === userId,
  );
  const workspaces = data.workspaces.filter((workspace) =>
    memberships.some((membership) => membership.workspaceId === workspace.id),
  );

  return { user: toUser(account), memberships, workspaces };
}

export async function findAccountByEmail(email: string): Promise<User | null> {
  const data = await ensureSeeded();
  const normalized = email.trim().toLowerCase();
  const account = data.accounts.find(
    (item) => item.email.toLowerCase() === normalized,
  );
  return account ? toUser(account) : null;
}

export async function signUp(input: SignUpInput): Promise<AuthResult> {
  const data = await ensureSeeded();
  const normalizedEmail = input.email.trim().toLowerCase();

  if (data.accounts.some((item) => item.email.toLowerCase() === normalizedEmail)) {
    throw new Error("An account with this email already exists. Sign in instead.");
  }

  const account = {
    id: createId("user"),
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    email: normalizedEmail,
    accountType: null,
    createdAt: new Date().toISOString(),
    passwordDigest: await hashPassword(input.password),
  };

  const nextData = {
    ...data,
    accounts: [...data.accounts, account],
  };
  writeData(nextData);

  const session: Session = {
    token: createId("session"),
    userId: account.id,
    createdAt: new Date().toISOString(),
    selectedWorkspaceId: null,
    persistent: true,
  };
  writeSession(session, true);

  return buildResult(nextData, account.id);
}

export async function signIn(input: SignInInput): Promise<AuthResult> {
  const data = await ensureSeeded();
  const normalizedEmail = input.email.trim().toLowerCase();
  const account = data.accounts.find(
    (item) => item.email.toLowerCase() === normalizedEmail,
  );

  if (!account) {
    throw new Error("We couldn't find an account with that email address.");
  }

  const digest = await hashPassword(input.password);
  if (digest !== account.passwordDigest) {
    throw new Error("That password is incorrect. Please try again.");
  }

  const memberships = data.memberships.filter(
    (membership) => membership.userId === account.id,
  );

  const session: Session = {
    token: createId("session"),
    userId: account.id,
    createdAt: new Date().toISOString(),
    selectedWorkspaceId: memberships[0]?.workspaceId ?? null,
    persistent: true,
  };
  writeSession(session, true);

  return buildResult(data, account.id);
}

export async function signOut(): Promise<void> {
  writeSession(null);
}

export async function getCurrentUser(): Promise<User | null> {
  const data = await ensureSeeded();
  const session = readSession();
  if (!session) return null;
  const account = data.accounts.find((item) => item.id === session.userId);
  return account ? toUser(account) : null;
}

export async function getCurrentSession(): Promise<Session | null> {
  await ensureSeeded();
  return readSession();
}

export async function getUserMemberships(
  userId: string,
): Promise<WorkspaceMembership[]> {
  const data = await ensureSeeded();
  return data.memberships.filter((membership) => membership.userId === userId);
}

export async function getUserWorkspaces(userId: string): Promise<Workspace[]> {
  const data = await ensureSeeded();
  const memberships = data.memberships.filter(
    (membership) => membership.userId === userId,
  );
  return data.workspaces.filter((workspace) =>
    memberships.some((membership) => membership.workspaceId === workspace.id),
  );
}

export async function updateCurrentUser(
  updates: Partial<
    Pick<
      User,
      "firstName" | "lastName" | "email" | "accountType" | "phone" | "country" | "avatarUrl"
    >
  >,
): Promise<User | null> {
  const data = await ensureSeeded();
  const session = readSession();
  if (!session) return null;

  const index = data.accounts.findIndex((item) => item.id === session.userId);
  if (index < 0) return null;

  const updated = { ...data.accounts[index], ...updates };
  const accounts = [...data.accounts];
  accounts[index] = updated;
  writeData({ ...data, accounts });

  return toUser(updated);
}
