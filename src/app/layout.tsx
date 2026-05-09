import type { Metadata } from "next";

import "./globals.css";

import { AppShell } from "@/components/layout/app-shell";

import { I18nProvider } from "@/i18n/i18n-provider";

export const metadata: Metadata = {
  title: "Mini CRM Demo",

  description: "Enterprise-inspired CRM workspace.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <I18nProvider>
          <AppShell>{children}</AppShell>
        </I18nProvider>
      </body>
    </html>
  );
}
