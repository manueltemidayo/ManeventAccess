"use client";

import { forwardRef } from "react";
import MenuItem from "@mui/material/MenuItem";
import TextField, { type TextFieldProps } from "@mui/material/TextField";
import type { SelectOption } from "@/types/ui";

export type SelectInputProps = Omit<
  TextFieldProps,
  "select" | "value" | "onChange" | "children"
> & {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
};

/** Dropdown built from a simple option array. */
export const SelectInput = forwardRef<HTMLInputElement, SelectInputProps>(
  function SelectInput(
    {
      label,
      options,
      value,
      onChange,
      fullWidth = true,
      size = "small",
      ...props
    },
    ref,
  ) {
    return (
      <TextField
        ref={ref}
        select
        label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        fullWidth={fullWidth}
        size={size}
        {...props}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
    );
  },
);
