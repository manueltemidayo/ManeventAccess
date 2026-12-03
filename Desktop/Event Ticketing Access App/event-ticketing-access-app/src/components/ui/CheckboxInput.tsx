"use client";

import { forwardRef } from "react";
import Checkbox, { type CheckboxProps } from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import type { ReactNode } from "react";

export type CheckboxInputProps = Omit<
  CheckboxProps,
  "checked" | "onChange" | "slotProps"
> & {
  label: ReactNode;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  helperText?: string;
  error?: boolean;
};

/** Single accessible checkbox with an optional helper message. */
export const CheckboxInput = forwardRef<HTMLInputElement, CheckboxInputProps>(
  function CheckboxInput(
    { label, checked = false, onChange, helperText, error = false, ...props },
    ref,
  ) {
    return (
      <FormControl component="fieldset" error={error}>
        <FormControlLabel
          control={
            <Checkbox
              slotProps={{ input: { ref } }}
              checked={checked}
              onChange={(event) => onChange?.(event.target.checked)}
              {...props}
            />
          }
          label={label}
        />
        {helperText ? <FormHelperText>{helperText}</FormHelperText> : null}
      </FormControl>
    );
  },
);
