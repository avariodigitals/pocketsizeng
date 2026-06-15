"use client";

import { Eye, FileText, MousePointerClick, Users } from "lucide-react";

const stats = [
  { label: "Total Page Views", value: "12,450", change: "+8.2%", icon: Eye },
  { label: "Unique Visitors", value: "3,210", change: "+12.4%", icon: Users },
  { label: "Avg. Session", value: "2m 14s", change: "+4.1%", icon: MousePointerClick },
  { label: "Pages Published", value: "9", change: "—", icon: FileText },
];

const recentActivity = [
  { action: "Page updated", item: "Homepage Hero", user: "Admin", time: "2 hours ago" },
  { action: "New request", item: "Laptops — ₦5M", user: "Visitor", time: "3 hours ago" },
  { action: "Content edited", item: "Pricing section", user: "Admin", time: "5 hours ago" },
  { action: "Page published", item: "Supplier Program", user: "Admin", time: "1 day ago" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-[#0A1A2F]">Dashboard</h2>
        <p className="text-sm text-slate-500">Overview of your website performance and activity.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-[#E8DCC8] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">{s.label}</span>
              <s.icon size={16} className="text-[#00B8A9]" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-[#0A1A2F]">{s.value}</p>
            <p className="mt-1 text-xs text-emerald-600">{s.change}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-[#E8DCC8] bg-white p-5 lg:col-span-2">
          <h3 className="text-sm font-semibold text-[#0A1A2F]">Recent Activity</h3>
          <div className="mt-4 divide-y divide-[#E8DCC8]">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-[#0A1A2F]">{a.action}</p>
                  <p className="text-xs text-slate-500">{a.item}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">{a.user}</p>
                  <p className="text-xs text-slate-400">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#E8DCC8] bg-white p-5">
          <h3 className="text-sm font-semibold text-[#0A1A2F]">Quick Links</h3>
          <div className="mt-4 space-y-2">
            {[
              { label: "Edit Homepage", href: "/admin/content" },
              { label: "Manage Pages", href: "/admin/pages" },
              { label: "View Requests", href: "#" },
              { label: "Portal API Docs", href: "#" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block rounded-lg border border-[#E8DCC8] px-4 py-3 text-sm font-medium text-[#0A1A2F] transition-colors hover:bg-[#F6F4EF]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
