"use client";

import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import { usePageData, getField } from "@/lib/usePageData";

export default function PricingPage() {
  const page = usePageData("pricing");
  const f = (section: string, key: string) => getField(page, section, key);

  const plans = [
    {
      name: f("plans", "plan1_name"),
      price: f("plans", "plan1_price"),
      period: f("plans", "plan1_period"),
      description: f("plans", "plan1_desc"),
      features: f("plans", "plan1_features").split(",").map((s) => s.trim()).filter(Boolean),
      cta: f("plans", "plan1_cta"),
      ctaLink: f("plans", "plan1_ctaLink") || "/request",
      highlighted: false,
    },
    {
      name: f("plans", "plan2_name"),
      price: f("plans", "plan2_price"),
      period: f("plans", "plan2_period"),
      description: f("plans", "plan2_desc"),
      features: f("plans", "plan2_features").split(",").map((s) => s.trim()).filter(Boolean),
      cta: f("plans", "plan2_cta"),
      ctaLink: f("plans", "plan2_ctaLink") || "/request?plan=business",
      highlighted: true,
      badge: f("plans", "plan2_badge"),
    },
    {
      name: f("plans", "plan3_name"),
      price: f("plans", "plan3_price"),
      period: f("plans", "plan3_period"),
      description: f("plans", "plan3_desc"),
      features: f("plans", "plan3_features").split(",").map((s) => s.trim()).filter(Boolean),
      cta: f("plans", "plan3_cta"),
      ctaLink: f("plans", "plan3_ctaLink") || "/contact",
      highlighted: false,
    },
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

      <section className="py-24 gradient-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <AnimatedSection key={plan.name} delay={index * 0.1}>
                <div className={`relative h-full rounded-2xl border p-8 ${plan.highlighted ? "border-[#00B8A9]/20 bg-white shadow-lg shadow-orange-500/5" : "border-slate-100 bg-white card-premium"}`}>
                  {plan.highlighted && plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="rounded-full bg-[#00B8A9] px-3 py-1 text-xs font-semibold text-white">{plan.badge}</span>
                    </div>
                  )}
                  <h3 className="text-lg font-semibold text-[#0B1120]">{plan.name}</h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-[#0B1120]">{plan.price}</span>
                    {plan.period && <span className="text-sm text-slate-500">{plan.period}</span>}
                  </div>
                  <p className="mt-2 text-sm text-slate-500">{plan.description}</p>
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#00B8A9]" />
                        <span className="text-sm text-slate-600">{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={plan.ctaLink} className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-colors ${plan.highlighted ? "bg-[#00B8A9] text-white hover:bg-[#008F83]" : "border border-slate-200 text-[#0B1120] hover:bg-slate-50"}`}>
                    {plan.cta}
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
