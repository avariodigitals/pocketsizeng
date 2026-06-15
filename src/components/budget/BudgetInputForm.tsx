"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

interface BudgetInputFormProps {
  onSubmit: (data: { need: string; detail: string; budget: string; location: string }) => void;
}

const examples = [
  "20 laptops",
  "50 office chairs",
  "100 bags of cement",
  "Hotel room furniture",
  "Medical equipment",
];

export default function BudgetInputForm({ onSubmit }: BudgetInputFormProps) {
  const [need, setNeed] = useState("");
  const [detail, setDetail] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [activeExample, setActiveExample] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (need.trim() && budget.trim()) {
      onSubmit({ need, detail, budget, location });
    }
  };

  const applyExample = (text: string, idx: number) => {
    setNeed(text);
    setActiveExample(idx);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* What do you need */}
        <div>
          <label className="mb-2.5 block text-sm font-semibold text-[#0B1120]">
            What do you need?
          </label>
          <div className="relative">
            <Sparkles size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={need}
              onChange={(e) => setNeed(e.target.value)}
              placeholder="e.g. 20 laptops, 50 office chairs, 100 bags of cement"
              className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-11 pr-4 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/10 transition-all"
            />
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {examples.map((ex, i) => (
              <button
                key={ex}
                type="button"
                onClick={() => applyExample(ex, i)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  activeExample === i
                    ? "bg-[#00B8A9] text-white"
                    : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-[#0B1120]"
                }`}
              >
                {ex}
              </button>
            ))}
          </div>
        </div>

        {/* Detail / specifics */}
        <div>
          <label className="mb-2.5 block text-sm font-semibold text-[#0B1120]">
            Be more specific <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <textarea
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="Tell us more — brand, size, condition (new/used), quantity, specs..."
            rows={3}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/10 transition-all resize-none"
          />
          <p className="mt-1.5 text-[11px] text-slate-400">More detail = more accurate estimates. We use this to match the right suppliers.</p>
        </div>

        {/* Budget + Location row */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2.5 block text-sm font-semibold text-[#0B1120]">
              Budget (₦)
            </label>
            <input
              type="text"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="e.g. 5,000,000"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/10 transition-all"
            />
          </div>
          <div>
            <label className="mb-2.5 block text-sm font-semibold text-[#0B1120]">
              Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Lagos, Abuja, Port Harcourt"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/10 transition-all"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!need.trim() || !budget.trim()}
          className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#0B1120] py-4 text-sm font-semibold text-white transition-all hover:bg-[#1E293B] disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Check My Budget
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </button>
      </form>
    </motion.div>
  );
}
