import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Check } from "lucide-react";

export const onboardingSteps = [
  { title: "Create your account", description: "Set up your admin credentials." },
  {
    title: "Configure your workspace",
    description: "Add your organization and workspace details.",
  },
  {
    title: "Choose your industry",
    description: "Personalize the tools for your organization.",
  },
  { title: "Complete setup", description: "Review and create your workspace." },
] as const;

export type OnboardingStepperProps = {
  /** Zero-based index of the current step. */
  activeStep: number;
};

/** Compact vertical progress list used on the left brand panel. */
export function OnboardingStepper({ activeStep }: OnboardingStepperProps) {
  return (
    <Stack component="ol" sx={{ listStyle: "none", m: 0, p: 0, gap: 2.5 }}>
      {onboardingSteps.map((step, index) => {
        const complete = index < activeStep;
        const active = index === activeStep;

        return (
          <Stack
            component="li"
            key={step.title}
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "flex-start" }}
          >
            <Box
              aria-hidden
              sx={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
                border: "1.5px solid",
                borderColor: complete
                  ? "#35D9CF"
                  : active
                    ? "#35D9CF"
                    : "rgba(255,255,255,0.28)",
                backgroundColor: complete ? "#35D9CF" : active ? "rgba(53,217,207,0.16)" : "transparent",
                color: complete ? "#142D4B" : active ? "#35D9CF" : "rgba(255,255,255,0.65)",
                fontWeight: 700,
                fontSize: "0.85rem",
              }}
            >
              {complete ? <Check size={16} strokeWidth={3} /> : index + 1}
            </Box>
            <Box sx={{ pt: 0.15 }}>
              <Typography
                sx={{
                  color: active || complete ? "#FFFFFF" : "rgba(255,255,255,0.62)",
                  fontWeight: active ? 700 : 600,
                  fontSize: "0.95rem",
                  lineHeight: 1.35,
                }}
              >
                {step.title}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  display: "block",
                  mt: 0.4,
                  color: active ? "rgba(255,255,255,0.78)" : "rgba(255,255,255,0.46)",
                  lineHeight: 1.5,
                }}
              >
                {step.description}
              </Typography>
            </Box>
          </Stack>
        );
      })}
    </Stack>
  );
}
