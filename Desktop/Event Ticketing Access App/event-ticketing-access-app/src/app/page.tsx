import type { Metadata } from "next";
import { WelcomeForm } from "@/features/authentication/components/WelcomeForm";

export const metadata: Metadata = {
  title: "Welcome",
};

/** Platform entry screen: email first, then sign-in or sign-up. */
export default function HomePage() {
  return <WelcomeForm />;
}
