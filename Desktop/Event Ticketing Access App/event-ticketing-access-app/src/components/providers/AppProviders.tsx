"use client";

import type { ReactNode } from "react";
import { AuthProvider } from "@/context/AuthContext";
import { OnboardingProvider } from "@/context/OnboardingContext";
import { AppDateProvider } from "./AppDateProvider";
import { AppThemeProvider } from "./AppThemeProvider";

type AppProvidersProps = {
  children: ReactNode;
};

/** Composes all app-wide client providers in one clear place. */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <AppThemeProvider>
      <AppDateProvider>
        <AuthProvider>
          <OnboardingProvider>{children}</OnboardingProvider>
        </AuthProvider>
      </AppDateProvider>
    </AppThemeProvider>
  );
}
