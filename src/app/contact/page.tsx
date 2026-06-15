"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { usePageData, getField } from "@/lib/usePageData";

export default function ContactPage() {
  const page = usePageData("contact");
  const f = (section: string, key: string) => getField(page, section, key);

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", company: "", need: "", budget: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <section className="relative py-24 gradient-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{f("hero", "heroTitle")}</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">{f("hero", "heroSubtitle")}</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            <AnimatedSection className="lg:col-span-1">
              <div className="space-y-8">
                <div>
                  <h2 className="text-xl font-semibold text-[#0B1120]">{f("info", "infoTitle")}</h2>
                  <p className="mt-2 text-sm text-slate-500">{f("info", "infoSubtitle")}</p>
                </div>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-50"><Mail size={18} className="text-[#00B8A9]" /></div>
                    <div>
                      <p className="text-sm font-medium text-[#0B1120]">{f("info", "emailLabel")}</p>
                      <p className="text-sm text-slate-500">{f("info", "emailValue")}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-50"><Phone size={18} className="text-[#00B8A9]" /></div>
                    <div>
                      <p className="text-sm font-medium text-[#0B1120]">{f("info", "phoneLabel")}</p>
                      <p className="text-sm text-slate-500">{f("info", "phoneValue")}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-50"><MapPin size={18} className="text-[#00B8A9]" /></div>
                    <div>
                      <p className="text-sm font-medium text-[#0B1120]">{f("info", "officeLabel")}</p>
                      <p className="text-sm text-slate-500">{f("info", "officeValue")}</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="lg:col-span-2">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-100 bg-emerald-50/50 p-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100"><CheckCircle2 size={32} className="text-emerald-600" /></div>
                  <h3 className="mt-4 text-xl font-semibold text-emerald-800">{f("form", "successTitle")}</h3>
                  <p className="mt-2 max-w-sm text-sm text-emerald-700">{f("form", "successMessage")}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#0B1120]">{f("form", "fieldName")}</label>
                      <input type="text" name="name" required value={formData.name} onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 px-4 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/20" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#0B1120]">{f("form", "fieldEmail")}</label>
                      <input type="email" name="email" required value={formData.email} onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 px-4 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/20" placeholder="john@company.com" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#0B1120]">{f("form", "fieldCompany")}</label>
                      <input type="text" name="company" value={formData.company} onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 px-4 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/20" placeholder="Acme Inc." />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#0B1120]">{f("form", "fieldNeed")}</label>
                      <input type="text" name="need" required value={formData.need} onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 px-4 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/20" placeholder="25 laptops, office chairs..." />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-sm font-medium text-[#0B1120]">{f("form", "fieldBudget")}</label>
                      <input type="text" name="budget" value={formData.budget} onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 px-4 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/20" placeholder="e.g. 12,000,000" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-sm font-medium text-[#0B1120]">{f("form", "fieldMessage")}</label>
                      <textarea name="message" rows={4} value={formData.message} onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 px-4 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none focus:ring-2 focus:ring-[#00B8A9]/20" placeholder="Any specific requirements, brands, deadlines..." />
                    </div>
                  </div>
                  <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1120] py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#1E293B]">
                    {f("form", "submitButton")}
                    <Send size={16} />
                  </button>
                </form>
              )}
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
