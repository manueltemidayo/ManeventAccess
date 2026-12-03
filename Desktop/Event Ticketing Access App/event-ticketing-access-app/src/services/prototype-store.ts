/**
 * Prototype-only browser store.
 *
 * This file deliberately lives outside UI components so a real API/identity
 * provider can replace it later. The password digest below is NOT production
 * security: it is only used to avoid keeping plaintext passwords in browser
 * storage during this frontend phase.
 */
import type { User, Session } from "@/types/auth.types";
import type { Workspace, WorkspaceMembership } from "@/types/workspace.types";

const DATA_KEY = "gateway.prototype.data.v1";
const SESSION_KEY = "gateway.prototype.session.v1";

export type StoredAccount = User & { passwordDigest: string };

export type PrototypeData = {
  accounts: StoredAccount[];
  workspaces: Workspace[];
  memberships: WorkspaceMembership[];
};

function emptyData(): PrototypeData {
  return { accounts: [], workspaces: [], memberships: [] };
}

function canUseBrowser(): boolean {
  return typeof window !== "undefined";
}

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return { ...fallback, ...(JSON.parse(raw) as Partial<T>) };
  } catch {
    return fallback;
  }
}

export function readData(): PrototypeData {
  if (!canUseBrowser()) return emptyData();
  return safeParse<PrototypeData>(
    window.localStorage.getItem(DATA_KEY),
    emptyData(),
  );
}

export function writeData(data: PrototypeData): void {
  if (!canUseBrowser()) return;
  window.localStorage.setItem(DATA_KEY, JSON.stringify(data));
}

export function readSession(): Session | null {
  if (!canUseBrowser()) return null;
  const local = safeParse<Session | null>(window.localStorage.getItem(SESSION_KEY), null);
  if (local && local.token) return local;
  const session = safeParse<Session | null>(window.sessionStorage.getItem(SESSION_KEY), null);
  return session && session.token ? session : null;
}

export function writeSession(session: Session | null, persistent = true): void {
  if (!canUseBrowser()) return;

  window.localStorage.removeItem(SESSION_KEY);
  window.sessionStorage.removeItem(SESSION_KEY);

  if (!session) return;
  const normalized: Session = { ...session, persistent };
  const target = persistent ? window.localStorage : window.sessionStorage;
  target.setItem(SESSION_KEY, JSON.stringify(normalized));
}

export async function hashPassword(password: string): Promise<string> {
  const salt = "gateway.prototype.salt.v1";
  const subtle = globalThis.crypto?.subtle;

  if (!subtle) {
    throw new Error(
      "Secure browser context is required for the prototype credential hash.",
    );
  }

  const bytes = new TextEncoder().encode(`${salt}::${password}`);
  const digest = await subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function createId(prefix: string): string {
  const random = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now().toString(36)}-${random}`;
}

/**
 * Seeds a small set of demo accounts/workspaces so the full journey can be
 * tested without a backend. This runs once per browser profile.
 */
export async function ensureSeeded(): Promise<PrototypeData> {
  const existing = readData();
  if (existing.accounts.length > 0) return existing;

  const now = new Date().toISOString();
  const digest = await hashPassword("Demo1234!");

  const accounts: StoredAccount[] = [
    {
      id: "user-demo-multi",
      firstName: "Alex",
      lastName: "Morgan",
      email: "demo-multi@gateway.test",
      accountType: "ORGANIZATION",
      createdAt: now,
      passwordDigest: digest,
    },
    {
      id: "user-demo-single",
      firstName: "Jordan",
      lastName: "Lee",
      email: "demo-single@gateway.test",
      accountType: "ORGANIZATION",
      createdAt: now,
      passwordDigest: digest,
    },
    {
      id: "user-demo-none",
      firstName: "Sam",
      lastName: "Taylor",
      email: "demo-none@gateway.test",
      accountType: "INDIVIDUAL",
      createdAt: now,
      passwordDigest: digest,
    },
  ];

  const workspaces: Workspace[] = [
    {
      id: "ws-global-summit",
      name: "Global Summit 2026",
      slug: "global-summit-2026",
      industry: "EVENTS",
      organizationName: "Gateway Events",
      createdAt: now,
      logo: null,
    },
    {
      id: "ws-grace-community",
      name: "Grace Community Church",
      slug: "grace-community",
      industry: "CHURCH",
      organizationName: "Grace Community",
      createdAt: now,
      logo: null,
    },
    {
      id: "ws-northview",
      name: "Northview Academy",
      slug: "northview-academy",
      industry: "EDUCATION",
      organizationName: "Northview Academy",
      createdAt: now,
      logo: null,
    },
    {
      id: "ws-riverside",
      name: "Riverside Recreation",
      slug: "riverside-recreation",
      industry: "RECREATION",
      organizationName: "Riverside Parks",
      createdAt: now,
      logo: null,
    },
  ];

  const memberships: WorkspaceMembership[] = [
    {
      id: "mem-demo-multi-events",
      userId: "user-demo-multi",
      workspaceId: "ws-global-summit",
      role: "OWNER",
    },
    {
      id: "mem-demo-multi-church",
      userId: "user-demo-multi",
      workspaceId: "ws-grace-community",
      role: "ADMIN",
    },
    {
      id: "mem-demo-single-school",
      userId: "user-demo-single",
      workspaceId: "ws-northview",
      role: "OWNER",
    },
  ];

  const seeded: PrototypeData = { accounts, workspaces, memberships };
  writeData(seeded);
  return seeded;
}
