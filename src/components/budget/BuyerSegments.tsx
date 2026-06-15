"use client";

import { motion } from "framer-motion";
import { Building2, GraduationCap, Hotel, HeartPulse, HardHat, ShoppingBag, User } from "lucide-react";

const segments = [
  { icon: Building2, label: "SMEs", desc: "Office equipment, furniture, supplies" },
  { icon: GraduationCap, label: "Schools", desc: "Laptops, desks, lab equipment" },
  { icon: Hotel, label: "Hotels", desc: "Room furniture, amenities, linens" },
  { icon: HeartPulse, label: "Healthcare", desc: "Medical devices, diagnostics" },
  { icon: HardHat, label: "Construction", desc: "Materials, tools, safety gear" },
  { icon: ShoppingBag, label: "NGOs", desc: "Program supplies, vehicles, logistics" },
  { icon: User, label: "Individuals", desc: "Personal tech, home appliances" },
];

export default function BuyerSegments() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {segments.map((seg, i) => {
        const Icon = seg.icon;
        return (
          <motion.div
            key={seg.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-[#00B8A9]/30 hover:shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1120]/5">
              <Icon size={18} className="text-[#0B1120]" />
            </div>
            <h4 className="mt-3 text-sm font-semibold text-[#0B1120]">{seg.label}</h4>
            <p className="mt-1 text-xs text-slate-500">{seg.desc}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
