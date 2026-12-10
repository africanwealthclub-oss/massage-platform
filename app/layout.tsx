import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Asomdwoe — Find your calm. Book a verified therapist.",
  description:
    "Asomdwoe connects customers in Accra, Ghana with verified massage therapists. Private contact requests, verified providers, prices in GHS. Demo — all content is sample.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  appleWebApp: {
    capable: true,
    title: "Asomdwoe",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#234B3F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
