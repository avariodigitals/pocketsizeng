"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { getSettings, defaultSettings, type HeaderSettings } from "@/lib/settingsData";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [data, setData] = useState<HeaderSettings>(defaultSettings.header);

  useEffect(() => {
    const s = getSettings().header;
    // eslint-disable-next-line
    setData({ ...defaultSettings.header, ...s });
    const handle = setInterval(() => {
      const s = getSettings().header;
      setData({ ...defaultSettings.header, ...s });
    }, 2000);
    return () => clearInterval(handle);
  }, []);

  const navLinks = data.navLinks?.length ? data.navLinks : defaultSettings.header.navLinks;
  const ctaLabel = data.ctaLabel || defaultSettings.header.ctaLabel;
  const ctaHref = data.ctaHref || defaultSettings.header.ctaHref;
  const logoText = data.logoText || defaultSettings.header.logoText;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-slate-100 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          {data.logoImage ? (
            <img src={data.logoImage} alt="Logo" className="h-8 w-8 rounded-lg object-cover border border-[#E8DCC8]/20" />
          ) : (
            <div className="grid grid-cols-2 grid-rows-2 h-8 w-8 rounded-lg overflow-hidden">
              <div className="bg-[#0A1A2F]" />
              <div className="bg-[#00B8A9]" />
              <div className="bg-[#E8DCC8]" />
              <div className="bg-[#F6F4EF]" />
            </div>
          )}
          <span className="text-lg font-semibold tracking-tight text-[#0A1A2F]">
            {logoText.split(" ")[0]} <span className="text-[#00B8A9]">{logoText.split(" ").slice(1).join(" ")}</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0B1120]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={ctaHref}
            className="rounded-full bg-[#00B8A9] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#008F83]"
          >
            {ctaLabel}
          </Link>
        </div>

        <button
          className="rounded-md p-2 text-slate-600 transition-colors md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0B1120]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href={ctaHref}
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-full bg-[#00B8A9] px-5 py-2.5 text-center text-sm font-semibold text-white"
              >
                {ctaLabel}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
