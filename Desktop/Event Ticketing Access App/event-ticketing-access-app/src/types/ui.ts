import type { ReactNode } from "react";

/** Component sizes used consistently across the design system. */
export type UiSize = "small" | "medium" | "large";

/** Semantic colours used by badges, states, and feedback components. */
export type SemanticTone =
  | "primary"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "neutral";

/** A reusable option shape for selects and radio groups. */
export type SelectOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

/** Column definition for the reusable DataTable component. */
export type DataTableColumn<T> = {
  id: string;
  header: string;
  accessor: (row: T) => ReactNode;
  align?: "left" | "center" | "right";
  minWidth?: number | string;
};

/** Props for the reusable DataTable component. */
export type DataTableProps<T> = {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string | number;
  caption?: string;
  size?: UiSize;
  dense?: boolean;
  minWidth?: number | string;
  emptyMessage?: string;
};
