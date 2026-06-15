"use client";

import { useState } from "react";
import { Save, ExternalLink } from "lucide-react";
import { getSettings, saveSettings, type IntegrationSettings } from "@/lib/settingsData";

const fields: { key: keyof IntegrationSettings; label: string; placeholder: string; help: string; link?: string }[] = [
  {
    key: "googleAnalyticsId",
    label: "Google Analytics 4",
    placeholder: "G-XXXXXXXXXX",
    help: "Paste your GA4 Measurement ID. Tracks page views, events, and conversions across the site.",
    link: "https://analytics.google.com/",
  },
  {
    key: "microsoftClarityId",
    label: "Microsoft Clarity",
    placeholder: "xxxxxxxxxx",
    help: "Heatmaps, session recordings, and behavioural analytics. Paste your Clarity Project ID.",
    link: "https://clarity.microsoft.com/",
  },
  {
    key: "metaPixelId",
    label: "Meta Pixel (Facebook)",
    placeholder: "XXXXXXXXXXXXXXXX",
    help: "Track conversions and build retargeting audiences from Facebook/Instagram ads.",
    link: "https://business.facebook.com/events_manager/",
  },
  {
    key: "linkedInInsightId",
    label: "LinkedIn Insight Tag",
    placeholder: "XXXXXX",
    help: "Track LinkedIn ad conversions and retarget website visitors on LinkedIn.",
    link: "https://www.linkedin.com/campaignmanager/",
  },
  {
    key: "tikTokPixelId",
    label: "TikTok Pixel",
    placeholder: "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
    help: "Measure TikTok ad performance and build custom audiences.",
    link: "https://ads.tiktok.com/business/en-US/solutions/tiktok-pixel",
  },
  {
    key: "hotjarSiteId",
    label: "Hotjar",
    placeholder: "XXXXXX",
    help: "Heatmaps, feedback polls, and user surveys. Paste your Hotjar Site ID.",
    link: "https://www.hotjar.com/",
  },
  {
    key: "searchConsoleMeta",
    label: "Google Search Console",
    placeholder: "<meta name=\"google-site-verification\" content=\"...\" />",
    help: "Paste the full meta tag Google gives you for site ownership verification.",
    link: "https://search.google.com/search-console",
  },
];

export default function IntegrationsPage() {
  const [data, setData] = useState<IntegrationSettings>(() => getSettings().integrations);
  const [saved, setSaved] = useState(false);

  const update = (key: keyof IntegrationSettings, value: string) => {
    setData((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    const all = getSettings();
    saveSettings({ ...all, integrations: data });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#0A1A2F]">Integrations</h2>
          <p className="text-sm text-slate-500">Connect analytics, tracking, and marketing tools. IDs are injected into the frontend automatically.</p>
        </div>
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 rounded-lg bg-[#00B8A9] px-4 py-2 text-sm font-medium text-white hover:bg-[#008F83] transition-colors"
        >
          <Save size={16} /> {saved ? "Saved" : "Save Changes"}
        </button>
      </div>

      <div className="grid gap-5">
        {fields.map((f) => (
          <div key={f.key} className="rounded-xl border border-[#E8DCC8] bg-white p-5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-[#0A1A2F]">{f.label}</label>
              {f.link && (
                <a href={f.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-[#00B8A9] hover:text-[#008F83]">
                  <ExternalLink size={12} /> Open dashboard
                </a>
              )}
            </div>
            <p className="mt-1 text-xs text-slate-500">{f.help}</p>
            <input
              type="text"
              value={data[f.key]}
              onChange={(e) => update(f.key, e.target.value)}
              placeholder={f.placeholder}
              className="mt-3 w-full rounded-lg border border-[#E8DCC8] px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
