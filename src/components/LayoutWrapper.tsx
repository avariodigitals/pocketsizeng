"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TrackingScripts from "@/components/TrackingScripts";
import CookieConsent from "@/components/CookieConsent";
import LaunchGate from "@/components/LaunchGate";
import FaviconManager from "@/components/FaviconManager";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <LaunchGate>
      <FaviconManager />
      <TrackingScripts />
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
      <CookieConsent />
    </LaunchGate>
  );
}
