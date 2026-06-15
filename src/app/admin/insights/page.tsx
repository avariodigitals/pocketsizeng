"use client";

import { useState, useMemo } from "react";
import {
  Sparkles, Search, Globe, Copy, Wand2,
  BarChart3, TrendingUp, Users, MousePointerClick,
  ExternalLink, BrainCircuit, Clock,
} from "lucide-react";
import { getSettings } from "@/lib/settingsData";

/* ─── Analytics Data (sample — replace with real API) ─── */
const trafficData = [
  { label: "Organic Search", value: 42, color: "#00B8A9" },
  { label: "Direct", value: 23, color: "#0A1A2F" },
  { label: "Social Media", value: 18, color: "#E8DCC8" },
  { label: "Referral", value: 10, color: "#33C9BC" },
  { label: "Email", value: 5, color: "#475569" },
  { label: "Paid Ads", value: 2, color: "#F59E0B" },
];

const topPages = [
  { path: "/", views: 4230, pct: 100 },
  { path: "/pricing", views: 1890, pct: 45 },
  { path: "/how-it-works", views: 1240, pct: 29 },
  { path: "/contact", views: 980, pct: 23 },
  { path: "/blog", views: 760, pct: 18 },
  { path: "/supplier-program", views: 540, pct: 13 },
  { path: "/about", views: 410, pct: 10 },
];

const metrics = [
  { label: "Total Visitors", value: "8,420", change: "+12%", icon: Users },
  { label: "Avg. Time on Site", value: "3m 24s", change: "+8%", icon: Clock },
  { label: "Bounce Rate", value: "34.2%", change: "-4%", icon: MousePointerClick },
  { label: "Organic Traffic", value: "3,536", change: "+18%", icon: TrendingUp },
];

/* ─── Search Intelligence Data ─── */
const searchQueries: Record<string, string[]> = {
  What: [
    "what is pocket size procurement",
    "what is the best procurement platform in Nigeria",
    "what does verified supplier mean",
    "what is the minimum order quantity",
    "what payment methods do you accept",
  ],
  How: [
    "how to reduce procurement costs",
    "how to find verified suppliers in Lagos",
    "how to compare supplier quotes",
    "how to track my order",
    "how to negotiate with suppliers",
    "how to buy hotel supplies in bulk",
  ],
  Why: [
    "why use a procurement platform",
    "why choose pocket size over others",
    "why is supplier verification important",
  ],
  When: [
    "when will my order arrive",
    "when is the best time to buy construction materials",
    "when should I place a bulk order",
  ],
  Where: [
    "where to buy laptops in bulk Lagos",
    "where to find medical suppliers in Nigeria",
    "where does pocket size deliver",
    "where to source construction materials Abuja",
  ],
  Who: [
    "who are the best suppliers in Nigeria",
    "who owns pocket size",
    "who can use the platform",
  ],
  Which: [
    "which procurement software is best",
    "which supplier is most reliable",
    "which payment plan should I choose",
  ],
  Can: [
    "can I get a discount on bulk orders",
    "can I track my delivery in real time",
    "can I cancel my order",
    "can I pay in instalments",
  ],
  Is: [
    "is pocket size free to use",
    "is delivery included in the price",
    "is there a money back guarantee",
  ],
};

const questionColors: Record<string, string> = {
  What: "#00B8A9", How: "#0A1A2F", Why: "#E8DCC8",
  When: "#33C9BC", Where: "#475569", Who: "#F59E0B",
  Which: "#8B5CF6", Can: "#EF4444", Is: "#10B981",
};

const aiAnalysisText = `Based on your search data, here is what AI recommends:

**1. Content Gaps**
"How to reduce procurement costs" and "how to find verified suppliers in Lagos" are your highest-volume queries, yet you only have one blog post covering cost reduction. Create a dedicated "Verified Supplier Directory" landing page.

**2. Geographic Opportunity**
45% of "where" queries mention Lagos, 22% mention Abuja, and 12% mention Port Harcourt. Create city-specific landing pages for each.

**3. Category Expansion**
Construction materials and hotel supplies are heavily searched but underrepresented in your content. Consider industry guides for both.

**4. Conversion Opportunity**
"Can I pay in instalments" and "is pocket size free" are high-intent bottom-funnel questions. Answer these prominently on your pricing and FAQ pages.

**5. AEO / GEO Strategy**
Your "how" queries are perfect for HowTo schema. Your "what is" queries are ideal for featured snippets. Structure content with concise definitions in the first 40 words.`;

