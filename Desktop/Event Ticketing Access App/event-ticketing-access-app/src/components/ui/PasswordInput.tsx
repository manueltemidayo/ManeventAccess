"use client";

import { forwardRef, useState } from "react";
import TextField, { type TextFieldProps } from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import { Eye, EyeOff } from "lucide-react";
import { AppIconButton } from "./IconButton";

export type PasswordInputProps = Omit<TextFieldProps, "type">;

/** Password field with an accessible show/hide toggle. */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(
    { label = "Password", fullWidth = true, size = "small", ...props },
    ref,
  ) {
    const [visible, setVisible] = useState(false);

    return (
      <TextField
        ref={ref}
        label={label}
        type={visible ? "text" : "password"}
        fullWidth={fullWidth}
        size={size}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <AppIconButton
                  label={visible ? "Hide password" : "Show password"}
                  size="small"
                  edge="end"
                  onClick={() => setVisible((current) => !current)}
                >
                  {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                </AppIconButton>
              </InputAdornment>
            ),
          },
        }}
        {...props}
      />
    );
  },
);
