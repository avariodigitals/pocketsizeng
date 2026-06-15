"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Cookie, Settings2, ShieldCheck } from "lucide-react";

const CONSENT_KEY = "ps_cookie_consent";
const CONSENT_CONFIG_KEY = "ps_cookie_config";

export interface CookieConfig {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
}

export function getCookieConsent(): "accepted" | "rejected" | "partial" | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(CONSENT_KEY) as "accepted" | "rejected" | "partial" | null;
}

export function getCookieConfig(): CookieConfig {
  if (typeof window === "undefined") return { essential: true, analytics: false, marketing: false };
  const stored = localStorage.getItem(CONSENT_CONFIG_KEY);
  if (!stored) return { essential: true, analytics: false, marketing: false };
  try { return { essential: true, ...JSON.parse(stored) }; } catch { return { essential: true, analytics: false, marketing: false }; }
}

export function saveCookieConsent(consent: "accepted" | "rejected" | "partial", config?: CookieConfig) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONSENT_KEY, consent);
  if (config) localStorage.setItem(CONSENT_CONFIG_KEY, JSON.stringify(config));
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(() => getCookieConsent() === null);
  const [showSettings, setShowSettings] = useState(false);
  const [config, setConfig] = useState<CookieConfig>(() => getCookieConfig());

  const acceptAll = () => {
    const full = { essential: true, analytics: true, marketing: true };
    saveCookieConsent("accepted", full);
    setConfig(full);
    setVisible(false);
  };

  const rejectAll = () => {
    const minimal = { essential: true, analytics: false, marketing: false };
    saveCookieConsent("rejected", minimal);
    setConfig(minimal);
    setVisible(false);
  };

  const saveCustom = () => {
    const status = config.analytics || config.marketing ? "partial" : "rejected";
    saveCookieConsent(status, config);
    setVisible(false);
    setShowSettings(false);
  };

  const toggle = (key: keyof CookieConfig) => {
    if (key === "essential") return;
    setConfig((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-[100]"
        >
          <div className="mx-auto max-w-5xl px-4 pb-4 sm:px-6">
            <div className="rounded-2xl border border-[#E8DCC8] bg-white/95 p-5 shadow-2xl shadow-black/10 backdrop-blur-xl">
              {!showSettings ? (
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00B8A9]/10">
                      <Cookie size={20} className="text-[#00B8A9]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#0A1A2F]">We value your privacy</h3>
                      <p className="mt-1 max-w-lg text-xs leading-relaxed text-slate-500">
                        We use cookies to enhance your browsing experience, serve personalised content, and analyse our traffic.
                        You can choose which cookies you allow. Read our <a href="/privacy" className="text-[#00B8A9] hover:underline">Privacy Policy</a>.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:shrink-0">
                    <button
                      onClick={() => setShowSettings(true)}
                      className="rounded-lg border border-[#E8DCC8] px-3 py-2 text-xs font-medium text-slate-600 hover:bg-[#F6F4EF] transition-colors"
                    >
                      <Settings2 size={12} className="inline mr-1" /> Customise
                    </button>
                    <button
                      onClick={rejectAll}
                      className="rounded-lg border border-[#E8DCC8] px-3 py-2 text-xs font-medium text-slate-600 hover:bg-[#F6F4EF] transition-colors"
                    >
                      Reject All
                    </button>
                    <button
                      onClick={acceptAll}
                      className="rounded-lg bg-[#00B8A9] px-4 py-2 text-xs font-semibold text-white hover:bg-[#008F83] transition-colors"
                    >
                      <ShieldCheck size={12} className="inline mr-1" /> Accept All
                    </button>
                    <button
                      onClick={() => setVisible(false)}
                      className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100"
                      aria-label="Close"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-[#0A1A2F]">Cookie Preferences</h3>
                    <button onClick={() => setShowSettings(false)} className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100"><X size={16} /></button>
                  </div>
                  <div className="space-y-3">
                    {([
                      { key: "essential", label: "Essential", desc: "Required for the website to function. Cannot be disabled.", locked: true },
                      { key: "analytics", label: "Analytics", desc: "Helps us understand how visitors interact with our website.", locked: false },
                      { key: "marketing", label: "Marketing", desc: "Used to deliver relevant advertisements and measure their effectiveness.", locked: false },
                    ] as { key: keyof CookieConfig; label: string; desc: string; locked: boolean }[]).map((item) => (
                      <div key={item.key} className="flex items-center justify-between rounded-lg border border-[#E8DCC8] bg-[#F6F4EF] p-3">
                        <div>
                          <p className="text-xs font-semibold text-[#0A1A2F]">{item.label}</p>
                          <p className="text-[11px] text-slate-500">{item.desc}</p>
                        </div>
                        <label className="relative inline-flex cursor-pointer items-center">
                          <input
                            type="checkbox"
                            checked={config[item.key]}
                            disabled={item.locked}
                            onChange={() => toggle(item.key)}
                            className="peer sr-only"
                          />
                          <div className={`h-6 w-11 rounded-full transition-colors ${item.locked ? "bg-[#00B8A9]" : config[item.key] ? "bg-[#00B8A9]" : "bg-slate-300"}`} />
                          <div className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${config[item.key] ? "translate-x-5" : "translate-x-0"}`} />
                        </label>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setShowSettings(false)} className="rounded-lg border border-[#E8DCC8] px-4 py-2 text-xs font-medium text-slate-600 hover:bg-[#F6F4EF]">Back</button>
                    <button onClick={saveCustom} className="rounded-lg bg-[#00B8A9] px-4 py-2 text-xs font-semibold text-white hover:bg-[#008F83]">Save Preferences</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
