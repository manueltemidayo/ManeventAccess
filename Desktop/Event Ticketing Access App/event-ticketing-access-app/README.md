# Access & Attendance Platform

A multi-tenant SaaS foundation for event ticketing, access control, attendance
management, and child safety. This repository currently contains **Phase 1:
project foundation** and **Phase 2: design system and reusable UI components**.

## Current scope

Included:

- Next.js 16 App Router under `src/app`
- TypeScript with strict mode and the `@/` alias
- MUI 9 + Emotion with the Next.js App Router cache provider
- Centralized MUI theme, design tokens, typography, spacing, radius, and elevation
- Roboto loaded with `next/font/google`
- Lucide React icons
- App-level MUI X Day.js date localization
- 27 reusable UI components exported from `@/components/ui`
- A temporary component showcase at `/showcase`
- Minimal global CSS and application metadata

Not included yet: authentication, dashboards, event management, school/church/park
modules, databases, APIs, payments, QR scanning, or AI features.

See [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md) for the folder layout and
[docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) for component usage and accessibility
notes.

## Requirements

- Node.js 20.9 or newer
- npm

## Install

```bash
npm install
```

## Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the foundation page, or
[http://localhost:3000/showcase](http://localhost:3000/showcase) for the temporary
component showcase.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Mock data

The Phase 1 home page uses static text as a rendering check. The `/showcase` page
uses locally defined static demo names, counts, statuses, and messages; they are
labelled as demo data on the page. No backend service, database, or personal data
is used in either phase.
