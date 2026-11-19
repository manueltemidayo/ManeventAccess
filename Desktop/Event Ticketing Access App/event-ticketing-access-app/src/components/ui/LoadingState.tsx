import CircularProgress from "@mui/material/CircularProgress";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export type LoadingStateProps = {
  message?: string;
  variant?: "spinner" | "skeleton";
  skeletonRows?: number;
};

/** Loading indicator with a spinner or lightweight skeleton rows. */
export function LoadingState({
  message = "Loading…",
  variant = "spinner",
  skeletonRows = 3,
}: LoadingStateProps) {
  if (variant === "skeleton") {
    return (
      <Stack spacing={1.5} aria-label={message} role="status">
        {Array.from({ length: skeletonRows }, (_, index) => (
          <Skeleton key={index} variant="rounded" height={48} />
        ))}
      </Stack>
    );
  }

  return (
    <Stack sx={{ alignItems: "center", gap: 2, py: 5 }} role="status">
      <CircularProgress size={32} />
      <Typography variant="body2" color="text.secondary">
        {message}
      </Typography>
    </Stack>
  );
}
