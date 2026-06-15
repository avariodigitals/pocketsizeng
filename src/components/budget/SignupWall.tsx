"use client";

import { motion } from "framer-motion";
import { Lock, ArrowRight, UserPlus, FileText } from "lucide-react";
import Link from "next/link";

interface SignupWallProps {
  onGuestContinue?: () => void;
}

export default function SignupWall({ onGuestContinue }: SignupWallProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="relative mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white"
    >
      {/* Blurred content hint behind */}
      <div className="pointer-events-none select-none px-6 py-8 blur-[6px] opacity-40">
        <div className="space-y-4">
          <div className="h-4 w-48 rounded bg-slate-200" />
          <div className="h-3 w-72 rounded bg-slate-200" />
          <div className="h-3 w-60 rounded bg-slate-200" />
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="h-24 rounded-xl bg-slate-200" />
            <div className="h-24 rounded-xl bg-slate-200" />
            <div className="h-24 rounded-xl bg-slate-200" />
          </div>
        </div>
      </div>

      {/* Glass overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm px-6 py-10 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1120]">
          <Lock size={20} className="text-white" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-[#0B1120]">
          Unlock Full Procurement Analysis
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
          Create a free account to view supplier names, price breakdowns, delivery estimates, alternative options, and procurement recommendations.
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/request"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1120] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#1E293B]"
          >
            <UserPlus size={16} />
            Create Free Account
          </Link>
          <button
            onClick={onGuestContinue}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition-all hover:border-slate-300 hover:text-[#0B1120]"
          >
            <FileText size={16} />
            Continue as Guest Request
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-left sm:grid-cols-3">
          {["Supplier names", "Price breakdowns", "Delivery estimates", "Alternative options", "Procurement recommendations", "Request tracking"].map((item) => (
            <span key={item} className="flex items-center gap-1.5 text-xs text-slate-400">
              <ArrowRight size={10} className="text-[#00B8A9]" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
