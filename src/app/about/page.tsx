"use client";

import { Target, Users, Zap, Globe } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { usePageData, getField } from "@/lib/usePageData";

const valueIcons = [Target, Users, Zap, Globe];

export default function AboutPage() {
  const page = usePageData("about");
  const f = (section: string, key: string) => getField(page, section, key);

  const missionPoints = [
    { num: "01", title: f("mission", "missionPoint1") },
    { num: "02", title: f("mission", "missionPoint2") },
    { num: "03", title: f("mission", "missionPoint3") },
  ];

  const values = [
    { icon: valueIcons[0], title: f("values", "value1_title"), description: f("values", "value1_desc") },
    { icon: valueIcons[1], title: f("values", "value2_title"), description: f("values", "value2_desc") },
    { icon: valueIcons[2], title: f("values", "value3_title"), description: f("values", "value3_desc") },
    { icon: valueIcons[3], title: f("values", "value4_title"), description: f("values", "value4_desc") },
  ];

  return (
    <div>
      <section className="relative py-24 gradient-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {f("hero", "heroTitle")}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              {f("hero", "heroSubtitle")}
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <AnimatedSection>
              <h2 className="text-3xl font-bold tracking-tight text-[#0B1120]">
                {f("mission", "missionTitle")}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-500">
                {f("mission", "missionBody")}
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-8">
                <div className="space-y-6">
                  {missionPoints.map((p) => (
                    <div key={p.num} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1120]">
                        <span className="text-sm font-bold text-[#33C9BC]">{p.num}</span>
                      </div>
                      <div>
                        <p className="font-semibold text-[#0B1120]">{p.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="py-24 gradient-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#0B1120]">
              {f("values", "valuesTitle")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-500">
              {f("values", "valuesSubtitle")}
            </p>
          </AnimatedSection>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, index) => (
              <AnimatedSection key={v.title} delay={index * 0.08}>
                <div className="h-full rounded-2xl border border-slate-100 bg-white p-6 card-premium card-hover">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1120]">
                    <v.icon size={20} className="text-[#33C9BC]" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#0B1120]">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{v.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
