# Design system

Phase 2 establishes the shared visual language and reusable UI foundation for the
platform. It is intentionally frontend-only: there are no dashboards, business
screens, authentication flows, or data-access features in this phase.

## Where to inspect it

Run the app and open `/showcase`:

```bash
npm run dev
```

The showcase is a temporary design-system page. All names, counts, statuses, and
messages on it are **static demo data**, not real records.

## Setup and providers

`src/app/layout.tsx` wraps the app in `AppProviders`, which composes:

- `AppThemeProvider` — MUI theme, Emotion cache, and `CssBaseline`
- `AppDateProvider` — one app-level `LocalizationProvider` using `AdapterDayjs`

Because the date provider is app-wide, individual `DatePickerInput` instances do
not need to repeat localization boilerplate.

Cache Components are enabled in this project. The showcase's inputs section is
wrapped in a `<Suspense>` boundary because MUI X reads the current date while
initializing a picker. The boundary lets that client subtree stream instead of
blocking the route's static shell during prerendering.

```tsx
import { AppProviders } from "@/components/providers/AppProviders";

// In the root layout:
<AppProviders>{children}</AppProviders>;
```

## Tokens and theme rules

Raw values live in `src/theme/tokens.ts`; MUI consumes them through
`src/theme/theme.ts`.

| Area | Convention |
| --- | --- |
| Spacing | 8px scale (`theme.spacing(1)` = 8px). Prefer `sx={{ p: 2, gap: 2 }}` over arbitrary pixels. |
| Radius | `xs` 4, `sm` 8, `md` 12, `lg` 16, `xl` 24, `pill` 999. Default surface radius is `md`. |
| Elevation | `low`, `medium`, and `high` shadows are mapped across MUI's 25 shadow levels. Cards default to low elevation. |
| Typography | Roboto is loaded in the root layout. MUI's default font stack is preserved so letter-spacing stays tuned. |
| Font weights | `regular` 400, `medium` 500, `semibold` 600, `bold` 700. Headings are 700; buttons and subtitles are 600/500. |
| Breakpoints | `xs` 0, `sm` 600, `md` 900, `lg` 1200, `xl` 1536. |
| Colour | Semantic palette: primary, secondary, success, warning, error, info, plus neutral text/border/background tokens. |

Usage rules:

1. Import reusable UI from `@/components/ui`, not from individual files.
2. Use semantic tones (`SemanticTone`) instead of choosing one-off colours.
3. Build responsive layouts with MUI `sx` breakpoints rather than feature-specific CSS files.
4. Keep static display components as Server Components. Add `"use client"` only for state, handlers, browser APIs, or context.
5. Do not create a second version of a component for a future module. Extend the shared component through props.

## Component usage

All examples assume this import:

```tsx
import {
  AppBreadcrumbs,
  AppCard,
  AppDrawer,
  AppIconButton,
  AppModal,
  AppPagination,
  AppTabs,
  AppTooltip,
  CheckboxInput,
  ConfirmationDialog,
  DataTable,
  DatePickerInput,
  EmptyState,
  ErrorState,
  LoadingState,
  PasswordInput,
  PrimaryButton,
  RadioGroupInput,
  SearchInput,
  SecondaryButton,
  SelectInput,
  StatisticCard,
  StatusBadge,
  SwitchInput,
  TextInput,
  UserAvatar,
  UserAvatarGroup,
} from "@/components/ui";
```

### Actions

| Component | Use it for | Typical call |
| --- | --- | --- |
| `PrimaryButton` | The main call to action in a section or form. | `<PrimaryButton onClick={save}>Save</PrimaryButton>` |
| `SecondaryButton` | Lower-emphasis actions beside a primary action. | `<SecondaryButton onClick={cancel}>Cancel</SecondaryButton>` |
| `AppIconButton` | Icon-only actions. `label` is required for screen readers. | `<AppIconButton label="Refresh"><RefreshCw size={18} /></AppIconButton>` |

Both button wrappers default to `size="medium"` and accept normal MUI button
props. `AppIconButton` maps `small`/`medium`/`large` to MUI icon-button sizes.

### Inputs

| Component | Use it for | Typical call |
| --- | --- | --- |
| `TextInput` | Labelled single-line text. Forwards an input ref. | `<TextInput label="Gate name" value={value} onChange={onChange} />` |
| `PasswordInput` | Passwords/PINs with an accessible show/hide toggle. | `<PasswordInput label="Temporary PIN" />` |
| `SearchInput` | Search UI with a leading icon and optional clear button. | `<SearchInput value={query} onChange={onChange} onClear={clear} />` |
| `SelectInput` | Dropdown from a `SelectOption[]`. | `<SelectInput label="Type" options={options} value={value} onChange={setValue} />` |
| `CheckboxInput` | One boolean choice. `onChange` receives a boolean. | `<CheckboxInput label="Confirm" checked={checked} onChange={setChecked} />` |
| `RadioGroupInput` | Mutually exclusive choices from `SelectOption[]`. | `<RadioGroupInput name="access" label="Access" options={options} value={value} onChange={setValue} />` |
| `SwitchInput` | On/off settings. `onChange` receives a boolean. | `<SwitchInput label="Notifications" checked={enabled} onChange={setEnabled} />` |
| `DatePickerInput` | Calendar date entry using Day.js. | `<DatePickerInput label="Event date" value={date} onChange={setDate} />` |

