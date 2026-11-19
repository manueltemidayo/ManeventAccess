"use client";

import Button, { type ButtonProps } from "@mui/material/Button";
import type { UiSize } from "@/types/ui";

export type SecondaryButtonProps = Omit<ButtonProps, "variant" | "color"> & {
  size?: UiSize;
};

/** Lower-emphasis action button used beside a PrimaryButton. */
export function SecondaryButton({
  size = "medium",
  ...props
}: SecondaryButtonProps) {
  return (
    <Button
      variant="outlined"
      color="primary"
      size={size}
      disableElevation
      {...props}
    />
  );
}
