import type { Metadata } from "next";
import {
  getWorkspacePageMeta,
  workspaceSidebarConfigs,
} from "@/features/dashboard/config/workspace-navigation";
import { EventsModulePlaceholder } from "@/features/events/components/EventsModulePlaceholder";

type EventsModulePageProps = {
  params: Promise<{ slug: string[] }>;
};

/**
 * The shared dashboard shell reads the current path and session client-side.
 * Opt this dynamic segment out of instant-navigation validation until the
 * Events modules get their own data-loading boundaries.
 */
export const instant = false;

function pathnameFromSlug(slug: string[]): string {
  return `/dashboard/events/${slug.join("/")}`;
}

export async function generateMetadata({
  params,
}: EventsModulePageProps): Promise<Metadata> {
  const { slug } = await params;
  const meta = getWorkspacePageMeta(
    workspaceSidebarConfigs.EVENTS,
    pathnameFromSlug(slug),
  );

  return { title: meta.title };
}

export default async function EventsModulePage({
  params,
}: EventsModulePageProps) {
  const { slug } = await params;
  const pathname = pathnameFromSlug(slug);
  const meta = getWorkspacePageMeta(workspaceSidebarConfigs.EVENTS, pathname);

  return (
    <EventsModulePlaceholder
      title={meta.title}
      description={meta.description}
      pathname={pathname}
    />
  );
}
