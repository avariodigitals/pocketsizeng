"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import RequestForm from "@/components/RequestForm";
import { usePageData, getField } from "@/lib/usePageData";

export default function Hero() {
  const page = usePageData("home");
  const f = (key: string) => getField(page, "hero", key);
  const secondaryLink = f("ctaSecondaryLink") || "/how-it-works";

  return (
    <section className="relative overflow-hidden gradient-hero min-h-screen">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-[#00B8A9] blur-[100px]" />
        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#00B8A9] blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#1E293B] blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-start">

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="lg:pt-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300 backdrop-blur-sm">
              <Sparkles size={14} className="text-[#33C9BC]" />
              <span>{f("badge")}</span>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {(() => {
                const text = f("headline") || "Procurement That Starts With Your Budget";
                const idx = text.toLowerCase().lastIndexOf("your budget");
                if (idx === -1) return text;
                return (
                  <>
                    {text.slice(0, idx)}
                    <span className="text-[#00B8A9]">{text.slice(idx, idx + 11)}</span>
                    {text.slice(idx + 11)}
                  </>
                );
              })()}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-300">
              {f("subheadline")}
            </p>
            <div className="mt-10 hidden lg:flex items-center gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#33C9BC]" /> Verified suppliers</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#33C9BC]" /> Delivery coordination</span>
            </div>
            <div className="mt-8 hidden lg:block">
              <Link href={secondaryLink} className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                {f("ctaSecondary")} <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.15 }} className="relative">
            <RequestForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
