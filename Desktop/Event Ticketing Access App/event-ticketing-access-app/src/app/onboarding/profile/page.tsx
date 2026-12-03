import type { Metadata } from "next";
import { PersonalProfileForm } from "@/features/onboarding/components/PersonalProfileForm";

export const metadata: Metadata = {
  title: "Personal profile",
};

export default function ProfilePage() {
  return <PersonalProfileForm />;
}
