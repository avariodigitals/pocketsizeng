"use client";

import { motion } from "framer-motion";
import { Lightbulb, TrendingUp } from "lucide-react";

interface RecommendationCardProps {
  recommendation: string;
  insight: string;
}

export default function RecommendationCard({ recommendation, insight }: RecommendationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-2xl border border-[#00B8A9]/20 bg-gradient-to-br from-[#00B8A9]/5 to-white p-6"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00B8A9]/10">
          <Lightbulb size={20} className="text-[#00B8A9]" />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-[#00B8A9] uppercase tracking-wide">
            Pocket Size Recommendation
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[#0B1120]">{recommendation}</p>
          {insight && (
            <div className="mt-3 flex items-start gap-2 rounded-xl bg-white/70 border border-[#00B8A9]/10 px-3 py-2.5">
              <TrendingUp size={14} className="mt-0.5 shrink-0 text-[#00B8A9]" />
              <p className="text-xs leading-relaxed text-slate-600">{insight}</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
