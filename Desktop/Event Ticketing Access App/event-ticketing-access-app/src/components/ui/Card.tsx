import MuiCard from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import type { ReactNode } from "react";

export type AppCardProps = {
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  padded?: boolean;
  elevation?: number;
};

/** General-purpose surface for grouping related content. */
export function AppCard({
  title,
  subtitle,
  actions,
  children,
  padded = true,
  elevation = 1,
}: AppCardProps) {
  const hasHeader = Boolean(title || subtitle || actions);

  return (
    <MuiCard elevation={elevation} sx={{ height: "100%" }}>
      {hasHeader ? (
        <CardHeader title={title} subheader={subtitle} action={actions} />
      ) : null}
      <CardContent
        sx={
          padded
            ? undefined
            : { p: 0, "&:last-child": { paddingBottom: 0 } }
        }
      >
        {children}
      </CardContent>
    </MuiCard>
  );
}
