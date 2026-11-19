"use client";

import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";

export type ErrorStateProps = {
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
};

/** Inline error message with an optional retry action. */
export function ErrorState({
  title = "Something went wrong",
  description,
  onRetry,
  retryLabel = "Try again",
}: ErrorStateProps) {
  return (
    <Alert
      severity="error"
      action={
        onRetry ? (
          <Button color="inherit" size="small" onClick={onRetry}>
            {retryLabel}
          </Button>
        ) : undefined
      }
    >
      {title}
      {description ? (
        <div style={{ marginTop: 4, fontSize: "0.875rem" }}>{description}</div>
      ) : null}
    </Alert>
  );
}
