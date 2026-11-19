"use client";

import type { ReactNode } from "react";
import type {} from "@mui/x-date-pickers/AdapterDayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

type AppDateProviderProps = {
  children: ReactNode;
};

/**
 * Single date-localization provider for the whole app.
 *
 * Wrapping the app once avoids repeating this boilerplate around every date
 * picker. Day.js is the chosen adapter because it is lightweight.
 */
export function AppDateProvider({ children }: AppDateProviderProps) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      {children}
    </LocalizationProvider>
  );
}
