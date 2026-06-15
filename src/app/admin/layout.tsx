"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard, FileText, Layers, Users, Settings, LogOut, Menu, X, Shield, Plug, Lightbulb, PhoneMissed, HelpCircle,
} from "lucide-react";
import { getCurrentUser, logoutUser, canAccessPage, roleLabels, type UserRole } from "@/lib/userData";

const allNavItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard, page: "dashboard" },
  { label: "Pages", href: "/admin/pages", icon: FileText, page: "pages" },
  { label: "FAQ", href: "/admin/faq", icon: HelpCircle, page: "faq" },
  { label: "Content", href: "/admin/content", icon: Layers, page: "content" },
  { label: "Insights", href: "/admin/insights", icon: Lightbulb, page: "insights" },
  { label: "Leads", href: "/admin/leads", icon: PhoneMissed, page: "leads" },
  { label: "Users", href: "/admin/users", icon: Users, page: "users" },
  { label: "Integrations", href: "/admin/integrations", icon: Plug, page: "integrations" },
  { label: "Settings", href: "/admin/settings", icon: Settings, page: "settings" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [authChecked, setAuthChecked] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userName, setUserName] = useState("Admin");
  const [userRole, setUserRole] = useState<UserRole>("super_admin");

  const isLogin = pathname?.startsWith("/admin/login");

  useEffect(() => {
    if (isLogin) return;
    const handle = requestAnimationFrame(() => {
      const token = localStorage.getItem("admin_token");
      if (!token) {
        router.replace("/admin/login");
      } else {
        const user = getCurrentUser();
        if (user) {
          setUserName(user.name);
          setUserRole(user.role);
        }
      }
      setAuthChecked(true);
    });
    return () => cancelAnimationFrame(handle);
  }, [router, isLogin]);

  const logout = () => {
    logoutUser();
    router.replace("/admin/login");
  };

  const navItems = allNavItems.filter((item) => canAccessPage(userRole, item.page));

  if (isLogin) return <>{children}</>;
  if (!authChecked) return null;

  return (
    <div className="flex min-h-screen bg-[#F6F4EF]">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-[#E8DCC8] bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center gap-2.5 border-b border-[#E8DCC8] px-5">
          <div className="grid grid-cols-2 grid-rows-2 h-7 w-7 rounded-md overflow-hidden">
            <div className="bg-[#0A1A2F]" />
            <div className="bg-[#00B8A9]" />
            <div className="bg-[#E8DCC8]" />
            <div className="bg-[#F6F4EF]" />
          </div>
          <span className="text-sm font-semibold text-[#0A1A2F]">
            Pocket <span className="text-[#00B8A9]">Size</span>
          </span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto text-slate-500 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 p-3">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#00B8A9]/10 text-[#00B8A9]"
                    : "text-slate-600 hover:bg-[#F6F4EF] hover:text-[#0A1A2F]"
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full border-t border-[#E8DCC8] p-3">
          <div className="mb-2 flex items-center gap-2 px-3 py-1">
            <Shield size={14} className="text-[#00B8A9]" />
            <span className="text-xs font-medium text-slate-600">{userName}</span>
          </div>
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1">
        <header className="flex h-16 items-center gap-4 border-b border-[#E8DCC8] bg-white px-4 sm:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-md p-2 text-slate-500 hover:bg-[#F6F4EF] lg:hidden"
          >
            <Menu size={20} />
          </button>
          <h1 className="text-sm font-semibold text-[#0A1A2F]">
            Website Admin
          </h1>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden rounded-full bg-[#00B8A9]/10 px-3 py-1 text-xs font-medium text-[#00B8A9] sm:inline-block">
              {roleLabels[userRole]}
            </span>
          </div>
        </header>
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
