import type { Metadata } from "next";
import { ComponentShowcase } from "@/features/design-system/ComponentShowcase";

export const metadata: Metadata = {
  title: "Component showcase",
  description: "Temporary design-system showcase for reusable UI components.",
};

/** Thin Server Component route for inspecting the Phase 2 component library. */
export default function ShowcasePage() {
  return <ComponentShowcase />;
}
