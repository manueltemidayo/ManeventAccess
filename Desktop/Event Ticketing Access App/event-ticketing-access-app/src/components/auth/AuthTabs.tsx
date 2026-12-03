import Box from "@mui/material/Box";

export type AuthMode = "sign-in" | "sign-up";

export type AuthTabsProps = {
  active: AuthMode;
  onChange: (mode: AuthMode) => void;
};

const tabItems: Array<{ label: string; value: AuthMode }> = [
  { label: "Sign In", value: "sign-in" },
  { label: "Create Account", value: "sign-up" },
];

/** Segmented Sign In / Create Account switch used on the welcome screen. */
export function AuthTabs({ active, onChange }: AuthTabsProps) {
  return (
    <Box
      role="tablist"
      aria-label="Authentication options"
      sx={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 0.5,
        p: 0.5,
        mb: 3,
        borderRadius: "10px",
        backgroundColor: "#F1F5F9",
      }}
    >
      {tabItems.map((item) => {
        const isActive = active === item.value;
        return (
          <Box
            key={item.value}
            component="button"
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.value)}
            sx={{
              minHeight: 40,
              border: 0,
              borderRadius: "8px",
              cursor: "pointer",
              font: "inherit",
              fontSize: "0.875rem",
              fontWeight: isActive ? 700 : 600,
              color: isActive ? "#0B2239" : "#64748B",
              backgroundColor: isActive ? "#FFFFFF" : "transparent",
              boxShadow: isActive ? "0 2px 8px rgba(15,23,42,0.10)" : "none",
              transition: "background-color 150ms ease, box-shadow 150ms ease",
              "&:focus-visible": {
                outline: "2px solid #0F6E5C",
                outlineOffset: 2,
              },
            }}
          >
            {item.label}
          </Box>
        );
      })}
    </Box>
  );
}
