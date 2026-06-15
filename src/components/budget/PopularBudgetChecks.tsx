"use client";

import { motion } from "framer-motion";
import { Wallet, ArrowRight } from "lucide-react";

const checks = [
  { label: "What can ₦500k buy for office setup?", need: "Office setup", budget: "500000" },
  { label: "How many laptops can ₦5M buy?", need: "20 laptops", budget: "5000000" },
  { label: "Can ₦2M furnish a small office?", need: "Small office furniture", budget: "2000000" },
  { label: "What can ₦10M buy for hotel supplies?", need: "Hotel room furniture", budget: "10000000" },
  { label: "How many bags of cement fit my budget?", need: "100 bags of cement", budget: "3000000" },
];

interface PopularBudgetChecksProps {
  onCheckClick: (need: string, budget: string) => void;
}

export default function PopularBudgetChecks({ onCheckClick }: PopularBudgetChecksProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {checks.map((check, i) => (
        <motion.button
          key={check.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: i * 0.06 }}
          onClick={() => onCheckClick(check.need, check.budget)}
          className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left transition-all hover:border-[#00B8A9]/30 hover:shadow-md"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00B8A9]/10">
            <Wallet size={18} className="text-[#00B8A9]" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-[#0B1120] group-hover:text-[#00B8A9] transition-colors">{check.label}</p>
          </div>
          <ArrowRight size={14} className="shrink-0 text-slate-300 transition-colors group-hover:text-[#00B8A9]" />
        </motion.button>
      ))}
    </div>
  );
}
