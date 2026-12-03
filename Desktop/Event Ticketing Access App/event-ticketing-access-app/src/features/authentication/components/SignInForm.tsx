"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { GoogleOption } from "@/components/auth/GoogleOption";
import { PasswordField } from "@/components/auth/PasswordField";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { PrimaryButton, TextInput } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { dashboardRouteForIndustry, ROUTES } from "@/utils/routing";
import { hasErrors, validateSignIn } from "@/utils/validation";

const DEMO_PASSWORD = "Demo1234!";
const demoAccounts = [
  { email: "demo-multi@gateway.test", label: "Multi-workspace user" },
  { email: "demo-single@gateway.test", label: "Single-workspace user" },
  { email: "demo-none@gateway.test", label: "No-workspace user" },
];

export type SignInFormProps = {
  initialEmail?: string;
};

/** Sign-in form with prototype-only credential checks and workspace routing. */
export function SignInForm({ initialEmail = "" }: SignInFormProps) {
  const router = useRouter();
  const { signIn, selectWorkspace } = useAuth();

  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const errors = validateSignIn({ email, password });
  const fieldError = (field: string) => (touched[field] ? errors[field] : undefined);
  const markTouched = (field: string) =>
    setTouched((current) => ({ ...current, [field]: true }));

  async function handleSubmit() {
    setTouched({ email: true, password: true });
    if (hasErrors(errors)) return;

    setLoading(true);
    setSubmitError(null);
    try {
      const result = await signIn({ email, password });

      if (result.memberships.length === 0) {
        router.push(ROUTES.workspaces);
        return;
      }

      if (result.memberships.length === 1 && result.workspaces.length === 1) {
        const workspace = result.workspaces[0];
        await selectWorkspace(workspace.id);
        router.push(dashboardRouteForIndustry(workspace.industry));
        return;
      }

      router.push(ROUTES.workspaces);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "We couldn't sign you in.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout brand={{ variant: "welcome" }} maxWidth={500}>
      <AuthCard
        heading="Welcome back"
        description="Sign in to continue to your Gateway workspaces."
        footer={
          <Stack spacing={1}>
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
              Don&apos;t have an account?{" "}
              <Link component={NextLink} href={ROUTES.signUp} underline="hover">
                Create Account
              </Link>
            </Typography>
            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                backgroundColor: "background.default",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mb: 1, fontWeight: 600 }}
              >
                Prototype demo accounts — password: {DEMO_PASSWORD}
              </Typography>
              <Stack direction="row" sx={{ flexWrap: "wrap", gap: 0.75 }}>
                {demoAccounts.map((account) => (
                  <Box
                    key={account.email}
                    component="button"
                    type="button"
                    onClick={() => {
                      setEmail(account.email);
                      setPassword(DEMO_PASSWORD);
                      setSubmitError(null);
                    }}
                    sx={{
                      border: "1px solid",
                      borderColor: "divider",
                      borderRadius: 2,
                      backgroundColor: "#FFFFFF",
                      px: 1,
                      py: 0.5,
                      cursor: "pointer",
                      color: "text.secondary",
                      fontSize: "0.7rem",
                      "&:hover": { borderColor: "primary.main", color: "primary.main" },
                    }}
                  >
                    {account.label}
                  </Box>
                ))}
              </Stack>
            </Box>
          </Stack>
        }
      >
        <Stack spacing={2.5}>
          <GoogleOption />

          <Divider flexItem>
            <Typography variant="caption" color="text.secondary">
              Or continue with email
            </Typography>
          </Divider>

          <TextInput
            label="Email Address"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            onBlur={() => markTouched("email")}
            error={Boolean(fieldError("email"))}
            helperText={fieldError("email")}
          />

          <Box>
            <PasswordField
              label="Password"
              value={password}
              onChange={(value) => setPassword(value)}
              onBlur={() => markTouched("password")}
              error={fieldError("password")}
            />
            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 0.75 }}>
              <Link
                component={NextLink}
                href={ROUTES.forgotPassword}
                variant="body2"
                underline="hover"
                sx={{ fontSize: "0.82rem" }}
              >
                Forgot Password?
              </Link>
            </Box>
          </Box>

          {submitError ? <Alert severity="error">{submitError}</Alert> : null}

          <PrimaryButton
            fullWidth
            onClick={handleSubmit}
            disabled={loading}
            startIcon={
              loading ? <CircularProgress size={16} color="inherit" /> : null
            }
            sx={{ minHeight: 46 }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </PrimaryButton>
        </Stack>
      </AuthCard>
    </AuthLayout>
  );
}
