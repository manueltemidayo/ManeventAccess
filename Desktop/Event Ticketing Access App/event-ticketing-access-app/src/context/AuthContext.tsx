"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { AuthResult, SignInInput, SignUpInput, User } from "@/types/auth.types";
import type { Workspace, WorkspaceMembership } from "@/types/workspace.types";
import type { WorkspaceDetails } from "@/types/onboarding.types";
import {
  getCurrentSession,
  getCurrentUser,
  getUserMemberships,
  getUserWorkspaces,
  signIn as signInService,
  signOut as signOutService,
  signUp as signUpService,
  updateCurrentUser,
} from "@/services/auth.service";
import {
  createWorkspace as createWorkspaceService,
  joinWorkspace as joinWorkspaceService,
  selectWorkspace as selectWorkspaceService,
  type CreateWorkspaceInput,
  type CreateWorkspaceResult,
} from "@/services/workspace.service";

type AuthStatus = "loading" | "ready";

type ProfileUpdates = Partial<
  Pick<
    User,
    "firstName" | "lastName" | "email" | "accountType" | "phone" | "country" | "avatarUrl"
  >
>;

type AuthSnapshot = {
  status: AuthStatus;
  user: User | null;
  memberships: WorkspaceMembership[];
  workspaces: Workspace[];
  selectedWorkspaceId: string | null;
  error: string | null;
};

type AuthContextValue = AuthSnapshot & {
  signUp: (input: SignUpInput) => Promise<AuthResult>;
  signIn: (input: SignInInput) => Promise<AuthResult>;
  signOut: () => Promise<void>;
  refresh: () => Promise<void>;
  updateProfile: (updates: ProfileUpdates) => Promise<User | null>;
  createWorkspace: (
    input: Omit<CreateWorkspaceInput, "details"> & { details: WorkspaceDetails },
  ) => Promise<CreateWorkspaceResult>;
  joinWorkspace: (invitation: string) => Promise<{
    workspace: Workspace;
    membership: WorkspaceMembership;
  }>;
  selectWorkspace: (workspaceId: string) => Promise<Workspace>;
  clearError: () => void;
};

const initialSnapshot: AuthSnapshot = {
  status: "loading",
  user: null,
  memberships: [],
  workspaces: [],
  selectedWorkspaceId: null,
  error: null,
};

/**
 * Module-level store keeps browser-backed session state outside React so the
 * provider can hydrate with `useSyncExternalStore` instead of setting state
 * directly inside an effect.
 */
let authSnapshot: AuthSnapshot = initialSnapshot;
const authListeners = new Set<() => void>();

function subscribeAuth(listener: () => void): () => void {
  authListeners.add(listener);
  return () => {
    authListeners.delete(listener);
  };
}

function getAuthSnapshot(): AuthSnapshot {
  return authSnapshot;
}

function getServerAuthSnapshot(): AuthSnapshot {
  return initialSnapshot;
}

function updateAuthSnapshot(patch: Partial<AuthSnapshot>): void {
  authSnapshot = { ...authSnapshot, ...patch };
  authListeners.forEach((listener) => listener());
}

function messageFrom(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

function applyAuthResult(result: AuthResult): void {
  updateAuthSnapshot({
    user: result.user,
    memberships: result.memberships,
    workspaces: result.workspaces,
    selectedWorkspaceId: result.memberships[0]?.workspaceId ?? null,
    error: null,
  });
}

const AuthContext = createContext<AuthContextValue | null>(null);

/** App-wide prototype session state. Never treat this as authorization. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeAuth,
    getAuthSnapshot,
    getServerAuthSnapshot,
  );

  const refresh = useCallback(async () => {
    try {
      const currentUser = await getCurrentUser();
      const session = await getCurrentSession();

      if (!currentUser) {
        updateAuthSnapshot({
          user: null,
          memberships: [],
          workspaces: [],
          selectedWorkspaceId: null,
          error: null,
        });
      } else {
        const [nextMemberships, nextWorkspaces] = await Promise.all([
          getUserMemberships(currentUser.id),
          getUserWorkspaces(currentUser.id),
        ]);
        updateAuthSnapshot({
          user: currentUser,
          memberships: nextMemberships,
          workspaces: nextWorkspaces,
          selectedWorkspaceId: session?.selectedWorkspaceId ?? null,
          error: null,
        });
      }
    } catch (loadError) {
      updateAuthSnapshot({ error: messageFrom(loadError) });
    } finally {
      updateAuthSnapshot({ status: "ready" });
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const signUp = useCallback(
    async (input: SignUpInput) => {
      updateAuthSnapshot({ status: "loading" });
      try {
        const result = await signUpService(input);
        applyAuthResult(result);
        return result;
      } catch (signUpError) {
        const message = messageFrom(signUpError);
        updateAuthSnapshot({ error: message });
        throw new Error(message);
      } finally {
        updateAuthSnapshot({ status: "ready" });
      }
    },
    [],
  );

  const signIn = useCallback(async (input: SignInInput) => {
    updateAuthSnapshot({ status: "loading" });
    try {
      const result = await signInService(input);
      applyAuthResult(result);
      return result;
    } catch (signInError) {
      const message = messageFrom(signInError);
      updateAuthSnapshot({ error: message });
      throw new Error(message);
    } finally {
      updateAuthSnapshot({ status: "ready" });
    }
  }, []);

  const signOut = useCallback(async () => {
    await signOutService();
    updateAuthSnapshot({
      user: null,
      memberships: [],
      workspaces: [],
      selectedWorkspaceId: null,
      error: null,
    });
  }, []);

  const updateProfile = useCallback(
    async (updates: ProfileUpdates) => {
      try {
        const updated = await updateCurrentUser(updates);
        if (updated) await refresh();
        return updated;
      } catch (profileError) {
        updateAuthSnapshot({ error: messageFrom(profileError) });
        return null;
      }
    },
    [refresh],
  );

  const createWorkspace = useCallback(
    async (input: Omit<CreateWorkspaceInput, "details"> & { details: WorkspaceDetails }) => {
      try {
        const result = await createWorkspaceService(input);
        await refresh();
        updateAuthSnapshot({ selectedWorkspaceId: result.workspace.id });
        return result;
      } catch (creationError) {
        const message = messageFrom(creationError);
        updateAuthSnapshot({ error: message });
        throw new Error(message);
      }
    },
    [refresh],
  );

  const joinWorkspace = useCallback(
    async (invitation: string) => {
      try {
        const result = await joinWorkspaceService(invitation);
        await refresh();
        updateAuthSnapshot({ selectedWorkspaceId: result.workspace.id });
        return result;
      } catch (joinError) {
        const message = messageFrom(joinError);
        updateAuthSnapshot({ error: message });
        throw new Error(message);
      }
    },
    [refresh],
  );

  const selectWorkspace = useCallback(async (workspaceId: string) => {
    try {
      const workspace = await selectWorkspaceService(workspaceId);
      updateAuthSnapshot({ selectedWorkspaceId: workspace.id, error: null });
      return workspace;
    } catch (selectionError) {
      const message = messageFrom(selectionError);
      updateAuthSnapshot({ error: message });
      throw new Error(message);
    }
  }, []);

  const clearError = useCallback(() => updateAuthSnapshot({ error: null }), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      ...snapshot,
      signUp,
      signIn,
      signOut,
      refresh,
      updateProfile,
      createWorkspace,
      joinWorkspace,
      selectWorkspace,
      clearError,
    }),
    [
      snapshot,
      signUp,
      signIn,
      signOut,
      refresh,
      updateProfile,
      createWorkspace,
      joinWorkspace,
      selectWorkspace,
      clearError,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}
