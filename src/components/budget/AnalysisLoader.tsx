"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

const steps = [
  "Analyzing market pricing",
  "Checking supplier availability",
  "Evaluating budget fit",
  "Generating procurement options",
];

interface AnalysisLoaderProps {
  onComplete: () => void;
}

export default function AnalysisLoader({ onComplete }: AnalysisLoaderProps) {
  const [currentStep, setCurrentStep] = useState(-1);

  useEffect(() => {
    let stepIndex = 0;
    const interval = setInterval(() => {
      setCurrentStep(stepIndex);
      stepIndex++;
      if (stepIndex >= steps.length) {
        clearInterval(interval);
        setTimeout(onComplete, 600);
      }
    }, 900);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-md py-12"
    >
      <div className="text-center mb-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="mx-auto mb-4 h-10 w-10 rounded-full border-2 border-slate-200 border-t-[#00B8A9]"
        />
        <h3 className="text-lg font-semibold text-[#0B1120]">Pocket Size AI is analyzing</h3>
        <p className="mt-1 text-sm text-slate-500">This takes a few seconds</p>
      </div>

      <div className="space-y-3">
        {steps.map((step, i) => (
          <div
            key={step}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-500 ${
              i <= currentStep
                ? "border-[#00B8A9]/20 bg-[#00B8A9]/5"
                : "border-slate-100 bg-white"
            }`}
          >
            <div
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all duration-500 ${
                i < currentStep
                  ? "bg-[#00B8A9] text-white"
                  : i === currentStep
                  ? "border-2 border-[#00B8A9] bg-white text-[#00B8A9]"
                  : "border-2 border-slate-200 bg-white text-slate-300"
              }`}
            >
              <AnimatePresence>
                {i < currentStep && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    <Check size={12} />
                  </motion.div>
                )}
              </AnimatePresence>
              {i >= currentStep && (
                <span className="text-[10px]">{i + 1}</span>
              )}
            </div>
            <span
              className={`text-sm font-medium transition-colors duration-500 ${
                i <= currentStep ? "text-[#0B1120]" : "text-slate-400"
              }`}
            >
              {step}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
