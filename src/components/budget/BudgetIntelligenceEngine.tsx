"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, ShieldCheck, TrendingUp, Headphones, ArrowRight } from "lucide-react";
import Link from "next/link";
import BudgetInputForm from "./BudgetInputForm";
import AnalysisLoader from "./AnalysisLoader";
import BudgetResults from "./BudgetResults";
import PopularBudgetChecks from "./PopularBudgetChecks";
import BuyerSegments from "./BuyerSegments";
import BudgetProcessTimeline from "./BudgetProcessTimeline";
import { analyzeBudget, type AnalysisResult } from "./mockEngine";

type Stage = "input" | "loading" | "results";

const trustPoints = [
  { icon: Zap, text: "AI-assisted procurement insight" },
  { icon: ShieldCheck, text: "Verified supplier network" },
  { icon: TrendingUp, text: "Budget-first recommendations" },
  { icon: Headphones, text: "Request-to-delivery support" },
];

const whyCards = [
  "Know what your budget can realistically buy",
  "Avoid overpriced suppliers",
  "Compare smarter options",
  "Reduce procurement mistakes",
  "Get delivery support",
  "Keep every request tracked",
];

export default function BudgetIntelligenceEngine() {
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

  const handlePopularCheck = (need: string, budget: string) => {
    setLastInputs({ need, detail: "", budget });
    setStage("loading");
  };

  const reset = () => setStage("input");

  return (
    <>
      {/* === HERO ESTIMATOR === */}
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

      {/* === WHY THIS WORKS === */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">Why This Works Better Than Guessing</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-500">Stop wondering. Start knowing what your budget can buy.</p>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyCards.map((text, i) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-[#F8F9FB] px-5 py-4"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00B8A9]/10">
                  <TrendingUp size={14} className="text-[#00B8A9]" />
                </div>
                <span className="text-sm font-semibold text-[#0B1120]">{text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === TIMELINE === */}
      <section className="py-20 bg-[#F8F9FB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">From Budget Check to Delivery</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-500">Six steps. One seamless experience.</p>
          </motion.div>
          <BudgetProcessTimeline />
        </div>
      </section>

      {/* === POPULAR CHECKS === */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">Popular Budget Checks</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-500">Curious what others are asking? Try these.</p>
          </motion.div>
          <PopularBudgetChecks onCheckClick={handlePopularCheck} />
        </div>
      </section>

      {/* === BUYER SEGMENTS === */}
      <section className="py-20 bg-[#F8F9FB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">Built for Serious Buyers</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-500">Pocket Size serves every type of buyer across Africa.</p>
          </motion.div>
          <BuyerSegments />
        </div>
      </section>

      {/* === FINAL CTA === */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">Stop Guessing. Start Buying Smarter.</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-500">
              Use Pocket Size to understand your budget, compare verified options, and start a procurement request with confidence.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <button
                onClick={() => {
                  const el = document.getElementById("estimator-card");
                  el?.scrollIntoView({ behavior: "smooth", block: "center" });
                  reset();
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1120] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#1E293B]"
              >
                Analyze My Budget <ArrowRight size={16} />
              </button>
              <Link
                href="/request"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-[#0B1120]"
              >
                Start Procurement Request <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
