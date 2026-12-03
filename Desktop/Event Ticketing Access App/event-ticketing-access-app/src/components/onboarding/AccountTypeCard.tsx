"use client";

import ButtonBase from "@mui/material/ButtonBase";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Check } from "lucide-react";
import type { ReactNode } from "react";

export type AccountTypeCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
};

/** Large selectable card for Individual vs Organization accounts. */
export function AccountTypeCard({
  icon,
  title,
  description,
  selected,
  onSelect,
}: AccountTypeCardProps) {
  return (
    <ButtonBase
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      sx={{
        display: "block",
        textAlign: "left",
        width: "100%",
        p: 0,
        borderRadius: 4,
        outline: selected ? "2px solid #007568" : "1px solid #E5EAF0",
        outlineOffset: 0,
        backgroundColor: selected ? "#F1FAF8" : "#FFFFFF",
        transition: "background-color 160ms ease, outline-color 160ms ease, transform 160ms ease",
        "&:hover": {
          backgroundColor: selected ? "#E9F7F4" : "#F8FAFC",
          transform: "translateY(-2px)",
        },
        "&:focus-visible": { outline: "2px solid #007568" },
      }}
    >
      <Stack direction="row" spacing={2} sx={{ p: 3, alignItems: "flex-start" }}>
        <Box
          aria-hidden
          sx={{
            width: 48,
            height: 48,
            borderRadius: 3,
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
            backgroundColor: selected ? "#007568" : "#F1F3F6",
            color: selected ? "#FFFFFF" : "#007568",
          }}
        >
          {icon}
        </Box>

        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", justifyContent: "space-between" }}
          >
            <Typography sx={{ fontWeight: 700, fontSize: "1.05rem" }}>{title}</Typography>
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
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1, lineHeight: 1.6 }}
          >
            {description}
          </Typography>
        </Box>
      </Stack>
    </ButtonBase>
  );
}
