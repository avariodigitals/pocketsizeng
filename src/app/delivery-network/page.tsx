"use client";

import { MapPin, Truck, Clock, ShieldCheck } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { usePageData, getField, getListField } from "@/lib/usePageData";

const featureIcons = [Truck, Clock, ShieldCheck, MapPin];

export default function DeliveryNetworkPage() {
  const page = usePageData("delivery-network");
  const f = (section: string, key: string) => getField(page, section, key);

  const features = [
    { icon: featureIcons[0], title: f("features", "feat1_title"), description: f("features", "feat1_desc") },
    { icon: featureIcons[1], title: f("features", "feat2_title"), description: f("features", "feat2_desc") },
    { icon: featureIcons[2], title: f("features", "feat3_title"), description: f("features", "feat3_desc") },
    { icon: featureIcons[3], title: f("features", "feat4_title"), description: f("features", "feat4_desc") },
  ];

  const coverage = getListField(page, "coverage", "cities");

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
              <h2 className="text-2xl font-bold tracking-tight text-[#0B1120]">{f("features", "featuresTitle")}</h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {features.map((feat) => (
                  <div key={feat.title} className="rounded-xl border border-slate-100 bg-white p-5 card-premium">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1120]">
                      <feat.icon size={18} className="text-[#33C9BC]" />
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-[#0B1120]">{feat.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">{feat.description}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h2 className="text-2xl font-bold tracking-tight text-[#0B1120]">{f("coverage", "coverageTitle")}</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-500">{f("coverage", "coverageSubtitle")}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {coverage.map((city) => (
                  <span key={city} className="inline-flex items-center rounded-full bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 border border-slate-100">
                    <MapPin size={12} className="mr-1 text-[#00B8A9]" />{city}
                  </span>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
