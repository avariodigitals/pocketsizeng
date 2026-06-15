"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, ShieldCheck, TrendingUp, Headphones, ArrowRight } from "lucide-react";
import Link from "next/link";
import BudgetInputForm from "@/components/budget/BudgetInputForm";
import AnalysisLoader from "@/components/budget/AnalysisLoader";
import BudgetResults from "@/components/budget/BudgetResults";
import { analyzeBudget, type AnalysisResult } from "@/components/budget/mockEngine";

type Stage = "input" | "loading" | "results";

const trustPoints = [
  { icon: Zap, text: "AI-assisted procurement insight" },
  { icon: ShieldCheck, text: "Verified supplier network" },
  { icon: TrendingUp, text: "Budget-first recommendations" },
  { icon: Headphones, text: "Request-to-delivery support" },
];

export default function BudgetHero() {
  const [stage, setStage] = useState<Stage>("input");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [lastInputs, setLastInputs] = useState<{ need: string; detail: string; budget: string } | null>(null);

  const onFormSubmit = (data: { need: string; detail: string; budget: string; location: string }) => {
    setLastInputs({ need: data.need, detail: data.detail, budget: data.budget });
    setStage("loading");
  };

  const onLoadingComplete = () => {
    if (lastInputs) {
      const analysis = analyzeBudget(lastInputs.need, lastInputs.detail, lastInputs.budget);
      setResult(analysis);
      setStage("results");
    }
  };

  const reset = () => setStage("input");

  return (
    <section className="relative overflow-hidden bg-[#F8F9FB]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00B8A9]/10 px-3 py-1 text-xs font-semibold text-[#00B8A9] uppercase tracking-wide">
              Budget Intelligence Engine
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#0B1120] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
              Find Out What Your Budget Can Actually Buy
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-500">
              Enter what you need and your budget. Pocket Size instantly estimates realistic buying options, compares outcomes, and shows you the smartest next step.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:max-w-sm">
              {trustPoints.map((pt) => {
                const Icon = pt.icon;
                return (
                  <div key={pt.text} className="flex items-center gap-2 text-sm text-slate-600">
                    <Icon size={16} className="shrink-0 text-[#00B8A9]" />
                    <span>{pt.text}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex items-center gap-4">
              <button
                onClick={() => {
                  const el = document.getElementById("estimator-card");
                  el?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1120] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1E293B]"
              >
                Check My Budget <ArrowRight size={16} />
              </button>
              <Link
                href="/request"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-[#0B1120]"
              >
                Start Procurement Request <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>

          {/* Right — form card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            id="estimator-card"
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
          >
            <AnimatePresence mode="wait">
              {stage === "input" && (
                <motion.div key="input" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                  <BudgetInputForm onSubmit={onFormSubmit} />
                </motion.div>
              )}
              {stage === "loading" && (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                  <AnalysisLoader onComplete={onLoadingComplete} />
                </motion.div>
              )}
              {stage === "results" && result && (
                <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                  <BudgetResults result={result} />
                  <div className="mt-6 text-center">
                    <button onClick={reset} className="text-xs font-medium text-slate-400 hover:text-[#00B8A9] transition-colors">
                      Run another budget check
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
