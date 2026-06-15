"use client";

import { motion } from "framer-motion";
import BuyerSegments from "@/components/budget/BuyerSegments";

export default function BuiltForSeriousBuyers() {
  return (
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
  );
}
