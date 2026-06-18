import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dealer OS — Concept Demo",
  description:
    "Dealer OS — Phase 1 concept demo. A modern, multi-rooftop dealership operating system: CRM, sales workflow, desking, inventory, reporting, and an embedded AI assistant, with role-based access and audit logging.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
