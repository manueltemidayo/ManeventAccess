# Project structure

Phase 1 established the foundation. Phase 2 adds the centralized design system,
reusable UI components, and a temporary showcase route. Phase 3 adds the shared
dashboard route group, layout shell, and navigation structure. Business features
remain out of scope.

```text
event-ticketing-access-app/
├── docs/
│   ├── DASHBOARD_LAYOUT.md        # Phase 3 layout breakdown and test guide
│   ├── DESIGN_SYSTEM.md           # Tokens, component usage, accessibility notes
│   └── PROJECT_STRUCTURE.md       # This file
├── public/                        # Static assets served from the site root
├── src/
│   ├── app/                       # App Router routes (Server Components by default)
│   │   ├── (dashboard)/           # Route group: shared dashboard layout
│   │   │   ├── layout.tsx         # Dashboard shell for grouped routes
│   │   │   └── dashboard/
│   │   │       ├── page.tsx       # Temporary overview at /dashboard
│   │   │       ├── events/page.tsx      # Navigation-only placeholders
│   │   │       ├── tickets/page.tsx
│   │   │       ├── attendance/page.tsx
│   │   │       ├── people/page.tsx
│   │   │       ├── staff/page.tsx
│   │   │       ├── reports/page.tsx
│   │   │       └── settings/page.tsx
│   │   ├── favicon.ico
│   │   ├── globals.css            # Minimal global CSS
│   │   ├── layout.tsx             # Root layout, metadata, font, providers
│   │   ├── page.tsx               # Fallback root link (redirect is in next.config.ts)
│   │   └── showcase/
│   │       └── page.tsx           # Temporary component showcase route
│   ├── components/
│   │   ├── providers/
│   │   │   ├── AppDateProvider.tsx   # LocalizationProvider + AdapterDayjs
│   │   │   ├── AppProviders.tsx      # Composes theme and date providers
│   │   │   └── AppThemeProvider.tsx  # MUI/Emotion client boundary
│   │   └── ui/                    # One reusable component per file
│   │       ├── Avatar.tsx
│   │       ├── AvatarGroup.tsx
│   │       ├── Breadcrumbs.tsx
│   │       ├── Card.tsx
│   │       ├── CheckboxInput.tsx
│   │       ├── ConfirmationDialog.tsx
│   │       ├── DatePickerInput.tsx
│   │       ├── Drawer.tsx
│   │       ├── EmptyState.tsx
│   │       ├── ErrorState.tsx
│   │       ├── IconButton.tsx
│   │       ├── LoadingState.tsx
│   │       ├── ModalDialog.tsx
│   │       ├── Pagination.tsx
│   │       ├── PasswordInput.tsx
│   │       ├── PrimaryButton.tsx
│   │       ├── RadioGroupInput.tsx
│   │       ├── SearchInput.tsx
│   │       ├── SecondaryButton.tsx
│   │       ├── SelectInput.tsx
│   │       ├── StatisticCard.tsx
│   │       ├── StatusBadge.tsx
│   │       ├── SwitchInput.tsx
│   │       ├── Table.tsx
│   │       ├── Tabs.tsx
│   │       ├── TextInput.tsx
│   │       ├── Tooltip.tsx
│   │       └── index.ts           # Barrel export for all UI components
│   ├── config/                    # App-wide constants and configuration
│   │   └── app-config.ts
│   ├── data/                      # Clearly labelled mock data (empty for now)
│   ├── features/
│   │   ├── dashboard/             # Shared dashboard shell and navigation config
│   │   │   ├── components/
│   │   │   │   ├── DashboardBreadcrumbs.tsx
│   │   │   │   ├── DashboardContent.tsx
│   │   │   │   ├── DashboardHeader.tsx
│   │   │   │   ├── DashboardModulePlaceholder.tsx
│   │   │   │   ├── DashboardNavigation.tsx
│   │   │   │   ├── DashboardShell.tsx
│   │   │   │   ├── DashboardSidebar.tsx
│   │   │   │   └── ProfileMenu.tsx
│   │   │   └── config/
│   │   │       └── navigation.ts  # Menu data + future tenant/permission filters
│   │   └── design-system/         # Temporary showcase composition
│   │       ├── ComponentShowcase.tsx
│   │       ├── ShowcaseSection.tsx
│   │       └── sections/
│   │           ├── ActionsSection.tsx
│   │           ├── DataDisplaySection.tsx
│   │           ├── FeedbackSection.tsx
│   │           ├── InputsSection.tsx
│   │           ├── NavigationSection.tsx
│   │           └── OverlaysSection.tsx
│   ├── hooks/                     # Shared React hooks (empty for now)
│   ├── lib/                       # Framework-neutral helpers (empty for now)
│   ├── services/                  # API/data access separation (empty for now)
│   ├── theme/
│   │   ├── theme.ts               # Centralized MUI theme
│   │   └── tokens.ts              # Raw spacing, radius, shadow, colour values
│   ├── types/
│   │   └── ui.ts                  # Shared UI prop/type definitions
│   └── utils/                     # Small pure utilities (empty for now)
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Routing

`src/app` is the App Router root. A folder becomes a public route only when it
contains a `page.tsx` or `route.ts` file. Keeping the router inside `src/`
prevents accidental overlap with a root-level `app/` directory; Next.js ignores
`src/app/` if a root `app/` folder exists.

The `(dashboard)` folder is a route group. The parentheses organize routes and
provide a shared layout without appearing in the URL, so
`src/app/(dashboard)/dashboard/page.tsx` is served at `/dashboard`. A redirect
in `next.config.ts` sends `/` to `/dashboard` before rendering, so the project
URL always opens the latest dashboard shell. `src/app/page.tsx` is only a
fallback link if that redirect is ever removed.

Pages and layouts are Server Components by default. `src/app/showcase/page.tsx`
and `ComponentShowcase.tsx` are Server Components. The interactive showcase
sections and wrappers that use state, handlers, refs, or MUI context are Client
Components. The provider files are also Client Components because MUI's
`ThemeProvider`, Emotion's cache, and MUI X localization rely on client context.

`ComponentShowcase.tsx` wraps `InputsSection` in `<Suspense>`. MUI X reads the
current date when the picker initializes; with Cache Components enabled, that
client subtree must stream behind a boundary so the route can produce a static
shell.

The dashboard layout is a Server Component that renders `DashboardShell`. The
shell, sidebar, navigation list, header, breadcrumbs, and profile menu are
Client Components because they use state, event handlers, or browser/router
hooks. The overview page, module placeholders, `DashboardContent`, and
`DashboardModulePlaceholder` remain Server Components. Navigation links use
`next/link`, so moving between dashboard routes does not trigger a full
application reload. See `docs/DASHBOARD_LAYOUT.md` for the Phase 3 breakdown.

## Import alias

`tsconfig.json` maps `@/*` to `./src/*`, so shared code can be imported as:

```ts
import { PrimaryButton } from "@/components/ui";
import { appConfig } from "@/config/app-config";
```

Prefer the `@/components/ui` barrel when consuming reusable components. This
keeps import paths stable if internal files are reorganized.

## Styling

- MUI 9 handles component styling through Emotion.
- `AppRouterCacheProvider` from `@mui/material-nextjs/v16-appRouter` collects
  Emotion styles during server rendering.
- `enableCssLayer: true` places MUI styles in `@layer mui`, allowing ordinary
  global CSS to override them without `!important`.
- `CssBaseline` provides browser normalization; `globals.css` only handles
  full-height document layout.
- Raw design values live in `src/theme/tokens.ts`; MUI component defaults live
  in `src/theme/theme.ts`. See `docs/DESIGN_SYSTEM.md` for the conventions.

## Mock data

There are no persisted mock records in `src/data/`. The showcase and dashboard
overview define small, static values locally and label them as demo data on the
page. No backend service, database, or personal data is used in any phase.