/* ─── SEO Ideas (Content Generator context) ─── */
const seoIdeas = [
  {
    title: "How to Reduce Procurement Costs in Nigeria by 30%",
    type: "Blog Post",
    reason: "High search volume for procurement cost reduction. Targets buyers searching for budget-friendly sourcing.",
    keywords: "procurement cost reduction Nigeria, reduce business expenses, supplier negotiation",
    aeo: "Featured snippet: 'Reduce procurement costs by 30% with these 5 strategies'",
    geo: "Target: Lagos, Abuja, Port Harcourt. Language: English. Region: Nigeria.",
  },
  {
    title: "Verified Supplier Networks vs. Open Marketplaces — What's the Difference?",
    type: "Blog Post",
    reason: "Buyers are confused about where to source reliably. This answers a core comparison question.",
    keywords: "verified suppliers Nigeria, B2B procurement platform, trusted suppliers",
    aeo: "FAQ schema: 'What is a verified supplier network?'",
    geo: "Target: Nigeria, Ghana. Business decision-makers.",
  },
  {
    title: "Procurement Budget Calculator Template (Free Download)",
    type: "Resource / Landing Page",
    reason: "Lead magnet opportunity. High intent users searching for budget tools.",
    keywords: "procurement budget template, procurement calculator, budget planning tool",
    aeo: "HowTo schema: 'How to create a procurement budget in 5 steps'",
    geo: "Pan-African. English & French speakers.",
  },
  {
    title: "5 Questions Every Buyer Should Ask Before Choosing a Supplier",
    type: "Blog Post",
    reason: "Informational intent. Builds trust and positions Pocket Size as the expert.",
    keywords: "how to choose a supplier, supplier vetting checklist, procurement best practices",
    aeo: "HowTo schema with numbered steps",
    geo: "Nigeria focus. SME buyers.",
  },
  {
    title: "Hotel Supplies Procurement Guide for Nigerian Hotels & Resorts",
    type: "Industry Guide",
    reason: "Niche but high-value category. Hotels have recurring, bulk procurement needs.",
    keywords: "hotel supplies Nigeria, hotel procurement, bulk hotel amenities",
    aeo: "Featured snippet for 'hotel supplies procurement checklist'",
    geo: "Lagos, Abuja, Calabar tourism corridor.",
  },
  {
    title: "Construction Materials Price Index — Nigeria 2026",
    type: "Data Page / Blog",
    reason: "Evergreen content. Construction companies need current pricing data constantly.",
    keywords: "construction materials prices Nigeria, cement price, steel price, building materials cost",
    aeo: "Table schema for price comparison",
    geo: "Nigeria nationwide. Contractors and developers.",
  },
];

const generatedSamples: Record<string, string> = {
  "procurement costs": `## How to Reduce Procurement Costs by 30% in 2026\n\n**1. Start with Your Budget, Not the Product**\nMost procurement mistakes begin with browsing catalogs. Instead, define what you can afford first. This narrows your search and prevents overspending.\n\n**2. Compare at Least 3 Verified Suppliers**\nDon't settle for the first quote. A verified supplier network gives you competitive options without the risk of working with unknown vendors.\n\n**3. Negotiate Delivery, Not Just Price**\nBulk discounts matter, but delivery coordination can save you hidden logistics costs. Always factor in transport and timeline.\n\n**4. Buy in Strategic Batches**\nConsolidate orders to hit minimum order quantities and unlock better pricing tiers.\n\n**5. Track and Review Every Quarter**\nUse procurement analytics to identify which categories are creeping up in cost. Adjust your supplier mix accordingly.`,
  "supplier vetting": `## 5 Red Flags When Choosing a Supplier\n\n**1. No Physical Address or Registration**\nA legitimate supplier will have a registered business address and tax ID. Ask for it upfront.\n\n**2. Prices Too Good to Be True**\nIf a quote is 40% below market rate, there's usually a quality or delivery catch.\n\n**3. No References from Similar Clients**\nAsk for 2-3 references from businesses in your industry or size range.\n\n**4. Vague Delivery Timelines**\n"Soon" is not a date. Insist on written delivery commitments with penalties for delays.\n\n**5. No Quality Guarantee or Return Policy**\nEvery supplier should stand behind their product. If they won't accept returns on defective items, walk away.`,
  "hotel supplies": `## Complete Hotel Supplies Procurement Checklist for Nigerian Hotels\n\n### Guest Room Essentials\n- White bath towels (500 GSM minimum)\n- Bed linens (cotton percale, 200+ thread count)\n- Pillows (hypoallergenic, standard + king sizes)\n- Duvets and blankets\n- Bathroom amenities (soap, shampoo, lotion)\n- Slippers and robes\n\n### Housekeeping & Operations\n- Cleaning chemicals and disinfectants\n- Laundry detergents and softeners\n- Trash bags and cleaning cloths\n- Vacuum cleaners and floor polishers\n\n### F&B Supplies\n- Crockery, cutlery, and glassware\n- Kitchen utensils and cookware\n- Food storage containers\n\n**Pro Tip:** Order guest room items in bulk quarterly to lock in volume discounts and reduce per-unit costs by 15-25%.`,
};

