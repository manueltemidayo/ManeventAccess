"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import InputAdornment from "@mui/material/InputAdornment";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import {
  authColors,
  authInputSx,
  authPrimaryButtonSx,
} from "@/components/auth/authStyles";
import { PasswordField } from "@/components/auth/PasswordField";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { CheckboxInput, PrimaryButton, TextInput } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { useOnboarding } from "@/context/OnboardingContext";
import { ROUTES } from "@/utils/routing";
import { hasErrors, isValidEmail, validateSignUp } from "@/utils/validation";

export type SignUpFormProps = {
  initialEmail?: string;
};

/** Create-account form. Password values are never persisted in browser state. */
export function SignUpForm({ initialEmail = "" }: SignUpFormProps) {
  const router = useRouter();
  const { signUp } = useAuth();
  const { state, setSignUpDraft } = useOnboarding();

  const [firstName, setFirstName] = useState(
    state.signUpDraft.firstName || "",
  );
  const [lastName, setLastName] = useState(state.signUpDraft.lastName || "");
  const [email, setEmail] = useState(initialEmail || state.signUpDraft.email || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(
    state.signUpDraft.email ? state.signUpDraft.termsAccepted : true,
  );
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const errors = validateSignUp({
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
    termsAccepted,
  });
  const fieldError = (field: string) => (touched[field] ? errors[field] : undefined);
  const markTouched = (field: string) =>
    setTouched((current) => ({ ...current, [field]: true }));

  async function handleSubmit() {
    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      password: true,
      confirmPassword: true,
      termsAccepted: true,
    });

    if (hasErrors(errors)) return;

    setLoading(true);
    setSubmitError(null);
    try {
      await signUp({ firstName, lastName, email, password });
      setSignUpDraft({ firstName, lastName, email, termsAccepted });
      router.push(ROUTES.accountType);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "We couldn't create your account.",
      );
    } finally {
      setLoading(false);
    }
  }

  const emailVerified = isValidEmail(email);

  return (
    <AuthLayout brand={{ variant: "signup" }} maxWidth={540}>
      <AuthCard
        heading="Create your account"
        description="Get started with your unified organization workspace."
        footer={
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ textAlign: "center", fontSize: "0.82rem" }}
          >
            Already have an account?{" "}
            <Link
              href={ROUTES.signIn}
              underline="hover"
              sx={{ color: authColors.teal, fontWeight: 700 }}
            >
              Sign In
            </Link>
          </Typography>
        }
      >
        <Stack spacing={2.25}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextInput
              label="First Name"
              autoComplete="given-name"
              placeholder="Alex"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              onBlur={() => markTouched("firstName")}
              error={Boolean(fieldError("firstName"))}
              helperText={fieldError("firstName")}
              sx={authInputSx}
            />
            <TextInput
              label="Last Name"
              autoComplete="family-name"
              placeholder="Morgan"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              onBlur={() => markTouched("lastName")}
              error={Boolean(fieldError("lastName"))}
              helperText={fieldError("lastName")}
              sx={authInputSx}
            />
          </Stack>

          <Box>
            <TextInput
              label="Email Address"
              type="email"
              autoComplete="email"
              placeholder="alex.morgan@acme.io"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              onBlur={() => markTouched("email")}
              error={Boolean(fieldError("email"))}
              helperText={fieldError("email")}
              slotProps={{
                input: emailVerified
                  ? {
                      endAdornment: (
                        <InputAdornment position="end">
                          <CheckCircle2 size={18} color="#15966A" />
                        </InputAdornment>
                      ),
                    }
                  : undefined,
              }}
              sx={authInputSx}
            />
            {emailVerified ? (
              <Stack direction="row" spacing={0.5} sx={{ mt: 0.75, alignItems: "center" }}>
                <CheckCircle2 size={13} color="#15966A" />
                <Typography variant="caption" sx={{ color: "#15966A" }}>
                  Work email verified
                </Typography>
              </Stack>
            ) : null}
          </Box>

          <PasswordField
            label="Password"
            autoComplete="new-password"
            value={password}
            onChange={(value) => setPassword(value)}
            onBlur={() => markTouched("password")}
            error={fieldError("password")}
            showRequirements
            sx={authInputSx}
          />

          <PasswordField
            label="Confirm Password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(value) => setConfirmPassword(value)}
            onBlur={() => markTouched("confirmPassword")}
            error={fieldError("confirmPassword")}
            sx={authInputSx}
          />

          <CheckboxInput
            label={
              <Typography variant="body2" sx={{ fontSize: "0.82rem" }}>
                I agree to the{" "}
                <Link
                  href="#"
                  underline="always"
                  onClick={(event) => event.preventDefault()}
                  sx={{ color: authColors.teal, fontWeight: 700 }}
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="#"
                  underline="always"
                  onClick={(event) => event.preventDefault()}
                  sx={{ color: authColors.teal, fontWeight: 700 }}
                >
                  Privacy Policy
                </Link>
                .
              </Typography>
            }
            checked={termsAccepted}
            onChange={(checked) => {
              setTermsAccepted(checked);
              markTouched("termsAccepted");
            }}
            error={Boolean(fieldError("termsAccepted"))}
            helperText={fieldError("termsAccepted")}
            sx={{ color: authColors.teal }}
          />

          {submitError ? <Alert severity="error">{submitError}</Alert> : null}

          <PrimaryButton
            fullWidth
            onClick={handleSubmit}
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
            {loading ? "Creating account..." : "Create Account"}
          </PrimaryButton>
        </Stack>
      </AuthCard>
    </AuthLayout>
  );
}
