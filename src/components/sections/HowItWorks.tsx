"use client";

import { motion } from "framer-motion";
import { Search, Wallet, BarChart3, PackageCheck } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { usePageData, getField } from "@/lib/usePageData";

const stepIcons = [Search, Wallet, BarChart3, PackageCheck];

export default function HowItWorks() {
  const page = usePageData("home");
  const f = (key: string) => getField(page, "how-it-works", key);

  const steps = [
    { icon: stepIcons[0], number: "01", title: f("step1_title"), description: f("step1_desc") },
    { icon: stepIcons[1], number: "02", title: f("step2_title"), description: f("step2_desc") },
    { icon: stepIcons[2], number: "03", title: f("step3_title"), description: f("step3_desc") },
    { icon: stepIcons[3], number: "04", title: f("step4_title"), description: f("step4_desc") },
  ];

  return (
    <section className="relative py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">{f("sectionTitle")}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">{f("sectionSubtitle")}</p>
        </AnimatedSection>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <AnimatedSection key={step.number} delay={index * 0.1}>
              <motion.div whileHover={{ y: -4 }} className="group relative rounded-2xl border border-slate-100 bg-white p-6 card-premium card-hover">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 transition-colors group-hover:bg-[#0B1120]">
                  <step.icon size={22} className="text-slate-600 transition-colors group-hover:text-white" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#00B8A9]">Step {step.number}</p>
                <h3 className="mt-2 text-lg font-semibold text-[#0B1120]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{step.description}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