Input defaults: full width, small size, outlined variant, and labels where the
component defines one. Checkboxes and switches support `error` and `helperText`.
Text inputs forward refs so future form libraries can register them.

Date values are `Dayjs | null`. Import the type with `import type { Dayjs } from "dayjs"`.

### Data display

| Component | Use it for | Typical call |
| --- | --- | --- |
| `StatusBadge` | Compact semantic status labels. | `<StatusBadge label="Active" tone="success" />` |
| `UserAvatar` | User identity with generated initials when no image exists. | `<UserAvatar name="Alex Demo" src={avatarUrl} size="small" />` |
| `UserAvatarGroup` | Collapsed sets of avatars. | `<UserAvatarGroup max={4}>{avatars}</UserAvatarGroup>` |
| `AppCard` | General grouping surface with optional header and actions. | `<AppCard title="Details" subtitle="Demo">{children}</AppCard>` |
| `StatisticCard` | A summary metric with optional icon and change note. | `<StatisticCard label="Total" value="1,248" tone="primary" />` |
| `DataTable<T>` | Generic table driven by `DataTableColumn<T>[]`. | `<DataTable columns={columns} rows={rows} rowKey={(row) => row.id} />` |
| `AppPagination` | Page navigation with a controlled `page`. | `<AppPagination page={page} count={5} onChange={setPage} />` |

`DataTable` supports `caption`, `size`, `dense`, `minWidth`, and `emptyMessage`.
Each column supplies `id`, `header`, `accessor`, and optional `align`/`minWidth`.
Use the `caption` for an accessible description of the data source.

### Navigation

| Component | Use it for | Typical call |
| --- | --- | --- |
| `AppTabs` | Section switching with string values. | `<AppTabs items={tabs} value={tab} onChange={setTab} ariaLabel="Sections" />` |
| `AppBreadcrumbs` | Route trail using Next.js links. | `<AppBreadcrumbs items={[{ label: "Home", href: "/" }, { label: "Showcase" }]} />` |

The last breadcrumb is rendered as plain text. Tab icons must be React elements
(for example, `<Home size={16} />`), not bare icon components.

### Overlays

| Component | Use it for | Typical call |
| --- | --- | --- |
| `AppModal` | Focused dialog content with a required title and optional actions. | `<AppModal open={open} onClose={close} title="Edit" actions={actions}>…</AppModal>` |
| `AppDrawer` | Secondary panel from left/right/top/bottom. Defaults to right. | `<AppDrawer open={open} onClose={close} title="Filters">…</AppDrawer>` |
| `AppTooltip` | Short contextual help on hover/focus. | `<AppTooltip title="Help"><span>…</span></AppTooltip>` |
| `ConfirmationDialog` | Yes/no confirmation, especially before destructive actions. | `<ConfirmationDialog open={open} title="Delete?" message="…" onConfirm={confirm} onCancel={close} />` |

`ConfirmationDialog` supports `confirmLabel`, `cancelLabel`, and a `tone` of
`primary`, `warning`, or `error`.

### Feedback states

| Component | Use it for | Typical call |
| --- | --- | --- |
| `EmptyState` | No records or no results. | `<EmptyState title="No results" description="Try another filter." action={button} />` |
| `LoadingState` | Spinner or skeleton placeholder. | `<LoadingState message="Loading…" />` |
| `ErrorState` | Inline error with an optional retry button. | `<ErrorState description="Request failed." onRetry={retry} />` |

`LoadingState` accepts `variant="spinner"` (default) or `variant="skeleton"`,
plus `skeletonRows`. Spinner and skeleton variants expose a `role="status"`.

## Accessibility notes

- Buttons that contain only an icon require `label` on `AppIconButton`.
- Text-like inputs require visible labels; the wrappers default to labelled fields.
- Checkbox, switch, radio, and date inputs keep their native form semantics.
- `AppTabs` requires `ariaLabel`; disabled tabs use MUI's native disabled state.
- Breadcrumbs use `aria-label="breadcrumb"` and render the current page as text.
- Dialogs and drawers have labelled titles and close controls. Focus trapping and Escape handling come from MUI.
- Tooltips supplement content; they should never be the only place a control's purpose is explained.
- Status and error text is written as text, not colour alone.

## Current dependencies and boundaries

Added in Phase 2:

- `@mui/x-date-pickers@9.18.0`
- `dayjs@1.11.23`

Deferred until their relevant phases: React Hook Form, Zod, Recharts, QR libraries,
Prisma, and PostgreSQL. The showcase is not a feature module and should be
removed or replaced when real module screens are introduced.
