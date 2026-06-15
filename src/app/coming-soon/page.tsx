"use client";

import { useState, useEffect } from "react";
import { getSettings, addToWaitingList } from "@/lib/settingsData";
import { Rocket, Mail, Bell, User, Phone } from "lucide-react";

export default function ComingSoonPage() {
  const [settings, setSettings] = useState(getSettings());
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState<"buyer" | "supplier">("buyer");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handle = setInterval(() => setSettings(getSettings()), 2000);
    return () => clearInterval(handle);
  }, []);

  if (!settings.launch.enabled) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F4EF]">
        <div className="text-center">
          <Rocket size={48} className="mx-auto mb-4 text-[#00B8A9]" />
          <h1 className="text-2xl font-bold text-[#0A1A2F]">Launch control is off</h1>
          <p className="mt-2 text-slate-500">The coming soon page is disabled in settings.</p>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    addToWaitingList({ name, email, phone, type });
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0A1A2F] px-6 py-12 text-center">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#00B8A9]/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#152238] blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-md">
        <div className="mb-8 flex items-center justify-center gap-2">
          <div className="grid grid-cols-2 grid-rows-2 h-10 w-10 rounded-lg overflow-hidden">
            <div className="bg-white" />
            <div className="bg-[#00B8A9]" />
            <div className="bg-[#E8DCC8]" />
            <div className="bg-[#F6F4EF]" />
          </div>
          <span className="text-xl font-semibold text-white">Pocket <span className="text-[#00B8A9]">Size</span></span>
        </div>

        <h1 className="text-3xl font-bold text-white sm:text-4xl">{settings.launch.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-300">{settings.launch.subtitle}</p>

        {settings.launch.showCountdown && settings.launch.launchDate && (
          <Countdown targetDate={settings.launch.launchDate} />
        )}

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-8 space-y-3 text-left">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full rounded-xl border border-slate-700 bg-white/5 py-3 pl-10 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/20" required />
              </div>
              <div className="relative">
                <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" className="w-full rounded-xl border border-slate-700 bg-white/5 py-3 pl-10 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/20" />
              </div>
            </div>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="w-full rounded-xl border border-slate-700 bg-white/5 py-3 pl-10 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/20" required />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {(["buyer", "supplier"] as const).map((t) => (
                <label key={t} className={`cursor-pointer rounded-xl border px-4 py-3 text-center text-sm font-medium transition-colors ${type === t ? "border-[#00B8A9] bg-[#00B8A9]/20 text-[#00B8A9]" : "border-slate-700 bg-white/5 text-slate-400 hover:border-slate-500"}`}>
                  <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </label>
              ))}
            </div>
            <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#00B8A9] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#008F83]">
              <Bell size={16} /> Join the Waiting List
            </button>
          </form>
        ) : (
          <div className="mt-8 rounded-xl border border-[#00B8A9]/30 bg-[#00B8A9]/10 px-6 py-5">
            <p className="text-sm font-medium text-[#00B8A9]">You are on the list. We will notify you at {email} when we launch.</p>
            <p className="mt-1 text-xs text-slate-400">Name: {name} | Type: {type.charAt(0).toUpperCase() + type.slice(1)}</p>
          </div>
        )}

        <p className="mt-6 text-xs text-slate-500">Notify email: {settings.launch.notifyEmail}</p>
      </div>
    </div>
  );
}

function Countdown({ targetDate }: { targetDate: string }) {
  const [diff, setDiff] = useState(0);
  useEffect(() => {
    const target = new Date(targetDate).getTime();
    const tick = () => setDiff(Math.max(0, target - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  const unit = (label: string, value: number) => (
    <div className="flex flex-col items-center rounded-xl bg-white/5 px-4 py-3">
      <span className="text-xl font-bold text-[#00B8A9]">{String(value).padStart(2, "0")}</span>
      <span className="text-[10px] uppercase tracking-wider text-slate-400">{label}</span>
    </div>
  );

  return (
    <div className="mt-8 flex justify-center gap-3">
      {unit("Days", days)}
      {unit("Hours", hours)}
      {unit("Minutes", minutes)}
      {unit("Seconds", seconds)}
    </div>
  );
}
