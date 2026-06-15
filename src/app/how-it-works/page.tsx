"use client";

import {
  Search, Wallet, BarChart3, MessageSquare, FileCheck, Truck, Headphones,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { usePageData, getField } from "@/lib/usePageData";

const stepIcons = [Search, Wallet, BarChart3, MessageSquare, FileCheck, Truck, Headphones];

export default function HowItWorksPage() {
  const page = usePageData("how-it-works");
  const f = (section: string, key: string) => getField(page, section, key);

  const steps = [
    { icon: stepIcons[0], title: f("steps", "step1_title"), desc: f("steps", "step1_desc"), detail: f("steps", "step1_detail") },
    { icon: stepIcons[1], title: f("steps", "step2_title"), desc: f("steps", "step2_desc"), detail: f("steps", "step2_detail") },
    { icon: stepIcons[2], title: f("steps", "step3_title"), desc: f("steps", "step3_desc"), detail: f("steps", "step3_detail") },
    { icon: stepIcons[3], title: f("steps", "step4_title"), desc: f("steps", "step4_desc"), detail: f("steps", "step4_detail") },
    { icon: stepIcons[4], title: f("steps", "step5_title"), desc: f("steps", "step5_desc"), detail: f("steps", "step5_detail") },
    { icon: stepIcons[5], title: f("steps", "step6_title"), desc: f("steps", "step6_desc"), detail: f("steps", "step6_detail") },
    { icon: stepIcons[6], title: f("steps", "step7_title"), desc: f("steps", "step7_desc"), detail: f("steps", "step7_detail") },
  ];

  return (
    <div>
      <section className="relative py-24 gradient-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{f("hero", "heroTitle")}</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">{f("hero", "heroSubtitle")}</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {steps.map((step, index) => (
              <AnimatedSection key={step.title} delay={index * 0.06}>
                <div className="flex gap-6">
                  <div className="hidden shrink-0 flex-col items-center sm:flex">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1120]">
                      <step.icon size={20} className="text-[#33C9BC]" />
                    </div>
                    {index < steps.length - 1 && <div className="mt-2 h-full w-px bg-slate-200" />}
                  </div>
                  <div className="pb-8">
                    <div className="flex items-center gap-3 sm:hidden">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1120]">
                        <step.icon size={18} className="text-[#33C9BC]" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#00B8A9]">Step {String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <span className="hidden text-xs font-semibold uppercase tracking-wider text-[#00B8A9] sm:inline">Step {String(index + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 text-xl font-semibold text-[#0B1120]">{step.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-slate-600">{step.desc}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.detail}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
