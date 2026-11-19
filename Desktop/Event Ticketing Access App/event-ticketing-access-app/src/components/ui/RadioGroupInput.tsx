"use client";

import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import type { SelectOption } from "@/types/ui";

export type RadioGroupInputProps = {
  name: string;
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  row?: boolean;
  error?: boolean;
  helperText?: string;
};

/** Accessible group of mutually exclusive options. */
export function RadioGroupInput({
  name,
  label,
  options,
  value,
  onChange,
  row = false,
  error = false,
  helperText,
}: RadioGroupInputProps) {
  return (
    <FormControl component="fieldset" error={error} fullWidth>
      <FormLabel component="legend">{label}</FormLabel>
      <RadioGroup
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        row={row}
      >
        {options.map((option) => (
          <FormControlLabel
            key={option.value}
            value={option.value}
            control={<Radio />}
            label={option.label}
            disabled={option.disabled}
          />
        ))}
      </RadioGroup>
      {helperText ? <FormHelperText>{helperText}</FormHelperText> : null}
    </FormControl>
  );
}
