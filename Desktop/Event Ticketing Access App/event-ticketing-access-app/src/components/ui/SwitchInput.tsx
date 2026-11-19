"use client";

import { forwardRef } from "react";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import Switch, { type SwitchProps } from "@mui/material/Switch";

export type SwitchInputProps = Omit<
  SwitchProps,
  "checked" | "onChange" | "slotProps"
> & {
  label: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  helperText?: string;
  error?: boolean;
};

/** On/off control with a visible label and optional helper message. */
export const SwitchInput = forwardRef<HTMLInputElement, SwitchInputProps>(
  function SwitchInput(
    { label, checked = false, onChange, helperText, error = false, ...props },
    ref,
  ) {
    return (
      <FormControl component="fieldset" error={error}>
        <FormControlLabel
          control={
            <Switch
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
