"use client";

import Alert from "@mui/material/Alert";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";
import { useState } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { PrimaryButton, TextInput } from "@/components/ui";
import { ROUTES } from "@/utils/routing";
import { isValidEmail } from "@/utils/validation";

/** Placeholder reset flow: validates input and reports prototype status. */
export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const error = touched
    ? !email.trim()
      ? "Email address is required."
      : !isValidEmail(email)
        ? "Enter a valid email address."
        : ""
    : "";

  function handleSubmit() {
    setTouched(true);
    if (!isValidEmail(email)) return;
    setSubmitted(true);
  }

  return (
    <AuthLayout brand={{ variant: "welcome" }}>
      <AuthCard
        heading="Forgot your password?"
        description="Enter the email associated with your account and we'll help you regain access."
        footer={
          <Divider flexItem>
            <Link component={NextLink} href={ROUTES.signIn} underline="hover" variant="body2">
              Back to Sign In
            </Link>
          </Divider>
        }
      >
        <Stack spacing={2.5}>
          <TextInput
            label="Email Address"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            onBlur={() => setTouched(true)}
            error={Boolean(error)}
            helperText={error}
          />

          {submitted ? (
            <Alert severity="success">
              If an account exists for <strong>{email}</strong>, password reset
              instructions would be sent. Email delivery is not configured in
              this prototype.
            </Alert>
          ) : null}

          <Typography variant="caption" color="text.secondary">
            This phase validates the flow only; no password is reset.
          </Typography>

          <PrimaryButton fullWidth onClick={handleSubmit} sx={{ minHeight: 46 }}>
            Send Reset Instructions
          </PrimaryButton>
        </Stack>
      </AuthCard>
    </AuthLayout>
  );
}
