"use client";

import { forwardRef } from "react";
import TextField, { type TextFieldProps } from "@mui/material/TextField";

export type TextInputProps = Omit<TextFieldProps, "variant"> & {
  variant?: "outlined" | "filled" | "standard";
};

/** Standard labelled text field used across forms. */
export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  function TextInput(
    { label, fullWidth = true, size = "small", variant = "outlined", ...props },
    ref,
  ) {
    return (
      <TextField
        ref={ref}
        label={label}
        fullWidth={fullWidth}
        size={size}
        variant={variant}
        {...props}
      />
    );
  },
);
