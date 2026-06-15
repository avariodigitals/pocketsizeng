"use client";

import { motion } from "framer-motion";
import { Shield, ClipboardCheck, MapPin, Layers } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { usePageData, getField } from "@/lib/usePageData";

export default function Trust() {
  const page = usePageData("home");
  const f = (key: string) => getField(page, "trust", key);

  const stats = [
    { icon: Shield, value: f("stat1_value") || "200+", label: f("stat1_label") || "Verified suppliers", description: f("stat1_desc") || "Every supplier is vetted for reliability and quality." },
    { icon: ClipboardCheck, value: f("stat2_value") || "3,500+", label: f("stat2_label") || "Approved requests", description: f("stat2_desc") || "Procurement requests successfully fulfilled." },
    { icon: MapPin, value: f("stat3_value") || "14", label: f("stat3_label") || "States covered", description: f("stat3_desc") || "Delivery coordination across major Nigerian cities." },
    { icon: Layers, value: f("stat4_value") || "8", label: f("stat4_label") || "Procurement categories", description: f("stat4_desc") || "From tech to construction to medical supplies." },
  ];

  return (
    <section className="relative py-24 bg-[#0A1A2F]">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-[#00B8A9] blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-[#152238] blur-[80px]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{f("trustTitle")}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">{f("trustSubtitle")}</p>
        </AnimatedSection>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <AnimatedSection key={stat.label} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -3 }}
                className="group h-full rounded-2xl border border-slate-700/50 bg-[#152238]/80 p-6 text-center backdrop-blur-sm transition-colors hover:border-[#00B8A9]/30 hover:bg-[#152238]"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A1A2F] transition-colors group-hover:bg-[#00B8A9]/20">
                  <stat.icon
                    size={22}
                    className="text-[#00B8A9] transition-colors group-hover:text-white"
                  />
                </div>
                <p className="mt-4 text-3xl font-bold text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-300">
                  {stat.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {stat.description}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
