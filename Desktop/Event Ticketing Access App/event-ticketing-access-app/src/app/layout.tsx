import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Roboto } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { appConfig } from "@/config/app-config";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: appConfig.name,
    template: `%s | ${appConfig.name}`,
  },
  description: appConfig.description,
  applicationName: appConfig.name,
};

/**
 * Root layout (Server Component).
 *
 * It owns the `<html>`/`<body>` tags, metadata, font loading, global CSS, and
 * the MUI provider boundary. It performs no browser-only work.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={roboto.className}>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
