import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
  Layers,
  QrCode,
  ShieldCheck,
  Ticket,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

type FoundationItem = {
  Icon: LucideIcon;
  title: string;
  description: string;
};

const foundationItems: FoundationItem[] = [
  {
    Icon: Layers,
    title: "App Router structure",
    description: "Routes live under src/app and stay separate from shared code.",
  },
  {
    Icon: ShieldCheck,
    title: "MUI theme and Emotion cache",
    description: "Styles are collected correctly during server rendering.",
  },
  {
    Icon: UsersRound,
    title: "TypeScript and aliases",
    description: "Strict checks and the @/ alias are configured for future modules.",
  },
  {
    Icon: QrCode,
    title: "Feature-ready folders",
    description: "Empty folders are reserved; no future feature is implemented yet.",
  },
];

/**
 * Temporary home page (Server Component).
 *
 * It contains no state, event handlers, or browser APIs. Its only purpose is to
 * prove that MUI, Emotion, the theme, and Lucide icons render successfully.
 */
export default function Home() {
  return (
    <Box component="main" sx={{ flex: 1, py: { xs: 6, md: 10 } }}>
      <Container maxWidth="md">
        <Stack spacing={4}>
          <Chip
            icon={<Ticket size={16} aria-hidden />}
            label="Phase 1 foundation"
            color="primary"
            variant="outlined"
            sx={{ alignSelf: "flex-start" }}
          />

          <Stack spacing={2}>
            <Typography
              variant="h1"
              component="h1"
              sx={{ fontSize: { xs: "2.25rem", md: "3.25rem" } }}
            >
              Access &amp; Attendance Platform
            </Typography>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontSize: { xs: "1.125rem", md: "1.375rem" },
                fontWeight: 500,
                color: "text.secondary",
              }}
            >
              Foundation is ready.
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 680 }}>
              This temporary page confirms that Next.js App Router, TypeScript,
              MUI, Emotion, the shared theme, and Lucide icons all work together.
              No dashboards, authentication, or backend features are included in
              this phase.
            </Typography>
          </Stack>

          <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 4 }, borderRadius: 3 }}>
            <Stack spacing={3}>
              {foundationItems.map(({ Icon, title, description }) => (
                <Stack
                  key={title}
                  sx={{ flexDirection: "row", alignItems: "flex-start", gap: 2 }}
                >
                  <Box
                    aria-hidden
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      color: "primary.main",
                      backgroundColor: "action.hover",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} />
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      {title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {description}
                    </Typography>
                  </Box>
                </Stack>
              ))}

              <Box>
                <Button
                  variant="contained"
                  size="large"
                  href="https://mui.com/material-ui/"
                  target="_blank"
                  rel="noopener noreferrer"
                  endIcon={<ShieldCheck size={18} aria-hidden />}
                >
                  Material UI documentation
                </Button>
              </Box>
            </Stack>
          </Paper>

          <Typography variant="caption" color="text.secondary">
            Mock content: this page is a rendering check only. No application data
            is loaded and no backend service is connected.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
