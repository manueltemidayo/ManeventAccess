"use client";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Check } from "lucide-react";
import type { ReactNode } from "react";

export type IndustryCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
};

/** Responsive selectable card for the four supported industries. */
export function IndustryCard({
  icon,
  title,
  description,
  selected,
  onSelect,
}: IndustryCardProps) {
  return (
    <ButtonBase
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      sx={{
        display: "block",
        width: "100%",
        textAlign: "left",
        p: 0,
        borderRadius: 4,
        outline: selected ? "2px solid #007568" : "1px solid #E5EAF0",
        backgroundColor: selected ? "#F1FAF8" : "#F8FAFC",
        transition: "background-color 160ms ease, outline-color 160ms ease, transform 160ms ease",
        "&:hover": {
          backgroundColor: selected ? "#E9F7F4" : "#F1F5F9",
          transform: "translateY(-2px)",
        },
        "&:focus-visible": { outline: "2px solid #007568" },
      }}
    >
      <Stack spacing={2} sx={{ p: { xs: 2.5, sm: 3 }, height: "100%" }}>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "flex-start" }}
        >
          <Box
            aria-hidden
            sx={{
              width: 46,
              height: 46,
              borderRadius: 3,
              display: "grid",
              placeItems: "center",
              backgroundColor: selected ? "#007568" : "#FFFFFF",
              color: selected ? "#FFFFFF" : "#007568",
              border: selected ? "none" : "1px solid #E5EAF0",
            }}
          >
            {icon}
          </Box>
          <Box
            aria-hidden
            sx={{
              width: 22,
              height: 22,
              borderRadius: "50%",
              border: "1.5px solid",
              borderColor: selected ? "#007568" : "#CBD5E1",
              backgroundColor: selected ? "#007568" : "#FFFFFF",
              color: "#FFFFFF",
              display: "grid",
              placeItems: "center",
            }}
          >
            {selected ? <Check size={14} strokeWidth={3} /> : null}
          </Box>
        </Stack>

        <Box>
          <Typography sx={{ fontWeight: 700, fontSize: "1rem", lineHeight: 1.35 }}>
            {title}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1, lineHeight: 1.6, fontSize: "0.85rem" }}
          >
            {description}
          </Typography>
        </Box>
      </Stack>
    </ButtonBase>
  );
}
