"use client";

import { usePathname } from "next/navigation";
import { DemoBanner, Footer, Header, BottomTabBar } from "@/components/Site";
import { InstallPrompt } from "@/components/InstallPrompt";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  if (isAdmin) {
    return <>{children}</>;
  }
  return (
    <>
      <DemoBanner />
      <Header />
      <main>{children}</main>
      <InstallPrompt />
      <BottomTabBar />
      <Footer />
    </>
  );
}
