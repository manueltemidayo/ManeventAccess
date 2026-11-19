"use client";

import { forwardRef } from "react";
import TextField, { type TextFieldProps } from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import { Search, X } from "lucide-react";
import { AppIconButton } from "./IconButton";

export type SearchInputProps = Omit<TextFieldProps, "type" | "value"> & {
  value?: string;
  onClear?: () => void;
};

/** Search field with a search icon and optional clear action. */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput(
    {
      label = "Search",
      placeholder = "Search…",
      fullWidth = true,
      size = "small",
      value,
      onClear,
      ...props
    },
    ref,
  ) {
    const canClear = Boolean(value) && Boolean(onClear);

    return (
      <TextField
        ref={ref}
        label={label}
        placeholder={placeholder}
        type="search"
        fullWidth={fullWidth}
        size={size}
        value={value}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search size={18} aria-hidden />
              </InputAdornment>
            ),
            endAdornment: canClear ? (
              <InputAdornment position="end">
                <AppIconButton
                  label="Clear search"
                  size="small"
                  edge="end"
                  onClick={onClear}
                >
                  <X size={16} />
                </AppIconButton>
              </InputAdornment>
            ) : undefined,
          },
        }}
        {...props}
      />
    );
  },
);
