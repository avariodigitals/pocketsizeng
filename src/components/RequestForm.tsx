"use client";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, Sparkles, CheckCircle2, ChevronLeft, Send,
  Laptop, Smartphone, Printer, Hotel, HardHat, Stethoscope,
  Armchair, Tv, PackageOpen, Building2, Wrench, Eye, EyeOff,
  Lightbulb,
} from "lucide-react";
import { saveAbandonedLead } from "@/lib/formTracking";

interface FormData {
  need: string;
  needOther: string;
  details: string;
  budget: string;
  location: string;
  timeline: string;
  email: string;
  phone: string;
  username: string;
  password: string;
}

const categories = [
  { icon: Laptop, label: "Laptops" },
  { icon: Smartphone, label: "Phones" },
  { icon: Printer, label: "Office Equipment" },
  { icon: Hotel, label: "Hotel Supplies" },
  { icon: HardHat, label: "Construction Materials" },
  { icon: Stethoscope, label: "Medical Supplies" },
  { icon: Armchair, label: "Furniture" },
  { icon: Tv, label: "Electronics" },
  { icon: PackageOpen, label: "Raw Materials" },
  { icon: Building2, label: "Real Estate" },
  { icon: Wrench, label: "Industrial Tools" },
];

const categoryKeywords: Record<string, string[]> = {
  Laptops: ["laptop", "computer", "macbook", "notebook", "pc", "desktop", "monitor", "hp", "dell", "lenovo", "asus"],
  Phones: ["phone", "mobile", "smartphone", "iphone", "samsung", "android", "tablet", "ipad", "nokia", "tecno", "infinix"],
  "Office Equipment": ["printer", "scanner", "photocopier", "fax", "shredder", "projector", "paper", "ink", "toner", "stationery", "stapler"],
  "Hotel Supplies": ["towel", "bed", "sheet", "pillow", "mattress", "blanket", "soap", "shampoo", "toiletries", "linen", "curtain", "slipper", "duvet"],
  "Construction Materials": ["cement", "brick", "block", "wood", "timber", "paint", "roof", "tile", "iron rod", "steel", "sand", "gravel", "plumbing", "pipe", "glass", "aluminum"],
  "Medical Supplies": ["mask", "glove", "syringe", "drug", "medicine", "pharmaceutical", "hospital", "clinic", "equipment", "wheelchair", "bed", "thermometer", "bandage"],
  Furniture: ["chair", "table", "desk", "sofa", "cabinet", "shelf", "wardrobe", "bed", "mattress", "office furniture", "bench", "stool", "drawer"],
  Electronics: ["tv", "television", "radio", "speaker", "camera", "fan", "ac", "air conditioner", "fridge", "refrigerator", "microwave", "iron", "blender", "inverter"],
  "Raw Materials": ["fabric", "cotton", "plastic", "rubber", "metal", "chemical", "oil", "gas", "grain", "food", "leather", "wood", "yarn", "resin"],
  "Real Estate": ["land", "house", "building", "warehouse", "office", "shop", "rent", "lease", "property", "apartment", "store", "factory"],
  "Industrial Tools": ["generator", "drill", "machine", "compressor", "welding", "grinder", "tool", "equipment", "valve", "pump", "conveyor", "mixer", "crane"],
};

const categoryPlaceholders: Record<string, string> = {
  Laptops: "e.g. 25 Dell Latitude laptops for new staff, 16GB RAM, 512GB SSD...",
  Phones: "e.g. 50 Samsung Galaxy A54 smartphones, dual SIM, with cases...",
  "Office Equipment": "e.g. 3 colour laser printers, 10 reams of A4 paper, ink cartridges...",
  "Hotel Supplies": "e.g. 500 white bath towels, 200 bed sheets, 100 pillows, 50 duvets...",
  "Construction Materials": "e.g. 100 bags of Dangote cement, 2 trucks of sharp sand, roofing sheets...",
  "Medical Supplies": "e.g. 1,000 surgical masks, 500 nitrile gloves, 200 syringes, first aid kits...",
  Furniture: "e.g. 30 ergonomic office chairs, 15 meeting tables, 10 filing cabinets...",
  Electronics: "e.g. 10 55-inch smart TVs, 5 standing fans, 3 inverter AC units...",
  "Raw Materials": "e.g. 500 metres of ankara fabric, 200kg of plastic pellets...",
  "Real Estate": "e.g. Warehouse space (500 sqm) in Lagos for 2 years, or land purchase in Abuja...",
  "Industrial Tools": "e.g. 2 Perkins diesel generators (100KVA), 5 welding machines...",
  Other: "Describe exactly what you need in as much detail as possible...",
};

