"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Shield, Lock, Eye, EyeOff } from "lucide-react";
import { getAdminUsers, setCurrentUser, roleLabels, type AdminUser } from "@/lib/userData";

export default function AdminLogin() {
  const [email, setEmail] = useState("super@pocketsize.ng");
  const [password, setPassword] = useState("admin123");
  const [accessCode, setAccessCode] = useState("PS2024");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const handle = requestAnimationFrame(() => {
      if (localStorage.getItem("admin_token")) {
        router.replace("/admin/");
      } else {
        setChecking(false);
      }
    });
    return () => cancelAnimationFrame(handle);
  }, [router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (accessCode !== "PS2024") {
      setError("Invalid access code.");
      return;
    }
    const users = getAdminUsers();
    const user = users.find((u: AdminUser) => u.email === email);
    if (user && password === user.password) {
      localStorage.setItem("admin_token", "demo-token");
      setCurrentUser(user);
      router.replace("/admin/");
    } else {
      setError("Invalid email or password.");
    }
  };

  if (checking) return null;

  return (
    <div className="flex min-h-screen">
      {/* Left — brand panel */}
      <div className="relative hidden w-1/2 flex-col justify-between bg-[#0A1A2F] p-12 lg:flex">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-[#00B8A9] blur-[120px]" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#152238] blur-[100px]" />
        </div>

        <div className="relative z-10 flex items-center gap-2.5">
          <div className="grid grid-cols-2 grid-rows-2 h-9 w-9 rounded-lg overflow-hidden">
            <div className="bg-[#0A1A2F]" />
            <div className="bg-[#00B8A9]" />
            <div className="bg-[#E8DCC8]" />
            <div className="bg-[#F6F4EF]" />
          </div>
          <span className="text-xl font-semibold text-white">
            Pocket <span className="text-[#00B8A9]">Size</span>
          </span>
        </div>

        <div className="relative z-10 max-w-sm">
          <h2 className="text-3xl font-bold leading-snug text-white">
            Manage your website with confidence.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Secure admin portal for content, pages, users, and analytics. Access restricted to authorised personnel only.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10">
              <Shield size={18} className="text-[#00B8A9]" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Secure Access</p>
              <p className="text-xs text-slate-500">Encrypted sessions & role-based permissions</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-600">
          &copy; {new Date().getFullYear()} Pocket Size. All rights reserved.
        </div>
      </div>

      {/* Right — form panel */}
      <div className="flex w-full flex-col justify-center bg-[#F6F4EF] px-6 py-12 lg:w-1/2 lg:px-20">
        <div className="mx-auto w-full max-w-md">
          {/* Mobile logo */}
          <div className="mb-10 flex items-center gap-2.5 lg:hidden">
            <div className="grid grid-cols-2 grid-rows-2 h-8 w-8 rounded-lg overflow-hidden">
              <div className="bg-[#0A1A2F]" />
              <div className="bg-[#00B8A9]" />
              <div className="bg-[#E8DCC8]" />
              <div className="bg-[#F6F4EF]" />
            </div>
            <span className="text-lg font-semibold text-[#0A1A2F]">
              Pocket <span className="text-[#00B8A9]">Size</span>
            </span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#0A1A2F]">Welcome back</h1>
            <p className="mt-1 text-sm text-slate-500">Sign in to the Website Management Portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@pocketsize.ng"
                className="mt-2 w-full rounded-xl border border-[#E8DCC8] bg-white px-4 py-3 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/20"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Password
              </label>
              <div className="relative mt-2">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-[#E8DCC8] bg-white px-4 py-3 pr-10 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  tabIndex={-1}
                >
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Access Code
              </label>
              <input
                type="text"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                placeholder="Enter access code"
                className="mt-2 w-full rounded-xl border border-[#E8DCC8] bg-white px-4 py-3 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/20"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-[#E8DCC8] text-[#00B8A9] focus:ring-[#00B8A9]"
                />
                Remember me
              </label>
              <button type="button" className="text-sm font-medium text-[#00B8A9] hover:text-[#008F83]">
                Forgot password?
              </button>
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                <Lock size={16} />
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#00B8A9] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#008F83]"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 rounded-xl border border-[#E8DCC8] bg-white p-4">
            <p className="text-xs font-medium text-slate-500">Demo credentials (password: admin123)</p>
            <div className="mt-2 space-y-1 text-xs text-slate-600">
              {(() => {
                const list = getAdminUsers();
                return list.map((u: AdminUser) => (
                  <button key={u.id} type="button" onClick={() => { setEmail(u.email); setPassword(u.password); }} className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left hover:bg-[#F6F4EF] transition-colors">
                    <span className="font-medium text-[#0A1A2F]">{u.email}</span>
                    <span className="rounded bg-[#00B8A9]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#00B8A9]">{roleLabels[u.role]}</span>
                  </button>
                ));
              })()}
              <p className="pt-1 text-[10px] text-slate-400">Access Code: PS2024</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
