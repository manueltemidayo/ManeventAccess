"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/navigation";

export type SummaryRow = {
  label: string;
  value: string;
};

export type WorkspaceSummaryCardProps = {
  title: string;
  rows: SummaryRow[];
  editHref: string;
};

/** Read-only review section with an edit action that returns to its form. */
export function WorkspaceSummaryCard({
  title,
  rows,
  editHref,
}: WorkspaceSummaryCardProps) {
  const router = useRouter();
  const visibleRows = rows.filter((row) => row.value.trim().length > 0);

  return (
    <Paper
      variant="outlined"
      sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 3, borderColor: "divider" }}
    >
      <Stack
        direction="row"
        spacing={2}
        sx={{ mb: 1.5, alignItems: "center", justifyContent: "space-between" }}
      >
        <Typography sx={{ fontWeight: 700 }}>{title}</Typography>
        <Button size="small" onClick={() => router.push(editHref)}>
          Edit
        </Button>
      </Stack>

      {visibleRows.length ? (
        <Stack spacing={1}>
          {visibleRows.map((row) => (
            <Stack
              key={row.label}
              direction={{ xs: "column", sm: "row" }}
              spacing={{ xs: 0.25, sm: 2 }}
              sx={{ alignItems: { xs: "flex-start", sm: "baseline" } }}
            >
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ minWidth: 150, fontSize: "0.82rem" }}
              >
                {row.label}
              </Typography>
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, wordBreak: "break-word" }}>
                  {row.value}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Stack>
      ) : (
        <Typography variant="body2" color="text.secondary">
          No details provided yet.
        </Typography>
      )}
    </Paper>
  );
}
