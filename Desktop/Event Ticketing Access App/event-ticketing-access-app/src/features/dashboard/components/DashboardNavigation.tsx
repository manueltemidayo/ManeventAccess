"use client";

import { Fragment, useMemo, useState } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Collapse from "@mui/material/Collapse";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AppTooltip } from "@/components/ui";
import type {
  WorkspaceNavigationItem,
  WorkspaceNavigationSection,
} from "@/types/navigation.types";
import {
  filterWorkspaceNavigation,
  findWorkspaceNavigationItem,
  workspaceSidebarConfigs,
} from "../config/workspace-navigation";
import { useWorkspaceSession } from "../hooks/useWorkspaceSession";

export type DashboardNavigationProps = {
  collapsed?: boolean;
  onNavigate?: () => void;
  /** Collapsed groups open the sidebar before revealing their children. */
  onExpandRequest?: () => void;
};

function sharedItemSx(
  active: boolean,
  collapsed: boolean,
  nested = false,
) {
  return {
    display: "flex",
    alignItems: "center",
    justifyContent: collapsed ? "center" : "flex-start",
    gap: 1.25,
    minHeight: nested ? 36 : 42,
    width: "100%",
    px: collapsed ? 0 : nested ? 1.25 : 1.5,
    py: 0.75,
    borderRadius: 2,
    borderLeft: "3px solid",
    borderColor: active ? "primary.main" : "transparent",
    backgroundColor: active ? "primary.light" : "transparent",
    color: active ? "primary.dark" : "text.secondary",
    textDecoration: "none",
    textAlign: "left",
    cursor: "pointer",
    transition:
      "background-color 140ms ease, color 140ms ease, border-color 140ms ease",
    "&:hover": {
      backgroundColor: active ? "primary.light" : "action.hover",
      color: active ? "primary.dark" : "text.primary",
    },
    "&:focus-visible": {
      outline: "2px solid",
      outlineColor: "primary.main",
      outlineOffset: 2,
    },
  } as const;
}

function ItemBadge({ badge, nested = false }: { badge?: string; nested?: boolean }) {
  if (!badge) return null;

  return (
    <Box
      component="span"
      sx={{
        ml: "auto",
        minWidth: 22,
        px: 0.75,
        py: 0.125,
        borderRadius: 999,
        backgroundColor: nested ? "background.default" : "primary.light",
        color: nested ? "text.secondary" : "primary.dark",
        fontSize: "0.6875rem",
        fontWeight: 700,
        lineHeight: 1.6,
        textAlign: "center",
      }}
    >
      {badge}
    </Box>
  );
}

type NavigationLeafProps = {
  item: WorkspaceNavigationItem;
  active: boolean;
  collapsed: boolean;
  nested?: boolean;
  onNavigate?: () => void;
};

