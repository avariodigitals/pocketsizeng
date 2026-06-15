"use client";

import { motion } from "framer-motion";
import { Search, ListChecks, ClipboardCheck, ShieldCheck, ThumbsUp, Truck } from "lucide-react";

const steps = [
  { icon: Search, label: "Check your budget", desc: "Enter need + budget" },
  { icon: ListChecks, label: "Review estimated options", desc: "See what your money can buy" },
  { icon: ClipboardCheck, label: "Create request", desc: "Submit to Pocket Size" },
  { icon: ShieldCheck, label: "We verify suppliers", desc: "Match with verified vendors" },
  { icon: ThumbsUp, label: "Approve best option", desc: "Pick from compared quotes" },
  { icon: Truck, label: "Track procurement & delivery", desc: "End-to-end coordination" },
];

export default function BudgetProcessTimeline() {
  return (
    <div className="relative">
      {/* Desktop connector line */}
      <div className="absolute left-0 right-0 top-[22px] hidden h-px bg-slate-200 lg:block" />

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative text-center"
            >
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border-2 border-slate-200 bg-white text-[#0B1120] transition-colors hover:border-[#00B8A9]">
                <Icon size={18} />
              </div>
              <h4 className="mt-3 text-sm font-semibold text-[#0B1120]">{step.label}</h4>
              <p className="mt-1 text-xs text-slate-500">{step.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
