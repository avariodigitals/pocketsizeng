"use client";

import { motion } from "framer-motion";
import {
  PiggyBank,
  Clock,
  Scale,
  ShieldCheck,
  Truck,
  Route,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { usePageData, getField } from "@/lib/usePageData";

const benefitIcons = [PiggyBank, Clock, Scale, ShieldCheck, Route, Truck];

export default function WhyUse() {
  const page = usePageData("home");
  const f = (key: string) => getField(page, "why-use", key);

  const benefits = [
    { icon: benefitIcons[0], title: f("benefit1_title"), description: f("benefit1_desc") },
    { icon: benefitIcons[1], title: f("benefit2_title"), description: f("benefit2_desc") },
    { icon: benefitIcons[2], title: f("benefit3_title"), description: f("benefit3_desc") },
    { icon: benefitIcons[3], title: f("benefit4_title"), description: f("benefit4_desc") },
    { icon: benefitIcons[4], title: f("benefit5_title"), description: f("benefit5_desc") },
    { icon: benefitIcons[5], title: f("benefit6_title"), description: f("benefit6_desc") },
  ];

  return (
    <section className="relative py-24 gradient-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">
            {f("sectionTitle") || "Why People Use Pocket Size"}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
            {f("sectionSubtitle") || "Built for buyers who want speed, savings, and zero stress."}
          </p>
        </AnimatedSection>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <AnimatedSection key={benefit.title || index} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -3 }}
                className="h-full rounded-2xl border border-slate-100 bg-white p-6 card-premium card-hover"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1120]">
                  <benefit.icon size={20} className="text-[#33C9BC]" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#0B1120]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {benefit.description}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