function NavigationLeaf({
  item,
  active,
  collapsed,
  nested = false,
  onNavigate,
}: NavigationLeafProps) {
  const Icon = item.icon;

  const link = (
    <Box
      component={Link}
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      sx={sharedItemSx(active, collapsed, nested)}
    >
      <Icon size={nested ? 17 : 19} aria-hidden />
      {!collapsed ? (
        <>
          <Typography
            component="span"
            variant="body2"
            sx={{
              fontWeight: active ? 600 : 500,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {item.label}
          </Typography>
          <ItemBadge badge={item.badge} nested={nested} />
        </>
      ) : null}
    </Box>
  );

  if (!collapsed) return link;

  return (
    <AppTooltip title={item.label} placement="right">
      {link}
    </AppTooltip>
  );
}

type NavigationGroupProps = {
  item: WorkspaceNavigationItem;
  activeItemId: string | null;
  collapsed: boolean;
  onNavigate?: () => void;
  onExpandRequest?: () => void;
};

function NavigationGroup({
  item,
  activeItemId,
  collapsed,
  onNavigate,
  onExpandRequest,
}: NavigationGroupProps) {
  const children = item.children ?? [];
  const [openState, setOpenState] = useState<{
    activeItemId: string | null;
    explicitOpen: boolean | null;
  }>({ activeItemId, explicitOpen: null });

  // A route change may move the active item into a different group. Reset any
  // manual toggle so the group containing the current page opens automatically.
  if (openState.activeItemId !== activeItemId) {
    setOpenState({ activeItemId, explicitOpen: null });
  }

  const explicitOpen =
    openState.activeItemId === activeItemId ? openState.explicitOpen : null;
  const hasActiveChild = children.some((child) => child.id === activeItemId);
  const open = explicitOpen ?? hasActiveChild;
  const Icon = item.icon;
  const panelId = `workspace-nav-${item.id}`;

  function setExplicitOpen(value: boolean) {
    setOpenState({ activeItemId, explicitOpen: value });
  }

  function handleToggle() {
    if (collapsed) {
      onExpandRequest?.();
      setExplicitOpen(true);
      return;
    }

    setExplicitOpen(!open);
  }

  const toggle = (
    <ButtonBase
      onClick={handleToggle}
      aria-expanded={open}
      aria-controls={collapsed ? undefined : panelId}
      sx={sharedItemSx(hasActiveChild, collapsed)}
    >
      <Icon size={19} aria-hidden />
      {!collapsed ? (
        <>
          <Typography
            component="span"
            variant="body2"
            sx={{
              fontWeight: hasActiveChild ? 600 : 500,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {item.label}
          </Typography>
          <ItemBadge badge={item.badge} />
          <ChevronDown
            size={16}
            aria-hidden
            style={{
              marginLeft: item.badge ? 4 : "auto",
              flexShrink: 0,
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 140ms ease",
            }}
          />
        </>
      ) : null}
    </ButtonBase>
  );

  return (
    <Box>
      {collapsed ? (
        <AppTooltip title={item.label} placement="right">
          {toggle}
        </AppTooltip>
      ) : (
        toggle
      )}

      {!collapsed ? (
        <Collapse in={open} timeout="auto" unmountOnExit>
          <Stack
            id={panelId}
            role="group"
            aria-label={item.label}
            spacing={0.25}
            sx={{
              mt: 0.25,
              ml: 2.25,
              pl: 1.25,
              borderLeft: "1px solid",
              borderColor: "divider",
            }}
          >
            {children.map((child) => (
              <NavigationLeaf
                key={child.id}
                item={child}
                active={child.id === activeItemId}
                collapsed={false}
                nested
                onNavigate={onNavigate}
              />
            ))}
          </Stack>
        </Collapse>
      ) : null}
    </Box>
  );
}

/**
 * Data-driven workspace navigation.
 *
 * The active workspace/route industry selects one configuration, then the
 * current membership role filters it. This is presentation-only; a backend must
 * still enforce authorization.
 */
export function DashboardNavigation({
  collapsed = false,
  onNavigate,
  onExpandRequest,
}: DashboardNavigationProps) {
  const pathname = usePathname();
  const session = useWorkspaceSession();
  const config = workspaceSidebarConfigs[session.industry];

  const sections = useMemo<WorkspaceNavigationSection[]>(
    () =>
      filterWorkspaceNavigation(config.sections, {
        role: session.navigationRole,
      }),
    [config, session.navigationRole],
  );

  const activeItem = useMemo(
    () =>
      findWorkspaceNavigationItem(
        { ...config, sections },
        pathname,
      ),
    [config, pathname, sections],
  );

  return (
    <Stack
      component="nav"
      aria-label="Workspace navigation"
      spacing={collapsed ? 0.5 : 2}
    >
      {sections.map((section, sectionIndex) => (
        <Fragment key={section.id}>
          {sectionIndex > 0 ? (
            <Divider sx={{ display: collapsed ? "block" : "none" }} />
          ) : null}
          <Box component="section" aria-labelledby={`nav-section-${section.id}`}>
            {!collapsed ? (
              <Typography
                id={`nav-section-${section.id}`}
                variant="overline"
                component="h2"
                sx={{
                  display: "block",
                  px: 1.5,
                  mb: 0.75,
                  color: "text.secondary",
                  fontSize: "0.65rem",
                }}
              >
                {section.title}
              </Typography>
            ) : null}

            <Stack spacing={0.25}>
              {section.items.map((item) =>
                item.children?.length ? (
                  <NavigationGroup
                    key={item.id}
                    item={item}
                    activeItemId={activeItem?.id ?? null}
                    collapsed={collapsed}
                    onNavigate={onNavigate}
                    onExpandRequest={onExpandRequest}
                  />
                ) : (
                  <NavigationLeaf
                    key={item.id}
                    item={item}
                    active={item.id === activeItem?.id}
                    collapsed={collapsed}
                    onNavigate={onNavigate}
                  />
                ),
              )}
            </Stack>
          </Box>
        </Fragment>
      ))}
    </Stack>
  );
}
