"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Eye } from "lucide-react";
import ProcurementOptionCard from "./ProcurementOptionCard";
import RecommendationCard from "./RecommendationCard";
import SignupWallModal from "./SignupWallModal";
import type { AnalysisResult } from "./mockEngine";

interface BudgetResultsProps {
  result: AnalysisResult;
}

export default function BudgetResults({ result }: BudgetResultsProps) {
  const [showModal, setShowModal] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="mx-auto max-w-4xl"
    >
      {/* Analysis complete header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8 text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-700">
          <CheckCircle2 size={16} />
          Budget Analysis Complete
        </div>
        <h3 className="mt-4 text-xl font-semibold text-[#0B1120]">Your budget can likely get you:</h3>
      </motion.div>

      {/* Input summary */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mb-8 rounded-2xl border border-slate-200 bg-white p-5"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400">Need</span>
            <p className="mt-1 text-sm font-semibold text-[#0B1120]">{result.need}</p>
          </div>
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400">Budget</span>
            <p className="mt-1 text-sm font-semibold text-[#0B1120]">{result.budget}</p>
          </div>
        </div>
      </motion.div>

      {/* Results label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-4"
      >
        <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Best-Fit Options</h4>
      </motion.div>

      {/* Top 3 option cards */}
      <div className="flex flex-col gap-4">
        {result.options.map((opt, i) => (
          <ProcurementOptionCard
            key={opt.id}
            option={opt}
            index={i}
            label={["1", "2", "3"][i]}
          />
        ))}
      </div>

      {/* Smart recommendation */}
      <div className="mt-6">
        <RecommendationCard
          recommendation={result.recommendation}
          insight={result.insight}
        />
      </div>

      {/* CTA to unlock full comparison */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 text-center"
      >
        <button
          onClick={() => setShowModal(true)}
          className="group inline-flex items-center gap-2.5 rounded-xl bg-[#0B1120] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#1E293B]"
        >
          <Eye size={16} />
          View Full Comparison
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </button>
        <p className="mt-2 text-xs text-slate-400">See supplier names, price breakdowns, and delivery estimates.</p>
      </motion.div>

      {/* Modal */}
      {showModal && <SignupWallModal onClose={() => setShowModal(false)} />}
    </motion.div>
  );
}
