"use client";

import MuiTab from "@mui/material/Tab";
import MuiTabs, { type TabsProps } from "@mui/material/Tabs";
import type { ReactElement } from "react";

export type AppTabItem = {
  label: string;
  value: string;
  icon?: ReactElement;
  disabled?: boolean;
};

export type AppTabsProps = {
  items: AppTabItem[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
  variant?: TabsProps["variant"];
};

/** Accessible tab navigation with string values. */
export function AppTabs({
  items,
  value,
  onChange,
  ariaLabel,
  variant = "standard",
}: AppTabsProps) {
  return (
    <MuiTabs
      value={value}
      onChange={(_event, nextValue) => onChange(String(nextValue))}
      aria-label={ariaLabel}
      variant={variant}
      scrollButtons="auto"
      allowScrollButtonsMobile
    >
      {items.map((item) => (
        <MuiTab
          key={item.value}
          value={item.value}
          label={item.label}
          icon={item.icon}
          disabled={item.disabled}
          iconPosition="start"
        />
      ))}
    </MuiTabs>
  );
}
