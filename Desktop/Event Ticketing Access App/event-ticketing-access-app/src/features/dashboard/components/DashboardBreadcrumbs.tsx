"use client";

import { usePathname } from "next/navigation";
import { AppBreadcrumbs, type BreadcrumbItem } from "@/components/ui";
import { getNavItemBySlug } from "../config/navigation";

function formatSegment(value: string) {
  return value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

/** Derives breadcrumbs from the current dashboard URL. */
export function DashboardBreadcrumbs() {
  const pathname = usePathname();
  const parts = pathname.split("/").filter(Boolean);
  const [sectionSlug, ...remaining] = parts.slice(1);

  const items: BreadcrumbItem[] = [
    {
      label: "Dashboard",
      href: sectionSlug ? "/dashboard" : undefined,
    },
  ];

  if (sectionSlug) {
    const navItem = getNavItemBySlug(sectionSlug);

    items.push({
      label: navItem?.label ?? formatSegment(sectionSlug),
      href: remaining.length ? navItem?.href : undefined,
    });

    remaining.forEach((part) => {
      items.push({ label: formatSegment(part) });
    });
  }

  return <AppBreadcrumbs items={items} />;
}
