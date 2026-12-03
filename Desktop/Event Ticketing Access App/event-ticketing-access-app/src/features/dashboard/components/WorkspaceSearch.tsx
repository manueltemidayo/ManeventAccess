"use client";

import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  AppIconButton,
  AppModal,
  EmptyState,
  SearchInput,
} from "@/components/ui";
import {
  filterWorkspaceNavigation,
  flattenWorkspaceNavigation,
  workspaceSidebarConfigs,
} from "../config/workspace-navigation";
import { useWorkspaceSession } from "../hooks/useWorkspaceSession";

/**
 * Lightweight search over the active workspace's visible navigation.
 * It intentionally does not query business records in Phase 1.
 */
export function WorkspaceSearch() {
  const router = useRouter();
  const session = useWorkspaceSession();
  const config = workspaceSidebarConfigs[session.industry];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const navigationItems = useMemo(() => {
    const sections = filterWorkspaceNavigation(config.sections, {
      role: session.navigationRole,
    });
    const seen = new Set<string>();

    return flattenWorkspaceNavigation(sections).filter((item) => {
      if (item.children?.length) return false;
      if (seen.has(item.href)) return false;
      seen.add(item.href);
      return true;
    });
  }, [config, session.navigationRole]);

  const normalizedQuery = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!normalizedQuery) return navigationItems.slice(0, 6);

    return navigationItems.filter((item) =>
      [item.label, item.description]
        .filter(Boolean)
        .some((value) => value?.toLowerCase().includes(normalizedQuery)),
    );
  }, [navigationItems, normalizedQuery]);

  function openSearch() {
    setQuery("");
    setOpen(true);
  }

  function closeSearch() {
    setOpen(false);
    setQuery("");
  }

  function goTo(href: string) {
    closeSearch();
    router.push(href);
  }

  return (
    <>
      <ButtonBase
        onClick={openSearch}
        aria-haspopup="dialog"
        sx={{
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          gap: 1,
          minWidth: 220,
          px: 1.5,
          py: 0.75,
          border: 1,
          borderColor: "divider",
          borderRadius: 2,
          backgroundColor: "background.default",
          color: "text.secondary",
          transition: "border-color 140ms ease, background-color 140ms ease",
          "&:hover": {
            borderColor: "primary.main",
            backgroundColor: "primary.light",
          },
          "&:focus-visible": {
            outline: "2px solid",
            outlineColor: "primary.main",
            outlineOffset: 2,
          },
        }}
      >
        <Search size={17} aria-hidden />
        <Typography variant="body2" sx={{ flex: 1, textAlign: "left" }}>
          Search workspace
        </Typography>
      </ButtonBase>

      <AppIconButton
        label="Search workspace"
        onClick={openSearch}
        sx={{ display: { xs: "inline-flex", md: "none" } }}
      >
        <Search size={20} />
      </AppIconButton>

      <AppModal
        open={open}
        onClose={closeSearch}
        title="Search workspace"
        maxWidth="sm"
      >
        <Stack spacing={2}>
          <SearchInput
            label="Search workspace"
            placeholder="Search pages, modules, and destinations"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onClear={() => setQuery("")}
            autoFocus
            onKeyDown={(event) => {
              if (event.key === "Enter" && results[0]) {
                event.preventDefault();
                goTo(results[0].href);
              }
            }}
          />

          <Box>
            <Typography
              variant="overline"
              component="h2"
              sx={{ display: "block", mb: 0.5 }}
            >
              {normalizedQuery ? "Results" : "Quick links"}
            </Typography>

            {results.length > 0 ? (
              <List disablePadding>
                {results.map((item) => {
                  const Icon = item.icon;

                  return (
                    <ListItemButton
                      key={`${item.id}-${item.href}`}
                      onClick={() => goTo(item.href)}
                      sx={{ borderRadius: 2, gap: 1 }}
                    >
                      <ListItemIcon sx={{ minWidth: 34 }}>
                        <Icon size={18} aria-hidden />
                      </ListItemIcon>
                      <ListItemText
                        primary={item.label}
                        secondary={item.description}
                        slotProps={{
                          primary: { sx: { fontWeight: 600 } },
                          secondary: { sx: { fontSize: "0.75rem" } },
                        }}
                      />
                    </ListItemButton>
                  );
                })}
              </List>
            ) : (
              <EmptyState
                title="No matching destinations"
                description="Try a different word or use the sidebar navigation."
                icon={<Search size={24} />}
              />
            )}
          </Box>
        </Stack>
      </AppModal>
    </>
  );
}
