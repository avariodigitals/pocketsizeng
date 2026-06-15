"use client";

import { motion } from "framer-motion";
import { Quote, CheckCircle2 } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { usePageData, getField } from "@/lib/usePageData";

export default function Testimonials() {
  const page = usePageData("home");
  const f = (key: string) => getField(page, "testimonials", key);

  const formatN = (n: number) => "₦" + n.toLocaleString("en-NG");

  const caseStudies = [
    {
      client: f("case1_client") || "TechNova Solutions",
      industry: f("case1_industry") || "IT Services",
      problem: f("case1_problem") || "Needed to fully equip a new 30-person office in Lekki before a client audit in one week.",
      items: [
        { name: "HP Workstation Laptops", qty: 30, unit: "units" },
        { name: "Ergonomic Office Chairs", qty: 30, unit: "units" },
        { name: "HP LaserJet Printers", qty: 5, unit: "units" },
        { name: "Filing Cabinets", qty: 10, unit: "units" },
      ],
      timeline: f("case1_timeline") || "5 days",
      budget: Number(f("case1_budget") || "8500000"),
      actualSpent: Number(f("case1_actual") || "7900000"),
      savings: Number(f("case1_savings") || "600000"),
      savingsPercent: Number(f("case1_savingsPct") || "7"),
      wins: [
        "Sourced from 3 verified suppliers instead of 1",
        "Negotiated bulk discount on chairs and laptops",
        "Coordinated same-week delivery to avoid office downtime",
      ],
    },
    {
      client: f("case2_client") || "Greenfield Hospital",
      industry: f("case2_industry") || "Healthcare",
      problem: f("case2_problem") || "Emergency restock of PPE and diagnostic equipment after supply chain disruption.",
      items: [
        { name: "Nitrile Examination Gloves", qty: 5000, unit: "boxes" },
        { name: "Surgical Masks", qty: 2000, unit: "boxes" },
        { name: "Digital Thermometers", qty: 25, unit: "units" },
        { name: "Blood Pressure Monitors", qty: 15, unit: "units" },
      ],
      timeline: f("case2_timeline") || "3 days",
      budget: Number(f("case2_budget") || "3500000"),
      actualSpent: Number(f("case2_actual") || "2980000"),
      savings: Number(f("case2_savings") || "520000"),
      savingsPercent: Number(f("case2_savingsPct") || "15"),
      wins: [
        "Verified NAFDAC-approved suppliers only",
        "Split order across 2 vendors to meet urgency",
        "Quality-checked all items before delivery",
      ],
    },
  ];

  const testimonials = [
    { quote: f("testimonial1_quote"), author: f("testimonial1_author"), role: f("testimonial1_role"), initials: f("testimonial1_initials") },
    { quote: f("testimonial2_quote"), author: f("testimonial2_author"), role: f("testimonial2_role"), initials: f("testimonial2_initials") },
    { quote: f("testimonial3_quote"), author: f("testimonial3_author"), role: f("testimonial3_role"), initials: f("testimonial3_initials") },
  ];

  return (
    <section className="relative py-24 gradient-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">
            {f("sectionTitle") || "What Our Customers Say"}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
            {f("sectionSubtitle") || "Real results from real buyers across Nigeria."}
          </p>
        </AnimatedSection>

        {/* Case studies */}
        <AnimatedSection delay={0.1} className="mt-12">
          <div className="flex items-center justify-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#00B8A9]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[#00B8A9]">
              {f("badgeLabel") || "Real Results"}
            </span>
          </div>
        </AnimatedSection>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {caseStudies.map((cs, idx) => (
            <AnimatedSection key={cs.client} delay={0.15 + idx * 0.1}>
              <div className="rounded-2xl border border-[#E8DCC8] bg-white overflow-hidden card-premium">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-[#E8DCC8] bg-[#F6F4EF] px-6 py-4">
                  <div>
                    <p className="text-sm font-semibold text-[#0A1A2F]">{cs.client}</p>
                    <p className="text-xs text-slate-500">{cs.industry}</p>
                  </div>
                  <span className="rounded-full bg-[#00B8A9]/10 px-3 py-1 text-xs font-medium text-[#00B8A9]">
                    {cs.timeline}
                  </span>
                </div>

                <div className="p-6 space-y-5">
                  {/* Problem */}
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">The Challenge</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">{cs.problem}</p>
                  </div>

                  {/* Items */}
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">What We Sourced</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {cs.items.map((it) => (
                        <span
                          key={it.name}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DCC8] bg-[#F6F4EF] px-2.5 py-1 text-xs text-[#0A1A2F]"
                        >
                          <span className="font-semibold">{it.qty.toLocaleString()}</span> {it.unit} — {it.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Financial breakdown */}
                  <div className="rounded-xl bg-[#0A1A2F] p-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Budget</p>
                        <p className="mt-1 text-sm font-bold text-white">{formatN(cs.budget)}</p>
                      </div>
                      <div className="border-x border-white/10">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Actual Cost</p>
                        <p className="mt-1 text-sm font-bold text-[#33C9BC]">{formatN(cs.actualSpent)}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Saved</p>
                        <p className="mt-1 text-sm font-bold text-emerald-400">{formatN(cs.savings)}</p>
                      </div>
                    </div>
                    {/* Visual bar */}
                    <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="bg-[#33C9BC]"
                        style={{ width: `${(cs.actualSpent / cs.budget) * 100}%` }}
                      />
                      <div
                        className="bg-emerald-400"
                        style={{ width: `${(cs.savings / cs.budget) * 100}%` }}
                      />
                    </div>
                    <div className="mt-1.5 flex justify-between text-[10px] text-slate-400">
                      <span>Spent: {Math.round((cs.actualSpent / cs.budget) * 100)}%</span>
                      <span>Saved: {cs.savingsPercent}%</span>
                    </div>
                  </div>

                  {/* Wins */}
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">How We Did It</p>
                    <ul className="mt-2 space-y-1.5">
                      {cs.wins.map((w, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#00B8A9]" />
                          {w}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, index) => (
            <AnimatedSection key={t.author || index} delay={0.15 + index * 0.1}>
              <motion.div
                whileHover={{ y: -3 }}
                className="h-full rounded-2xl border border-slate-100 bg-white p-6 card-premium card-hover"
              >
                <Quote size={24} className="text-[#00B8A9]/20" />
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {t.quote}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1120] text-xs font-bold text-white">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0B1120]">{t.author}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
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
