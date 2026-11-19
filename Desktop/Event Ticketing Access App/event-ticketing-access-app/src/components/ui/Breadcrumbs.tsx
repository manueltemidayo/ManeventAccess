import MuiBreadcrumbs from "@mui/material/Breadcrumbs";
import Typography from "@mui/material/Typography";
import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export type AppBreadcrumbsProps = {
  items: BreadcrumbItem[];
};

/** Route trail using Next.js links for navigation items. */
export function AppBreadcrumbs({ items }: AppBreadcrumbsProps) {
  return (
    <MuiBreadcrumbs aria-label="breadcrumb" separator="/">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        if (!item.href || isLast) {
          return (
            <Typography key={`${item.label}-${index}`} color="text.primary">
              {item.label}
            </Typography>
          );
        }

        return (
          <Link
            key={`${item.label}-${index}`}
            href={item.href}
            style={{ color: "inherit", textDecoration: "none" }}
          >
            {item.label}
          </Link>
        );
      })}
    </MuiBreadcrumbs>
  );
}
