"use client";

import { motion } from "framer-motion";
import { CircleDot } from "lucide-react";

export interface ProcurementOption {
  id: string;
  productName: string;
  quantity: string;
  specification: string;
  condition?: string;
  budgetFit: "Strong Match" | "Good Match" | "Tight Match";
  availability: "High" | "Medium" | "Low";
}

interface ProcurementOptionCardProps {
  option: ProcurementOption;
  index: number;
  label: string;
}

const fitColors: Record<string, string> = {
  "Strong Match": "text-emerald-700 bg-emerald-50 border-emerald-200",
  "Good Match": "text-[#00B8A9] bg-[#00B8A9]/5 border-[#00B8A9]/20",
  "Tight Match": "text-amber-700 bg-amber-50 border-amber-200",
};

const availColors: Record<string, string> = {
  High: "text-emerald-600",
  Medium: "text-amber-600",
  Low: "text-red-500",
};

export default function ProcurementOptionCard({ option, index, label }: ProcurementOptionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.1 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Top row: label + badge */}
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
          {label}
        </span>
        <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${fitColors[option.budgetFit] || fitColors["Good Match"]}`}>
          {option.budgetFit}
        </span>
      </div>

      {/* Product name */}
      <h4 className="mt-3 text-base font-semibold text-[#0B1120]">{option.productName}</h4>

      {/* Specs as a clean grid row */}
      <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">Quantity</p>
          <p className="mt-0.5 text-sm font-semibold text-[#0B1120]">{option.quantity}</p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">Spec</p>
          <p className="mt-0.5 text-sm font-medium text-[#0B1120]">{option.specification}</p>
        </div>
        {option.condition && (
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">Condition</p>
            <p className="mt-0.5 text-sm font-medium text-[#0B1120]">{option.condition}</p>
          </div>
        )}
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">Availability</p>
          <p className={`mt-0.5 flex items-center gap-1 text-sm font-semibold ${availColors[option.availability] || availColors.Medium}`}>
            <CircleDot size={9} />
            {option.availability}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
