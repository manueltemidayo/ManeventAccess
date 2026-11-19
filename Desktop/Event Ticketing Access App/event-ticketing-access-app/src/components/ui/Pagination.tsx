"use client";

import MuiPagination from "@mui/material/Pagination";
import type { UiSize } from "@/types/ui";

export type AppPaginationProps = {
  page: number;
  count: number;
  onChange: (page: number) => void;
  size?: UiSize;
  disabled?: boolean;
};

/** Standard page navigation control. */
export function AppPagination({
  page,
  count,
  onChange,
  size = "medium",
  disabled = false,
}: AppPaginationProps) {
  return (
    <MuiPagination
      page={page}
      count={count}
      onChange={(_event, value) => onChange(value)}
      size={size === "medium" ? undefined : size}
      disabled={disabled}
      color="primary"
      shape="rounded"
    />
  );
}
