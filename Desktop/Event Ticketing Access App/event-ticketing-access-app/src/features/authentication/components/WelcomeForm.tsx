"use client";

import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthTabs, type AuthMode } from "@/components/auth/AuthTabs";
import {
  authColors,
  authInputSx,
  authPrimaryButtonSx,
} from "@/components/auth/authStyles";
import { GoogleOption } from "@/components/auth/GoogleOption";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { PrimaryButton, TextInput } from "@/components/ui";
import { findAccountByEmail } from "@/services/auth.service";
import { ROUTES, emailQueryRoute } from "@/utils/routing";
import { isValidEmail } from "@/utils/validation";

/** Platform entry screen: validates email, then routes to the right auth step. */
export function WelcomeForm() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const error = touched
    ? !email.trim()
      ? "Email address is required."
      : !isValidEmail(email)
        ? "Enter a valid email address."
        : ""
    : "";

  function handleTabChange(nextMode: AuthMode) {
    setMode(nextMode);
    router.push(
      emailQueryRoute(
        nextMode === "sign-up" ? ROUTES.signUp : ROUTES.signIn,
        email,
      ),
    );
  }

  async function handleContinue() {
    setTouched(true);
    if (!isValidEmail(email)) return;

    setLoading(true);
    setNotice(null);
    try {
      if (mode === "sign-up") {
        router.push(emailQueryRoute(ROUTES.signUp, email));
        return;
      }

      const existingAccount = await findAccountByEmail(email);
      router.push(
        emailQueryRoute(
          existingAccount ? ROUTES.signIn : ROUTES.signUp,
          email,
        ),
      );
    } catch {
      setNotice("We couldn't check that email right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout brand={{ variant: "welcome" }}>
      <AuthCard
        heading="Welcome!"
        description="Enter your email to sign in or create a new account"
        footer={
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              display: "block",
              textAlign: "center",
              lineHeight: 1.6,
              fontSize: "0.75rem",
            }}
          >
            By clicking continue, you agree to our{" "}
            <Link
              href="#"
              underline="always"
              sx={{ color: authColors.teal }}
              onClick={(event) => event.preventDefault()}
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="#"
              underline="always"
              sx={{ color: authColors.teal }}
              onClick={(event) => event.preventDefault()}
            >
              Privacy Policy
            </Link>
            .
          </Typography>
        }
      >
        <AuthTabs active={mode} onChange={handleTabChange} />

        <Stack spacing={2.5}>
          <GoogleOption />

          <Divider flexItem>
            <Typography variant="caption" color="text.secondary">
              Or continue with email
            </Typography>
          </Divider>

          <TextInput
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="name@organization.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            onBlur={() => setTouched(true)}
            error={Boolean(error)}
            helperText={error}
            sx={authInputSx}
          />

          {notice ? <Alert severity="error">{notice}</Alert> : null}

          <PrimaryButton
            fullWidth
            onClick={handleContinue}
            disabled={loading}
            endIcon={
              loading ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <ArrowRight size={17} />
              )
            }
            sx={authPrimaryButtonSx}
          >
            {loading ? "Checking email..." : "Continue"}
          </PrimaryButton>
        </Stack>
      </AuthCard>
    </AuthLayout>
  );
}