const timelines = ["As soon as possible", "Within 1 week", "Within 2 weeks", "Within 1 month", "Flexible"];
const cities = ["Lagos", "Abuja", "Port Harcourt", "Ibadan", "Kano", "Enugu"];
const budgets = ["500000", "2000000", "5000000", "10000000", "25000000"];

const TOTAL = 10;

function findSuggestedCategory(input: string): string | null {
  const lower = input.toLowerCase();
  let bestMatch: string | null = null;
  let bestScore = 0;
  for (const [cat, keywords] of Object.entries(categoryKeywords)) {
    let score = 0;
    for (const kw of keywords) {
      if (lower.includes(kw)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = cat;
    }
  }
  return bestScore >= 1 ? bestMatch : null;
}

export default function RequestForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isPortalUser] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const [form, setForm] = useState<FormData>({
    need: "", needOther: "", details: "", budget: "", location: "", timeline: "",
    email: "", phone: "", username: "", password: "",
  });

  const suggestedCategory = useMemo(
    () => (form.need === "Other" ? findSuggestedCategory(form.needOther) : null),
    [form.need, form.needOther]
  );

  const setField = (k: keyof FormData, v: string) =>
    setForm((p) => ({ ...p, [k]: v }));

  const canProceed = () => {
    switch (step) {
      case 1: return form.need === "Other" ? form.needOther.trim().length > 2 : form.need !== "";
      case 2: return form.details.trim().length > 2;
      case 3: return form.budget.trim().length > 0;
      case 4: return form.location.trim().length > 2;
      case 5: return form.timeline !== "";
      case 6: return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
      case 7: return form.phone.trim().length >= 10;
      case 8: return isPortalUser || form.username.trim().length >= 3;
      case 9: return isPortalUser || form.password.length >= 6;
      case 10: return true;
      default: return false;
    }
  };

  const savedIdRef = useRef<string | null>(null);

  const captureLead = useCallback(() => {
    if (!form.email || submitted) return;
    const lead = saveAbandonedLead({
      email: form.email,
      phone: form.phone,
      need: form.need === "Other" ? form.needOther : form.need,
      budget: form.budget,
      location: form.location,
      details: form.details,
      stepReached: step,
      totalSteps: TOTAL,
      source: "Request Form",
    });
    savedIdRef.current = lead.id;
  }, [form.email, form.phone, form.need, form.needOther, form.budget, form.location, form.details, step, submitted]);

  useEffect(() => {
    if (!form.email || submitted) return;
    const timer = setInterval(() => captureLead(), 15000);
    const onUnload = () => captureLead();
    window.addEventListener("beforeunload", onUnload);
    return () => { clearInterval(timer); window.removeEventListener("beforeunload", onUnload); };
  }, [captureLead, form.email, submitted]);

  const goNext = () => {
    if (!canProceed()) return;
    captureLead();
    setStep((s) => Math.min(TOTAL, s + 1));
  };
  const goBack = () => setStep((s) => Math.max(1, s - 1));

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const reset = () => {
    setSubmitted(false);
    setStep(1);
    setForm({ need:"",needOther:"",details:"",budget:"",location:"",timeline:"",email:"",phone:"",username:"",password:"" });
  };

  const pct = (step / TOTAL) * 100;

  const titles = [
    "", "What do you need?", "Tell us more", "What is your budget?",
    "Where is your location?", "How soon do you need it?",
    "What is your email address?", "What is your phone number?",
    "Create a username", "Create a password", "Review and submit",
  ];

  const subs = [
    "", "Select a category or describe your own need.",
    "Be specific so we can source the exact items.",
    "Enter the amount you can afford.",
    "We use this to find suppliers who deliver to your area.",
    "This helps us prioritize sourcing.",
    "We will send updates and account details here.",
    "For delivery coordination and urgent updates.",
    "For your Pocket Size account.",
    "Minimum 6 characters.",
    "We have received your request details.",
  ];

  const needLabel = form.need === "Other" ? form.needOther : form.need;
  const placeholder = categoryPlaceholders[form.need] || categoryPlaceholders["Other"];

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#00B8A9] to-[#33C9BC]">
            <Sparkles size={16} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">New Request</p>
            <p className="text-xs text-slate-400">Step {step} of {TOTAL}</p>
          </div>
        </div>
        {step > 1 && !submitted && (
          <button onClick={goBack} className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10 transition-colors">
            <ChevronLeft size={14} /> Back
          </button>
        )}
      </div>

      {!submitted && (
        <div className="h-1 bg-white/5">
          <motion.div className="h-full bg-gradient-to-r from-[#00B8A9] to-[#33C9BC]" initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.4 }} />
        </div>
      )}

      <div className="p-5 sm:p-6 min-h-[480px]">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-12 text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }} className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20">
                <CheckCircle2 size={32} className="text-emerald-400" />
              </motion.div>
              <h3 className="mt-5 text-lg font-semibold text-white">Request Received</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-300">We have received your request. A temporary account has been created.</p>
              <div className="mt-4 rounded-lg bg-white/5 p-3 text-left w-full max-w-sm">
                <p className="text-xs text-slate-400">Account details sent to:</p>
                <p className="mt-1 text-sm font-medium text-white">{form.email}</p>
                <p className="mt-2 text-xs text-slate-400">Your login password has been sent to your email. You can login to track your request, review quotes, and approve suppliers.</p>
              </div>
              <button onClick={reset} className="mt-6 rounded-full bg-white/10 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors">
                Submit Another Request
              </button>
            </motion.div>
          ) : (
            <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
              <h2 className="text-xl font-semibold text-white">{titles[step]}</h2>
              <p className="mt-1 text-base text-slate-400">{subs[step]}</p>

              {/* STEP 1: Category */}
              {step === 1 && (
                <div className="mt-5">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {categories.map((cat, i) => (
                      <motion.button key={cat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                        onClick={() => { setField("need", cat.label); setField("needOther", ""); }}
                        className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-center transition-all ${form.need === cat.label ? "border-[#00B8A9] bg-[#00B8A9]/10" : "border-white/10 bg-white/5 hover:bg-white/10"}`}>
                        <cat.icon size={20} className={form.need === cat.label ? "text-[#33C9BC]" : "text-slate-400"} />
                        <span className={`text-sm font-medium ${form.need === cat.label ? "text-white" : "text-slate-300"}`}>{cat.label}</span>
                      </motion.button>
                    ))}
                  </div>
                  <div className="mt-3">
                    <button onClick={() => setField("need", "Other")}
                      className={`w-full rounded-xl border px-4 py-3 text-base text-left transition-all ${form.need === "Other" ? "border-[#00B8A9] bg-[#00B8A9]/10 text-white" : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"}`}>
                      Something else — describe it below
                    </button>
                    <AnimatePresence>
                      {form.need === "Other" && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                          <input type="text" value={form.needOther} onChange={(e) => setField("needOther", e.target.value)} placeholder="Describe what you need..."
                            className="mt-3 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-[#00B8A9] focus:outline-none focus:ring-1 focus:ring-[#00B8A9]/30" />
                          <AnimatePresence>
                            {suggestedCategory && (
                              <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
                                className="mt-3 flex items-center gap-3 rounded-xl border border-[#00B8A9]/20 bg-[#00B8A9]/5 px-4 py-3">
                                <Lightbulb size={18} className="text-[#33C9BC] shrink-0" />
                                <div className="flex-1">
                                  <p className="text-xs text-slate-400">Did you mean:</p>
                                  <p className="text-sm font-medium text-white">{suggestedCategory}</p>
                                </div>
                                <button onClick={() => { setField("need", suggestedCategory); setField("needOther", ""); }}
                                  className="shrink-0 rounded-lg bg-[#00B8A9]/20 px-3 py-1.5 text-xs font-medium text-[#33C9BC] hover:bg-[#00B8A9]/30 transition-colors">
                                  Select
                                </button>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              )}

              {/* STEP 2: Details */}
              {step === 2 && (
                <div className="mt-5">
                  <div className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/5 px-3 py-2 mb-3">
                    <span className="text-xs text-slate-400">Category:</span>
                    <span className="text-xs font-medium text-[#33C9BC]">{needLabel}</span>
                  </div>
                  <textarea value={form.details} onChange={(e) => setField("details", e.target.value)} placeholder={placeholder} autoFocus rows={4}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-[#00B8A9] focus:outline-none focus:ring-1 focus:ring-[#00B8A9]/30 resize-none" />
                  <p className="mt-2 text-xs text-slate-400">The more specific you are, the faster we can match you with the right suppliers.</p>
                </div>
              )}

              {/* STEP 3: Budget */}
              {step === 3 && (
                <div className="mt-6">
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">₦</span>
                    <input type="text" value={form.budget} onChange={(e) => setField("budget", e.target.value)} placeholder="e.g. 12,000,000" autoFocus
                      className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-10 pr-4 text-xl font-semibold text-white placeholder:text-slate-500 focus:border-[#00B8A9] focus:outline-none focus:ring-1 focus:ring-[#00B8A9]/30" />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button key={b} onClick={() => setField("budget", b)} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 hover:bg-white/10 transition-colors">
                        ₦{Number(b).toLocaleString()}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 4: Location */}
              {step === 4 && (
                <div className="mt-6">
                  <input type="text" value={form.location} onChange={(e) => setField("location", e.target.value)} placeholder="e.g. Lagos, Ikeja" autoFocus
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-base text-white placeholder:text-slate-500 focus:border-[#00B8A9] focus:outline-none focus:ring-1 focus:ring-[#00B8A9]/30" />
                  <div className="mt-4 flex flex-wrap gap-2">
                    {cities.map((c) => (
                      <button key={c} onClick={() => setField("location", c)} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300 hover:bg-white/10 transition-colors">{c}</button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 5: Timeline */}
              {step === 5 && (
                <div className="mt-6 space-y-2">
                  {timelines.map((t) => (
                    <button key={t} onClick={() => setField("timeline", t)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-base transition-all ${form.timeline === t ? "border-[#00B8A9] bg-[#00B8A9]/10 text-white" : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"}`}>
                      <span>{t}</span>
                      {form.timeline === t && <CheckCircle2 size={18} className="text-[#33C9BC]" />}
                    </button>
                  ))}
                </div>
              )}

              {/* STEP 6: Email */}
              {step === 6 && (
                <div className="mt-6">
                  <input type="email" value={form.email} onChange={(e) => setField("email", e.target.value)} placeholder="you@company.com" autoFocus
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-base text-white placeholder:text-slate-500 focus:border-[#00B8A9] focus:outline-none focus:ring-1 focus:ring-[#00B8A9]/30" />
                </div>
              )}

              {/* STEP 7: Phone */}
              {step === 7 && (
                <div className="mt-6">
                  <input type="tel" value={form.phone} onChange={(e) => setField("phone", e.target.value)} placeholder="+234 800 000 0000" autoFocus
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-base text-white placeholder:text-slate-500 focus:border-[#00B8A9] focus:outline-none focus:ring-1 focus:ring-[#00B8A9]/30" />
                </div>
              )}

              {/* STEP 8: Username */}
              {step === 8 && !isPortalUser && (
                <div className="mt-6">
                  <input type="text" value={form.username} onChange={(e) => setField("username", e.target.value)} placeholder="Choose a username" autoFocus
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-base text-white placeholder:text-slate-500 focus:border-[#00B8A9] focus:outline-none focus:ring-1 focus:ring-[#00B8A9]/30" />
                  <p className="mt-2 text-xs text-slate-400">This will be your login ID for the Pocket Size portal.</p>
                </div>
              )}

              {/* STEP 9: Password */}
              {step === 9 && !isPortalUser && (
                <div className="mt-6">
                  <div className="relative">
                    <input type={showPw ? "text" : "password"} value={form.password} onChange={(e) => setField("password", e.target.value)} placeholder="Create a password" autoFocus
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 pr-10 text-base text-white placeholder:text-slate-500 focus:border-[#00B8A9] focus:outline-none focus:ring-1 focus:ring-[#00B8A9]/30" />
                    <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                      {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">Minimum 6 characters. You can change this later in your account.</p>
                </div>
              )}

              {/* STEP 10: Review */}
              {step === 10 && (
                <div className="mt-5 space-y-3">
                  {(
                    [
                      { label: "Need", value: needLabel },
                      { label: "Details", value: form.details },
                      { label: "Budget", value: `₦${Number(form.budget).toLocaleString()}` },
                      { label: "Location", value: form.location },
                      { label: "Timeline", value: form.timeline },
                      { label: "Email", value: form.email },
                      { label: "Phone", value: form.phone },
                      ...(!isPortalUser ? [{ label: "Username", value: form.username }] : []),
                    ] as { label: string; value: string }[]
                  ).map((row) => (
                    <div key={row.label} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/5 px-4 py-2.5">
                      <span className="text-sm text-slate-400">{row.label}</span>
                      <span className="text-base font-medium text-white text-right max-w-[60%] truncate">{row.value}</span>
                    </div>
                  ))}
                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 mt-4">
                    <p className="text-xs text-emerald-300">On submission, your account will be created and a temporary password sent to {form.email}. You can login to track, quote, and approve.</p>
                  </div>
                </div>
              )}

              {/* Action button */}
              <div className="mt-6">
                {step < TOTAL ? (
                  <button onClick={goNext} disabled={!canProceed()}
                    className={`w-full rounded-xl py-3.5 text-base font-semibold flex items-center justify-center gap-2 transition-all ${canProceed() ? "bg-[#00B8A9] text-white hover:bg-[#008F83]" : "bg-white/10 text-slate-500 cursor-not-allowed"}`}>
                    Continue <ArrowRight size={16} />
                  </button>
                ) : (
                  <button onClick={handleSubmit} className="w-full rounded-xl bg-[#00B8A9] py-3.5 text-base font-semibold text-white flex items-center justify-center gap-2 hover:bg-[#008F83] transition-all">
                    <Send size={16} /> Submit Request
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
