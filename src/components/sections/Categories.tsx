"use client";

import { motion } from "framer-motion";
import {
  Laptop,
  Smartphone,
  Printer,
  Hotel,
  HardHat,
  Stethoscope,
  Armchair,
  Tv,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { usePageData, getField } from "@/lib/usePageData";

const categoryIcons = [Laptop, Smartphone, Printer, Hotel, HardHat, Stethoscope, Armchair, Tv];

export default function Categories() {
  const page = usePageData("home");
  const f = (key: string) => getField(page, "categories", key);

  const categories = [
    { icon: categoryIcons[0], label: f("cat1_label"), count: f("cat1_count") },
    { icon: categoryIcons[1], label: f("cat2_label"), count: f("cat2_count") },
    { icon: categoryIcons[2], label: f("cat3_label"), count: f("cat3_count") },
    { icon: categoryIcons[3], label: f("cat4_label"), count: f("cat4_count") },
    { icon: categoryIcons[4], label: f("cat5_label"), count: f("cat5_count") },
    { icon: categoryIcons[5], label: f("cat6_label"), count: f("cat6_count") },
    { icon: categoryIcons[6], label: f("cat7_label"), count: f("cat7_count") },
    { icon: categoryIcons[7], label: f("cat8_label"), count: f("cat8_count") },
  ];

  return (
    <section className="relative py-24 bg-[#0A1A2F]">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-[#00B8A9] blur-[100px]" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#152238] blur-[80px]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {f("sectionTitle") || "Popular Procurement Categories"}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
            {f("sectionSubtitle") || "From tech to building materials, we handle procurement across every major category."}
          </p>
        </AnimatedSection>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, index) => (
            <AnimatedSection key={cat.label || index} delay={index * 0.06}>
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                className="group cursor-pointer rounded-2xl border border-slate-700/50 bg-[#152238]/80 p-5 backdrop-blur-sm transition-colors hover:border-[#00B8A9]/30 hover:bg-[#152238]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0A1A2F] transition-colors group-hover:bg-[#00B8A9]/20">
                    <cat.icon
                      size={22}
                      className="text-[#00B8A9] transition-colors group-hover:text-white"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {cat.label}
                    </h3>
                    <p className="text-xs text-slate-400">{cat.count}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
