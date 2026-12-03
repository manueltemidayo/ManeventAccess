"use client";

import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArrowRight } from "lucide-react";
import { industryInfo } from "@/config/industries";
import type { Role, Workspace } from "@/types/workspace.types";

export type WorkspaceSelectionCardProps = {
  workspace: Workspace;
  role: Role;
  onOpen: () => void;
};

/** Returning-user workspace card with logo, industry, and role. */
export function WorkspaceSelectionCard({
  workspace,
  role,
  onOpen,
}: WorkspaceSelectionCardProps) {
  const info = industryInfo(workspace.industry);
  const initials = workspace.name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 2.5, sm: 3 },
        borderRadius: 4,
        borderColor: "divider",
        transition: "box-shadow 160ms ease, transform 160ms ease",
        "&:hover": { boxShadow: "0 10px 26px rgba(20,45,75,0.10)", transform: "translateY(-2px)" },
      }}
    >
      <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start" }}>
        <Avatar
          src={workspace.logo ?? undefined}
          alt=""
          variant="rounded"
          sx={{
            width: 52,
            height: 52,
            bgcolor: "primarySoft",
            color: "primary.main",
            fontWeight: 700,
          }}
        >
          {initials}
        </Avatar>

        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography sx={{ fontWeight: 700, fontSize: "1.05rem" }}>
            {workspace.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.4 }}>
            {workspace.organizationName}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1.5, flexWrap: "wrap" }}>
            <Chip size="small" label={info.label} sx={{ bgcolor: "primarySoft", color: "primary.dark" }} />
            <Chip size="small" variant="outlined" label={`Role: ${role}`} />
          </Stack>
        </Box>
      </Stack>

      <Box sx={{ mt: 2.5, display: "flex", justifyContent: "flex-end" }}>
        <Button variant="contained" onClick={onOpen} endIcon={<ArrowRight size={16} />}>
          Open Workspace
        </Button>
      </Box>
    </Paper>
  );
}
