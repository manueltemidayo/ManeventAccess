# Dashboard layout

Phase 3 adds the shared SaaS dashboard shell. It is a layout foundation only:
no event, ticket, attendance, people, staff, report, or settings features are
implemented.

## Route structure

```text
src/app/(dashboard)/
├── layout.tsx                 # Shared dashboard shell
└── dashboard/
    ├── page.tsx               # Temporary overview at /dashboard
    ├── events/page.tsx        # Navigation placeholders
    ├── tickets/page.tsx
    ├── attendance/page.tsx
    ├── people/page.tsx
    ├── staff/page.tsx
    ├── reports/page.tsx
    └── settings/page.tsx
```

The `(dashboard)` folder is a Next.js **route group**. It organizes routes and
provides a shared layout without adding `(dashboard)` to the URL. The public
overview route is therefore `/dashboard`.

## Simple breakdown

| Piece | File | What it does | Why it exists |
| --- | --- | --- | --- |
| Dashboard layout | `src/app/(dashboard)/layout.tsx` | Server Component that wraps dashboard routes in `DashboardShell`. | One consistent shell for every dashboard page. |
| Shell | `DashboardShell.tsx` | Client component that owns sidebar collapse and mobile drawer state. | Keeps interactive state in one small boundary while pages stay Server Components. |
| Sidebar | `DashboardSidebar.tsx` | Desktop sidebar with brand, collapse button, and nav list. | Persistent navigation that stays visible across dashboard routes. |
| Navigation config | `config/navigation.ts` | Data list of menu labels, links, icons, and future tenant/permission filters. | Menu items can later be filtered by organization type or staff permissions without rewriting the UI. |
| Nav list | `DashboardNavigation.tsx` | Renders links with active styling using `usePathname`. | Shows where the user is and uses Next.js `Link` for client-side navigation. |
| Header | `DashboardHeader.tsx` | Sticky bar with mobile menu button, collapse button, breadcrumbs, icons, and profile menu. | Consistent top-level controls on every dashboard route. |
| Breadcrumbs | `DashboardBreadcrumbs.tsx` | Derives crumbs from the current URL using the nav config. | Clear route context without maintaining breadcrumb strings in every page. |
| Profile menu | `ProfileMenu.tsx` | Avatar button that opens a visual account menu. | Placeholder for future account/auth actions. |
| Content container | `DashboardContent.tsx` | Shared `<main>` with responsive padding and max width. | Consistent content alignment as the sidebar collapses or the viewport changes. |
| Placeholder page | `DashboardModulePlaceholder.tsx` | Generic page used by the seven module routes. | Makes navigation testable without building module features. |

## Behaviour

- **Active states:** `DashboardNavigation` compares `usePathname()` with each
  item's `href`. The active item gets a stronger background, left border, bold
  label, and `aria-current="page"`.
- **Collapse/expand:** Desktop-only buttons in the header and sidebar toggle
  `collapsed` in `DashboardShell`. The aside changes from 264px to 80px and the
  main flex area expands to fill the remaining space.
- **Mobile navigation:** Below the `md` breakpoint, the desktop sidebar is
  hidden. The header menu button opens the shared `AppDrawer`; tapping a nav
  link closes it.
- **Client-side navigation:** All sidebar links use `next/link`, so navigation
  within the route group does not reload the whole application.
- **Future filtering:** `getDashboardNavigation({ organizationType, permissions })`
  already supports tenant/permission filtering. Phase 3 calls it without options,
  so all general items are visible.

## Testing

1. Run `npm run dev`.
2. Open `http://localhost:3000`; it redirects to `http://localhost:3000/dashboard`.
   You can also open `/dashboard` directly.
3. Click each sidebar item and confirm the header breadcrumb and active state change.
4. Use the collapse button and confirm the main content expands.
5. Narrow the browser below 900px, open the mobile drawer, and navigate from there.
6. Open the profile menu and hover/focus the notification and help icons.

All overview numbers and account details are demo content only.
