"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import type { TextFieldProps } from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Check, Minus } from "lucide-react";
import { PasswordInput } from "@/components/ui";
import { getPasswordRules } from "@/utils/validation";

export type PasswordFieldProps = {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
  showRequirements?: boolean;
  sx?: TextFieldProps["sx"];
};

/** Password input with visible complexity indicators. */
export function PasswordField({
  label = "Password",
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  autoComplete = "current-password",
  showRequirements = false,
  sx,
}: PasswordFieldProps) {
  const rules = getPasswordRules(value);
  const compactRules = [
    { id: "length", label: "8+ chars", valid: rules[0].valid },
    { id: "upper", label: "1 uppercase", valid: rules[1].valid },
    { id: "number", label: "1 number", valid: rules[3].valid },
  ];

  return (
    <Box>
      <PasswordInput
        label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        error={Boolean(error)}
        helperText={showRequirements ? undefined : error}
        placeholder={placeholder}
        autoComplete={autoComplete}
        sx={sx}
      />

      {showRequirements ? (
        <Box
          sx={{
            mt: 1.25,
            px: 2,
            py: 1.25,
            borderRadius: "10px",
            backgroundColor: "#F1F5F9",
            display: "flex",
            flexWrap: "wrap",
            columnGap: 2,
            rowGap: 0.75,
          }}
        >
          {compactRules.map((rule) => (
            <Stack
              key={rule.id}
              direction="row"
              spacing={0.5}
              sx={{ alignItems: "center" }}
            >
              <Box sx={{ color: rule.valid ? "#15966A" : "text.disabled" }}>
                {rule.valid ? <Check size={13} strokeWidth={3} /> : <Minus size={13} />}
              </Box>
              <Typography
                variant="caption"
                sx={{
                  color: rule.valid ? "#15966A" : "text.secondary",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                }}
              >
                {rule.label}
              </Typography>
            </Stack>
          ))}
        </Box>
      ) : null}

      {showRequirements && error ? (
        <Typography variant="caption" sx={{ color: "error.main", mt: 0.75, display: "block" }}>
          {error}
        </Typography>
      ) : null}
    </Box>
  );
}
