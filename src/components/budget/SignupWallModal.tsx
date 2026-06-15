"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Lock, X, ArrowRight, UserPlus, FileText } from "lucide-react";
import Link from "next/link";

interface SignupWallModalProps {
  onClose: () => void;
}

export default function SignupWallModal({ onClose }: SignupWallModalProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl"
        >
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#0B1120]"
          >
            <X size={18} />
          </button>

          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B1120]">
              <Lock size={24} className="text-white" />
            </div>

            <h3 className="mt-5 text-xl font-semibold text-[#0B1120]">
              Unlock Full Procurement Analysis
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
              Create a free account to view supplier names, price breakdowns, delivery estimates, alternative options, and procurement recommendations.
            </p>

            <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row">
              <Link
                href="/request"
                onClick={onClose}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0B1120] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1E293B]"
              >
                <UserPlus size={16} />
                Create Free Account
              </Link>
              <Link
                href="/request"
                onClick={onClose}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 transition-all hover:border-slate-300 hover:text-[#0B1120]"
              >
                <FileText size={16} />
                Continue as Guest
              </Link>
            </div>

            <div className="mt-6 grid w-full grid-cols-2 gap-x-4 gap-y-2.5 text-left">
              {["Supplier names", "Price breakdowns", "Delivery estimates", "Alternative options", "Procurement recommendations", "Request tracking"].map((item) => (
                <span key={item} className="flex items-center gap-1.5 text-xs text-slate-500">
                  <ArrowRight size={10} className="text-[#00B8A9]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
