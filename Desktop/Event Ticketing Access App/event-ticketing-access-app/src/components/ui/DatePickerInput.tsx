"use client";

import type { Dayjs } from "dayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

export type DatePickerInputProps = {
  label: string;
  value: Dayjs | null;
  onChange: (value: Dayjs | null) => void;
  minDate?: Dayjs;
  maxDate?: Dayjs;
  format?: string;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
};

/**
 * Date field wrapper.
 *
 * The app-level AppDateProvider supplies the Day.js adapter, so this component
 * only needs to describe the value and its presentation.
 */
export function DatePickerInput({
  label,
  value,
  onChange,
  minDate,
  maxDate,
  format = "MM/DD/YYYY",
  disabled = false,
  error = false,
  helperText,
  fullWidth = true,
}: DatePickerInputProps) {
  return (
    <DatePicker
      label={label}
      value={value}
      onChange={onChange}
      minDate={minDate}
      maxDate={maxDate}
      format={format}
      disabled={disabled}
      slotProps={{
        textField: {
          fullWidth,
          size: "small",
          error,
          helperText,
        },
      }}
    />
  );
}
