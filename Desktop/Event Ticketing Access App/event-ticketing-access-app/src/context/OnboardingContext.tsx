"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  emptyOnboardingState,
  type OnboardingState,
  type OrganizationDetails,
  type PersonalProfile,
  type SignUpDraft,
  type WorkspaceDetails,
} from "@/types/onboarding.types";
import type { AccountType, Industry } from "@/types/workspace.types";

const STORAGE_KEY = "gateway.onboarding.v1";
const serverSnapshot = emptyOnboardingState();

type OnboardingContextValue = {
  hydrated: boolean;
  state: OnboardingState;
  setSignUpDraft: (draft: Partial<SignUpDraft>) => void;
  setAccountType: (accountType: AccountType) => void;
  setPersonalProfile: (profile: Partial<PersonalProfile>) => void;
  setOrganization: (details: Partial<OrganizationDetails>) => void;
  setIndustry: (industry: Industry) => void;
  setWorkspaceDetails: (details: Partial<WorkspaceDetails>) => void;
  setCreatedWorkspaceId: (workspaceId: string) => void;
  reset: () => void;
};

/**
 * Persisted onboarding draft. No password is ever written here.
 *
 * The state lives in a small external store so React can read it with
 * `useSyncExternalStore`; this avoids a setState-in-effect hydration pattern.
 */
let onboardingSnapshot: OnboardingState = serverSnapshot;
let clientSnapshotLoaded = false;
const onboardingListeners = new Set<() => void>();

function subscribeOnboarding(listener: () => void): () => void {
  onboardingListeners.add(listener);
  return () => {
    onboardingListeners.delete(listener);
  };
}

function getOnboardingSnapshot(): OnboardingState {
  if (typeof window === "undefined") return serverSnapshot;

  if (!clientSnapshotLoaded) {
    clientSnapshotLoaded = true;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as Partial<OnboardingState>) : null;
      onboardingSnapshot = parsed
        ? { ...emptyOnboardingState(), ...parsed }
        : emptyOnboardingState();
    } catch {
      onboardingSnapshot = emptyOnboardingState();
    }
  }

  return onboardingSnapshot;
}

function getServerOnboardingSnapshot(): OnboardingState {
  return serverSnapshot;
}

function updateOnboardingSnapshot(
  updater: (current: OnboardingState) => OnboardingState,
): void {
  onboardingSnapshot = updater(onboardingSnapshot);
  clientSnapshotLoaded = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(onboardingSnapshot));
  } catch {
    // Browser storage can be unavailable or full; onboarding still works in memory.
  }
  onboardingListeners.forEach((listener) => listener());
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(
    subscribeOnboarding,
    getOnboardingSnapshot,
    getServerOnboardingSnapshot,
  );

  const setSignUpDraft = useCallback((draft: Partial<SignUpDraft>) => {
    updateOnboardingSnapshot((current) => ({
      ...current,
      signUpDraft: { ...current.signUpDraft, ...draft },
    }));
  }, []);

  const setAccountType = useCallback((accountType: AccountType) => {
    updateOnboardingSnapshot((current) => ({ ...current, accountType }));
  }, []);

  const setPersonalProfile = useCallback((profile: Partial<PersonalProfile>) => {
    updateOnboardingSnapshot((current) => ({
      ...current,
      personalProfile: { ...current.personalProfile, ...profile },
    }));
  }, []);

  const setOrganization = useCallback((details: Partial<OrganizationDetails>) => {
    updateOnboardingSnapshot((current) => ({
      ...current,
      organization: { ...current.organization, ...details },
    }));
  }, []);

  const setIndustry = useCallback((industry: Industry) => {
    updateOnboardingSnapshot((current) => ({
      ...current,
      industry,
      createdWorkspaceId: null,
    }));
  }, []);

  const setWorkspaceDetails = useCallback((details: Partial<WorkspaceDetails>) => {
    updateOnboardingSnapshot((current) => ({
      ...current,
      workspaceDetails: { ...current.workspaceDetails, ...details },
    }));
  }, []);

  const setCreatedWorkspaceId = useCallback((workspaceId: string) => {
    updateOnboardingSnapshot((current) => ({ ...current, createdWorkspaceId: workspaceId }));
  }, []);

  const reset = useCallback(() => {
    updateOnboardingSnapshot(() => emptyOnboardingState());
  }, []);

  const value = useMemo<OnboardingContextValue>(
    () => ({
      hydrated: true,
      state,
      setSignUpDraft,
      setAccountType,
      setPersonalProfile,
      setOrganization,
      setIndustry,
      setWorkspaceDetails,
      setCreatedWorkspaceId,
      reset,
    }),
    [
      state,
      setSignUpDraft,
      setAccountType,
      setPersonalProfile,
      setOrganization,
      setIndustry,
      setWorkspaceDetails,
      setCreatedWorkspaceId,
      reset,
    ],
  );

  return (
    <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>
  );
}

export function useOnboarding(): OnboardingContextValue {
  const context = useContext(OnboardingContext);
  if (!context)
    throw new Error("useOnboarding must be used inside OnboardingProvider.");
  return context;
}
