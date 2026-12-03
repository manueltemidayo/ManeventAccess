import type { Metadata } from "next";
import {
  getWorkspacePageMeta,
  workspaceSidebarConfigs,
} from "@/features/dashboard/config/workspace-navigation";
import { EducationModulePlaceholder } from "@/features/education/components/EducationModulePlaceholder";

type EducationModulePageProps = {
  params: Promise<{ slug: string[] }>;
};

function pathnameFromSlug(slug: string[]): string {
  return `/dashboard/education/${slug.join("/")}`;
}

/**
 * The shared dashboard shell reads the current path and session client-side.
 * Opt this dynamic segment out of instant-navigation validation until the
 * Education modules get their own data-loading boundaries.
 */
export const instant = false;

export async function generateMetadata({
  params,
}: EducationModulePageProps): Promise<Metadata> {
  const { slug } = await params;
  const meta = getWorkspacePageMeta(
    workspaceSidebarConfigs.EDUCATION,
    pathnameFromSlug(slug),
  );

  return { title: meta.title };
}

export default async function EducationModulePage({
  params,
}: EducationModulePageProps) {
  const { slug } = await params;
  const pathname = pathnameFromSlug(slug);
  const meta = getWorkspacePageMeta(workspaceSidebarConfigs.EDUCATION, pathname);

  return (
    <EducationModulePlaceholder
      title={meta.title}
      description={meta.description}
      pathname={pathname}
    />
  );
}
