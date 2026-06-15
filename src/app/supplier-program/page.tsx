"use client";

import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import { usePageData, getField } from "@/lib/usePageData";

export default function SupplierProgramPage() {
  const page = usePageData("supplier-program");
  const f = (section: string, key: string) => getField(page, section, key);

  const benefits = [
    f("benefits", "benefit1"), f("benefits", "benefit2"), f("benefits", "benefit3"),
    f("benefits", "benefit4"), f("benefits", "benefit5"), f("benefits", "benefit6"),
  ].filter(Boolean);

  const requirements = [
    f("requirements", "req1"), f("requirements", "req2"), f("requirements", "req3"),
    f("requirements", "req4"), f("requirements", "req5"),
  ].filter(Boolean);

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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <AnimatedSection>
              <h2 className="text-2xl font-bold tracking-tight text-[#0B1120]">{f("benefits", "benefitsTitle")}</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-500">{f("benefits", "benefitsSubtitle")}</p>
              <ul className="mt-8 space-y-4">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#00B8A9]" />
                    <span className="text-sm text-slate-600">{b}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-8">
                <h3 className="text-lg font-semibold text-[#0B1120]">{f("requirements", "reqTitle")}</h3>
                <ul className="mt-6 space-y-4">
                  {requirements.map((r) => (
                    <li key={r} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-slate-400" />
                      <span className="text-sm text-slate-600">{r}</span>
                    </li>
                  ))}
                </ul>
                <Link href={f("requirements", "ctaLink") || "/contact"}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#00B8A9] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#008F83]">
                  {f("requirements", "ctaText")}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
