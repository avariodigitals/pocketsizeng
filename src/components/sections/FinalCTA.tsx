"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import { usePageData, getField } from "@/lib/usePageData";

export default function FinalCTA() {
  const page = usePageData("home");
  const f = (key: string) => getField(page, "final-cta", key);
  const link = f("ctaButtonLink") || "/request";

  return (
    <section className="relative py-24 gradient-hero overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-[#00B8A9] blur-[100px]" />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#00B8A9] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <AnimatedSection>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">{f("ctaTitle")}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-300">{f("ctaSubtitle")}</p>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mt-10 inline-block">
            <Link href={link}
              className="inline-flex items-center gap-2 rounded-full bg-[#00B8A9] px-8 py-4 text-base font-semibold text-white transition-all hover:bg-[#008F83] hover:shadow-lg hover:shadow-orange-500/20">
              {f("ctaButton")}
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