export default function InsightsPage() {
  const [activeTab, setActiveTab] = useState<"analytics" | "search" | "generator">("analytics");
  const [topic, setTopic] = useState("");
  const [generated, setGenerated] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [queryFilter, setQueryFilter] = useState("");
  const [activeQuestion, setActiveQuestion] = useState<string | "all">("all");

  const scConnected = useMemo(() => {
    if (typeof window === "undefined") return false;
    return !!getSettings().integrations.searchConsoleMeta;
  }, []);

  const filteredQueries = useMemo(() => {
    const entries = activeQuestion === "all"
      ? Object.entries(searchQueries).flatMap(([type, qs]) => qs.map((q) => ({ type, q })))
      : searchQueries[activeQuestion]?.map((q) => ({ type: activeQuestion, q })) || [];
    if (!queryFilter.trim()) return entries;
    const f = queryFilter.toLowerCase();
    return entries.filter((e) => e.q.toLowerCase().includes(f));
  }, [queryFilter, activeQuestion]);

  const generate = () => {
    if (!topic.trim()) return;
    setLoading(true);
    setGenerated("");
    setTimeout(() => {
      const key = Object.keys(generatedSamples).find((k) => topic.toLowerCase().includes(k));
      if (key) setGenerated(generatedSamples[key]);
      else setGenerated(
        `## ${topic.trim()} — A Pocket Size Guide\n\n**Introduction**\nThis guide covers everything you need to know about ${topic.trim().toLowerCase()} for businesses in Africa. Whether you are a buyer, supplier, or procurement manager, these insights will help you make smarter decisions.\n\n**Key Considerations**\n1. Always define your budget before reaching out to suppliers.\n2. Verify supplier credentials and request references.\n3. Compare at least 3 quotes before making a decision.\n4. Factor in delivery timelines and logistics costs.\n5. Negotiate payment terms that protect your cash flow.\n\n**How Pocket Size Can Help**\nOur verified supplier network and budget-first approach take the guesswork out of procurement. Tell us what you need, set your budget, and we handle the rest.\n\n---\n*This content was AI-generated based on your topic. Review and edit before publishing.*`
      );
      setLoading(false);
    }, 1200);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  /* ─── Pie Chart: conic-gradient ─── */
  const pieGradient = trafficData.map((d, i) => {
    const prev = trafficData.slice(0, i).reduce((s, x) => s + x.value, 0);
    return `${d.color} ${prev}% ${prev + d.value}%`;
  }).join(", ");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-[#0A1A2F]">Insights</h2>
        <p className="text-sm text-slate-500">Analytics, search intelligence, and AI-powered content for your growth strategy.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { k: "analytics" as const, l: "Analytics Dashboard", i: BarChart3 },
          { k: "search" as const, l: "Search Intelligence", i: Search },
          { k: "generator" as const, l: "Content Generator", i: Wand2 },
        ].map((t) => (
          <button key={t.k} onClick={() => setActiveTab(t.k)} className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${activeTab === t.k ? "bg-[#00B8A9] text-white" : "border border-[#E8DCC8] bg-white text-slate-600 hover:bg-[#F6F4EF]"}`}>
            <span className="flex items-center gap-2"><t.i size={14} /> {t.l}</span>
          </button>
        ))}
      </div>

      {/* ══════ ANALYTICS DASHBOARD ══════ */}
      {activeTab === "analytics" && (
        <div className="space-y-5">
          {/* Metrics */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-[#E8DCC8] bg-white p-4">
                <div className="flex items-center justify-between">
                  <m.icon size={18} className="text-[#00B8A9]" />
                  <span className={`text-xs font-medium ${m.change.startsWith("+") ? "text-emerald-600" : "text-red-500"}`}>{m.change}</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-[#0A1A2F]">{m.value}</p>
                <p className="text-xs text-slate-500">{m.label}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {/* Traffic Sources Pie */}
            <div className="rounded-xl border border-[#E8DCC8] bg-white p-5">
              <h3 className="text-sm font-semibold text-[#0A1A2F]">Traffic Sources</h3>
              <p className="text-xs text-slate-500">What brought visitors to your website</p>
              <div className="mt-5 flex items-center gap-6">
                <div className="relative h-40 w-40 shrink-0">
                  <div className="h-full w-full rounded-full" style={{ background: `conic-gradient(${pieGradient})` }} />
                  <div className="absolute inset-0 m-auto h-20 w-20 rounded-full bg-white" />
                </div>
                <div className="flex-1 space-y-2">
                  {trafficData.map((d) => (
                    <div key={d.label} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} />
                        <span className="text-slate-600">{d.label}</span>
                      </div>
                      <span className="font-medium text-[#0A1A2F]">{d.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Pages Bar Chart */}
            <div className="rounded-xl border border-[#E8DCC8] bg-white p-5">
              <h3 className="text-sm font-semibold text-[#0A1A2F]">Top Pages</h3>
              <p className="text-xs text-slate-500">Most visited pages this month</p>
              <div className="mt-5 space-y-3">
                {topPages.map((p) => (
                  <div key={p.path}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium text-[#0A1A2F]">{p.path}</span>
                      <span className="text-slate-500">{p.views.toLocaleString()} views</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#F6F4EF]">
                      <div className="h-2 rounded-full bg-[#00B8A9]" style={{ width: `${p.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Search Console Status */}
          <div className="rounded-xl border border-[#E8DCC8] bg-white p-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${scConnected ? "bg-emerald-50" : "bg-amber-50"}`}>
                  <Globe size={20} className={scConnected ? "text-emerald-600" : "text-amber-600"} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0A1A2F]">Google Search Console</h3>
                  <p className="text-xs text-slate-500">{scConnected ? "Connected — data is flowing" : "Not connected — add verification meta tag in Integrations"}</p>
                </div>
              </div>
              <a href="https://search.google.com/search-console" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-[#E8DCC8] px-3 py-2 text-xs font-medium text-slate-600 hover:bg-[#F6F4EF]">
                <ExternalLink size={12} /> Open Console
              </a>
            </div>
          </div>

          {/* AI Analysis */}
          <div className="rounded-xl border border-[#E8DCC8] bg-white p-5">
            <div className="flex items-center gap-2">
              <BrainCircuit size={18} className="text-[#00B8A9]" />
              <h3 className="text-sm font-semibold text-[#0A1A2F]">AI Analysis</h3>
            </div>
            <div className="mt-3 whitespace-pre-wrap text-xs leading-relaxed text-slate-600">{aiAnalysisText}</div>
          </div>
        </div>
      )}

      {/* ══════ SEARCH INTELLIGENCE ══════ */}
      {activeTab === "search" && (
        <div className="space-y-5">
          <div className="rounded-xl border border-[#E8DCC8] bg-white p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#0A1A2F]">What People Are Searching For</h3>
                <p className="text-xs text-slate-500">Real search queries grouped by question type. Build content that answers these.</p>
              </div>
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" value={queryFilter} onChange={(e) => setQueryFilter(e.target.value)} placeholder="Filter queries..." className="w-56 rounded-lg border border-[#E8DCC8] bg-[#F6F4EF] py-2 pl-9 pr-3 text-xs text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none" />
              </div>
            </div>
          </div>

          {/* Question type filter */}
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setActiveQuestion("all")} className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${activeQuestion === "all" ? "bg-[#0A1A2F] text-white" : "border border-[#E8DCC8] bg-white text-slate-600 hover:bg-[#F6F4EF]"}`}>All</button>
            {Object.keys(searchQueries).map((q) => (
              <button key={q} onClick={() => setActiveQuestion(q)} className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${activeQuestion === q ? "text-white" : "border border-[#E8DCC8] bg-white text-slate-600 hover:bg-[#F6F4EF]"}`} style={activeQuestion === q ? { background: questionColors[q] } : undefined}>{q}</button>
            ))}
          </div>

          {/* Query bubbles */}
          <div className="rounded-xl border border-[#E8DCC8] bg-white p-5">
            <div className="flex flex-wrap gap-2">
              {filteredQueries.map((e, i) => (
                <button
                  key={`${e.type}-${i}`}
                  onClick={() => { setTopic(e.q); setActiveTab("generator"); }}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-[#E8DCC8] bg-[#F6F4EF] px-3 py-1.5 text-xs text-slate-600 transition-colors hover:border-[#00B8A9] hover:text-[#00B8A9]"
                  title={`Click to generate content for: ${e.q}`}
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: questionColors[e.type] }} />
                  {e.q}
                  <Sparkles size={10} className="opacity-0 transition-opacity group-hover:opacity-100" />
                </button>
              ))}
              {filteredQueries.length === 0 && (
                <p className="text-sm text-slate-400">No queries match your filter.</p>
              )}
            </div>
          </div>

          {/* "What brought them here" mini cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trafficData.filter((d) => d.value >= 5).map((d) => (
              <div key={d.label} className="rounded-xl border border-[#E8DCC8] bg-white p-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ background: d.color }} />
                  <span className="text-sm font-medium text-[#0A1A2F]">{d.label}</span>
                </div>
                <p className="mt-1 text-2xl font-bold text-[#0A1A2F]">{d.value}%</p>
                <p className="text-[11px] text-slate-500">of total traffic</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══════ CONTENT GENERATOR ══════ */}
      {activeTab === "generator" && (
        <div className="space-y-5">
          <div className="rounded-xl border border-[#E8DCC8] bg-white p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Wand2 size={18} className="text-[#00B8A9]" />
              <h3 className="text-sm font-semibold text-[#0A1A2F]">AI Blog Content Generator</h3>
            </div>
            <p className="text-xs text-slate-500">Enter a topic or product category. AI will generate a blog post draft tailored to African procurement buyers.</p>
            <div className="flex gap-2">
              <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)} onKeyDown={(e) => e.key === "Enter" && generate()} placeholder="e.g. How to buy laptops in bulk for your office..." className="flex-1 rounded-lg border border-[#E8DCC8] bg-white px-4 py-2.5 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none" />
              <button onClick={generate} disabled={loading || !topic.trim()} className="rounded-lg bg-[#00B8A9] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#008F83] disabled:opacity-50">
                {loading ? "Generating..." : "Generate"}
              </button>
            </div>
            {generated && (
              <div className="relative rounded-lg border border-[#E8DCC8] bg-[#F6F4EF] p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">Generated Content</span>
                  <button onClick={copyToClipboard} className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 text-xs font-medium text-[#00B8A9] border border-[#E8DCC8] hover:bg-[#F6F4EF]">
                    <Copy size={12} /> {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <div className="whitespace-pre-wrap text-sm text-[#0A1A2F] leading-relaxed">{generated}</div>
              </div>
            )}
          </div>

          {/* SEO Ideas → Content suggestions */}
          <div className="rounded-xl border border-[#E8DCC8] bg-white p-5">
            <h4 className="text-xs font-semibold text-[#0A1A2F]">Recommended Topics (From Search Intelligence)</h4>
            <div className="mt-3 grid gap-3">
              {seoIdeas.map((idea, i) => (
                <div key={i} className="flex items-start justify-between gap-3 rounded-lg bg-[#F6F4EF] p-3">
                  <div>
                    <span className="inline-flex rounded-full bg-[#00B8A9]/10 px-2 py-0.5 text-[10px] font-medium text-[#00B8A9]">{idea.type}</span>
                    <p className="mt-1 text-xs font-medium text-[#0A1A2F]">{idea.title}</p>
                    <p className="mt-0.5 text-[10px] text-slate-500">{idea.keywords}</p>
                  </div>
                  <button onClick={() => setTopic(idea.title)} className="shrink-0 rounded-lg bg-[#00B8A9]/10 px-2.5 py-1 text-[10px] font-medium text-[#00B8A9] hover:bg-[#00B8A9]/20">
                    <Sparkles size={10} className="inline mr-1" /> Use
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
