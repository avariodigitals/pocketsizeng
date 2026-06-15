"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { getFaqs, type FaqItem } from "@/lib/faqData";

export default function FAQ() {
  const [faqs] = useState<FaqItem[]>(() => getFaqs());
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">Frequently Asked Questions</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-500">Everything you need to know about getting started with Pocket Size.</p>
        </AnimatedSection>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {faqs.map((faq, index) => (
            <AnimatedSection key={index} delay={index * 0.04}>
              <div className="rounded-xl border border-slate-100 bg-white overflow-hidden">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-[#0B1120]">
                    {faq.question}
                  </span>
                  <span className="ml-4 shrink-0">
                    {openIndex === index ? (
                      <Minus size={16} className="text-[#00B8A9]" />
                    ) : (
                      <Plus size={16} className="text-slate-400" />
                    )}
                  </span>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-sm leading-relaxed text-slate-500">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
