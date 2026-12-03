import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
  ArrowRight,
  CheckCircle2,
  ScanLine,
  Ticket,
  UsersRound,
} from "lucide-react";
import type { ReactNode } from "react";
import { appConfig } from "@/config/app-config";
import { OnboardingStepper } from "@/components/onboarding/OnboardingStepper";
import { GatewayLogo } from "./GatewayLogo";

export type BrandPanelVariant = "welcome" | "signup" | "onboarding";

export type BrandPanelProps = {
  variant?: BrandPanelVariant;
  headline?: string;
  description?: string;
  descriptor?: string;
  activeStep?: number;
};

const signupSteps = [
  {
    title: "Create your account",
    description: "Set up your admin credentials",
  },
  {
    title: "Configure organization",
    description: "Select industry & venue rules",
  },
  {
    title: "Invite operations team",
    description: "Assign role-based access",
  },
];

const previewCards: Array<{
  icon: ReactNode;
  title: string;
  subtitle: string;
  accent: string;
}> = [
  {
    icon: <Ticket size={18} />,
    title: "Staff Access Pass",
    subtitle: "Zone A • Gate 04",
    accent: "#4F46E5",
  },
];

/** Left navy panel shared by authentication and onboarding screens. */
export function BrandPanel({
  variant = "welcome",
  headline,
  description,
  descriptor,
  activeStep = 0,
}: BrandPanelProps) {
  const isWelcome = variant === "welcome";
  const resolvedDescriptor =
    descriptor ??
    (isWelcome ? "ENTERPRISE ACCESS PLATFORM" : appConfig.descriptor);
  const resolvedHeadline =
    headline ??
    (isWelcome
      ? "Unified access & registration for every organization"
      : "Unified control for every venue, event, and guest.");
  const resolvedDescription =
    description ??
    (isWelcome
      ? "Streamline event ticketing, campus check-ins, and multi-venue access passes from one calm, reliable command center."
      : "Launch multi-industry registration, real-time access matrices, and automated credentialing from a single calm workspace.");

  return (
    <Stack
      sx={{
        height: "100%",
        minHeight: { md: "100vh" },
        px: { xs: 3, md: 5, lg: 7 },
        py: { xs: 3, md: 6 },
        color: "#FFFFFF",
        backgroundColor: "#0B2239",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          width: 420,
          height: 420,
          borderRadius: "50%",
          border: "1px solid rgba(45,212,191,0.10)",
          top: -230,
          right: -180,
          pointerEvents: "none",
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          border: "1px solid rgba(45,212,191,0.07)",
          bottom: -190,
          left: -140,
          pointerEvents: "none",
        }}
      />

      <Box sx={{ position: "relative", zIndex: 1 }}>
        <GatewayLogo
          onDark
          mark={variant === "signup" ? "letter" : "ticket"}
        />

        <Typography
          component="p"
          sx={{
            mt: { xs: 3, md: 7 },
            mb: 1.5,
            color: "#2DD4BF",
            fontWeight: 700,
            letterSpacing: "0.16em",
            fontSize: "0.7rem",
          }}
        >
          {resolvedDescriptor}
        </Typography>

        <Typography
          component="h2"
          sx={{
            fontWeight: 800,
            fontSize: { xs: "1.6rem", md: "2.15rem", lg: "2.5rem" },
            lineHeight: 1.18,
            letterSpacing: "-0.03em",
            maxWidth: 520,
            color: "#FFFFFF",
          }}
        >
          {resolvedHeadline}
        </Typography>

        <Typography
          sx={{
            mt: 2,
            maxWidth: 500,
            color: "#CBD5E1",
            lineHeight: 1.7,
            fontSize: "0.95rem",
          }}
        >
          {resolvedDescription}
        </Typography>

        {variant === "welcome" ? (
          <Stack
            sx={{
              mt: 5,
              gap: 1.5,
              display: { xs: "none", md: "flex" },
              maxWidth: 460,
            }}
          >
            <Box
              sx={{
                overflow: "hidden",
                borderRadius: 3,
                backgroundColor: "#FFFFFF",
                color: "#0B2239",
                transform: "rotate(-2deg)",
                boxShadow: "0 16px 34px rgba(0,0,0,0.28)",
              }}
            >
              <Box
                sx={{
                  height: 92,
                  position: "relative",
                  display: "grid",
                  placeItems: "center",
                  backgroundImage:
                    "linear-gradient(135deg, #1E3A5F 0%, #0B2239 100%)",
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    px: 1.25,
                    py: 0.35,
                    borderRadius: "999px",
                    backgroundColor: "#2DD4BF",
                    color: "#0B2239",
                    fontWeight: 800,
                    fontSize: "0.6rem",
                  }}
                >
                  LIVE EVENT
                </Box>
                <UsersRound size={30} color="#94A3B8" />
              </Box>
              <Box sx={{ p: 1.75 }}>
                <Typography sx={{ fontWeight: 700, fontSize: "0.95rem" }}>
                  Global Summit 2026
                </Typography>
                <Stack
                  direction="row"
                  sx={{ mt: 0.5, alignItems: "center", justifyContent: "space-between" }}
                >
                  <Typography variant="caption" sx={{ color: "#64748B" }}>
                    VIP All-Access
                  </Typography>
                  <Stack direction="row" spacing={0.4} sx={{ alignItems: "center" }}>
                    <CheckCircle2 size={13} color="#15966A" />
                    <Typography
                      variant="caption"
                      sx={{ color: "#15966A", fontWeight: 700 }}
                    >
                      Verified
                    </Typography>
                  </Stack>
                </Stack>
              </Box>
            </Box>

            <Box
              sx={{
                ml: 2,
                p: 1.75,
                borderRadius: 3,
                backgroundColor: "#122E48",
                border: "1px solid rgba(148,163,184,0.25)",
                boxShadow: "0 16px 34px rgba(0,0,0,0.22)",
              }}
            >
              <Stack direction="row" sx={{ alignItems: "center", gap: 1.25 }}>
                <Box
                  aria-hidden
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: 2,
                    display: "grid",
                    placeItems: "center",
                    backgroundColor: "rgba(45,212,191,0.15)",
                    color: "#2DD4BF",
                    flexShrink: 0,
                  }}
                >
                  <ScanLine size={18} />
                </Box>
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.9rem" }}>
                    Student Check-In
                  </Typography>
                  <Typography variant="caption" sx={{ color: "#94A3B8" }}>
                    North Campus Hall
                  </Typography>
                </Box>
                <Box
                  sx={{
                    px: 1,
                    py: 0.35,
                    borderRadius: "999px",
                    backgroundColor: "#2DD4BF",
                    color: "#0B2239",
                    fontWeight: 800,
                    fontSize: "0.7rem",
                  }}
                >
                  98.4%
                </Box>
              </Stack>
              <Box
                sx={{
                  mt: 1.5,
                  height: 6,
                  borderRadius: "999px",
                  backgroundColor: "rgba(255,255,255,0.12)",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    width: "90%",
                    height: "100%",
                    backgroundColor: "#2DD4BF",
                  }}
                />
              </Box>
            </Box>

            <Stack
              direction="row"
              sx={{
                ml: 4,
                p: 1.5,
                gap: 1.25,
                alignItems: "center",
                borderRadius: 3,
                backgroundColor: "#FFFFFF",
                color: "#0B2239",
                boxShadow: "0 16px 34px rgba(0,0,0,0.20)",
              }}
            >
              <Box
                aria-hidden
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: 2,
                  display: "grid",
                  placeItems: "center",
                  backgroundColor: "#E0E7FF",
                  color: "#4F46E5",
                  flexShrink: 0,
                }}
              >
                {previewCards[0].icon}
              </Box>
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography sx={{ fontWeight: 700, fontSize: "0.9rem" }}>
                  {previewCards[0].title}
                </Typography>
                <Typography variant="caption" sx={{ color: "#64748B" }}>
                  {previewCards[0].subtitle}
                </Typography>
              </Box>
              <Box
                aria-hidden
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  backgroundColor: "#15966A",
                  color: "#FFFFFF",
                  flexShrink: 0,
                }}
              >
                <CheckCircle2 size={18} />
              </Box>
            </Stack>
          </Stack>
        ) : null}

        {variant === "signup" ? (
          <Stack sx={{ mt: 5, display: { xs: "none", md: "flex" } }}>
            <Typography
              sx={{
                mb: 2,
                color: "#94A3B8",
                fontWeight: 700,
                letterSpacing: "0.16em",
                fontSize: "0.68rem",
              }}
            >
              3-STEP WORKSPACE SETUP
            </Typography>
            <Stack sx={{ gap: 1.25, maxWidth: 440 }}>
              {signupSteps.map((step, index) => {
                const isActive = index === 0;
                return (
                  <Stack
                    key={step.title}
                    direction="row"
                    spacing={1.5}
                    sx={{
                      p: 1.75,
                      borderRadius: 3,
                      alignItems: "center",
                      backgroundColor: isActive
                        ? "rgba(148,163,184,0.14)"
                        : "rgba(148,163,184,0.05)",
                      border: isActive
                        ? "1px solid rgba(148,163,184,0.22)"
                        : "1px solid transparent",
                    }}
                  >
                    <Box
                      aria-hidden
                      sx={{
                        width: 30,
                        height: 30,
                        borderRadius: "50%",
                        display: "grid",
                        placeItems: "center",
                        backgroundColor: isActive ? "#0F6E5C" : "#1E3A5F",
                        color: isActive ? "#FFFFFF" : "#94A3B8",
                        fontWeight: 800,
                        fontSize: "0.8rem",
                        flexShrink: 0,
                      }}
                    >
                      {index + 1}
                    </Box>
                    <Box sx={{ minWidth: 0, flex: 1 }}>
                      <Typography
                        sx={{
                          color: isActive ? "#FFFFFF" : "#CBD5E1",
                          fontWeight: isActive ? 700 : 600,
                          fontSize: "0.9rem",
                        }}
                      >
                        {step.title}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: isActive ? "#CBD5E1" : "#64748B" }}
                      >
                        {step.description}
                      </Typography>
                    </Box>
                    {isActive ? (
                      <ArrowRight size={17} color="#2DD4BF" />
                    ) : null}
                  </Stack>
                );
              })}
            </Stack>
          </Stack>
        ) : null}

        {variant === "onboarding" ? (
          <Box sx={{ mt: 5, display: { xs: "none", md: "block" } }}>
            <OnboardingStepper activeStep={activeStep} />
          </Box>
        ) : null}
      </Box>
    </Stack>
  );
}
