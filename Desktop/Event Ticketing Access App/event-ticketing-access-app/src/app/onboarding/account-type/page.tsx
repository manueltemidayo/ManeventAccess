import type { Metadata } from "next";
import { AccountTypeForm } from "@/features/onboarding/components/AccountTypeForm";

export const metadata: Metadata = {
  title: "Account type",
};

export default function AccountTypePage() {
  return <AccountTypeForm />;
}
