"use client";

import { useState, useMemo, useCallback } from "react";
import {
  Globe, ChevronDown, ChevronRight, Plus, Save, Trash2, RefreshCw,
  Search, Eye, FileText, LayoutTemplate, MapPin, Bot, Sparkles,
} from "lucide-react";
import {
  getPages, savePages, deletePage, addSection, deleteSection, getPageDiff, applyPageDiff,
  type PageData, type PageSection, type PageContentField, type PageSEO, type PageGEO, type PageGEOFields, type PageAIO, type PageAEO, type DiffItem,
} from "@/lib/pageData";

type TabKey = "content" | "seo" | "geo" | "aio" | "aeo";

const tabs: { key: TabKey; label: string; icon: typeof FileText }[] = [
  { key: "content", label: "Content", icon: FileText },
  { key: "seo", label: "SEO", icon: Search },
  { key: "geo", label: "GEO", icon: MapPin },
  { key: "aio", label: "AIO", icon: Bot },
  { key: "aeo", label: "AEO", icon: Sparkles },
];

const emptySeo: PageSEO = { title: "", description: "", keywords: "", ogImage: "", canonical: "" };
const emptyGeo: PageGEO = { region: "", placename: "", position: "", language: "en", targetCountry: "" };
const emptyGeoOpt: PageGEOFields = { entityName: "", authoritySignals: "", citationContent: "", topicalAuthority: "", brandMentions: "" };
const emptyAio: PageAIO = { aiTitle: "", aiDescription: "", structuredData: "" };
const emptyAeo: PageAEO = { featuredSnippet: "", faqSchema: [], howToSchema: [], entityMentions: "", expertContent: "" };

export default function AdminPages() {
  const [pages, setPages] = useState<PageData[]>(() => getPages());
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>("content");
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [newPage, setNewPage] = useState<{
    title: string; slug: string; path: string; status: "published" | "draft";
  }>({ title: "", slug: "", path: "", status: "draft" });

  const [diffModalOpen, setDiffModalOpen] = useState(false);
  const [diffItems, setDiffItems] = useState<DiffItem[]>([]);
  const [selectedDiffIds, setSelectedDiffIds] = useState<Set<string>>(new Set());

  const expandedPage = useMemo(() => pages.find((p) => p.id === expandedId) ?? null, [pages, expandedId]);

  const filteredPages = useMemo(() => {
    if (!searchQuery.trim()) return pages;
    const q = searchQuery.toLowerCase();
    return pages.filter((p) => p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q) || p.path.toLowerCase().includes(q));
  }, [pages, searchQuery]);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
    setActiveTab("content");
  };

  const updateField = useCallback((id: string, section: "seo" | "geo" | "aio" | "geoOptimisation" | "aeo", key: string, value: string) => {
    setPages((prev) => {
      const updated = prev.map((p) => {
        if (p.id !== id) return p;
        return { ...p, [section]: { ...p[section], [key]: value }, updatedAt: new Date().toISOString().split("T")[0] };
      });
      savePages(updated);
      return updated;
    });
  }, []);

  const updateSectionField = useCallback((id: string, sectionKey: string, fieldKey: string, value: string) => {
    setPages((prev) => {
      const updated = prev.map((p: PageData) => {
        if (p.id !== id) return p;
        return {
          ...p,
          sections: p.sections.map((s: PageSection) => s.key === sectionKey ? { ...s, fields: s.fields.map((f: PageContentField) => f.key === fieldKey ? { ...f, value } : f) } : s),
          updatedAt: new Date().toISOString().split("T")[0],
        };
      });
      savePages(updated);
      return updated;
    });
  }, []);

  const updateGeoOpt = useCallback((id: string, key: string, value: string) => {
    setPages((prev) => {
      const updated = prev.map((p) => p.id === id ? { ...p, geoOptimisation: { ...p.geoOptimisation, [key]: value }, updatedAt: new Date().toISOString().split("T")[0] } : p);
      savePages(updated); return updated;
    });
  }, []);

  const updateAeo = useCallback((id: string, key: string, value: string) => {
    setPages((prev) => {
      const updated = prev.map((p) => p.id === id ? { ...p, aeo: { ...p.aeo, [key]: value }, updatedAt: new Date().toISOString().split("T")[0] } : p);
      savePages(updated); return updated;
    });
  }, []);

  const updateAeoArray = useCallback((id: string, key: "faqSchema" | "howToSchema", index: number, field: "question" | "answer" | "name" | "text", value: string) => {
    setPages((prev) => {
      const updated = prev.map((p) => {
        if (p.id !== id) return p;
        const arr = [...p.aeo[key]];
        arr[index] = { ...arr[index], [field]: value };
        return { ...p, aeo: { ...p.aeo, [key]: arr }, updatedAt: new Date().toISOString().split("T")[0] };
      });
      savePages(updated); return updated;
    });
  }, []);

  const addAeoItem = useCallback((id: string, key: "faqSchema" | "howToSchema") => {
    setPages((prev) => {
      const updated = prev.map((p) => {
        if (p.id !== id) return p;
        const newItem = key === "faqSchema" ? { question: "", answer: "" } : { name: "", text: "" };
        return { ...p, aeo: { ...p.aeo, [key]: [...p.aeo[key], newItem] }, updatedAt: new Date().toISOString().split("T")[0] };
      });
      savePages(updated); return updated;
    });
  }, []);

  const removeAeoItem = useCallback((id: string, key: "faqSchema" | "howToSchema", index: number) => {
    setPages((prev) => {
      const updated = prev.map((p) => {
        if (p.id !== id) return p;
        return { ...p, aeo: { ...p.aeo, [key]: p.aeo[key].filter((_: unknown, i: number) => i !== index) }, updatedAt: new Date().toISOString().split("T")[0] };
      });
      savePages(updated); return updated;
    });
  }, []);

  const toggleStatus = (id: string) => {
    setPages((prev) => {
      const updated = prev.map((p) => {
        if (p.id !== id) return p;
        const nextStatus: "published" | "draft" = p.status === "published" ? "draft" : "published";
        return { ...p, status: nextStatus, updatedAt: new Date().toISOString().split("T")[0] };
      });
      savePages(updated);
      return updated;
    });
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this page?")) return;
    const updated = deletePage(pages, id);
    setPages(updated);
    if (expandedId === id) setExpandedId(null);
  };

  const handleCreate = () => {
    if (!newPage.title || !newPage.slug) return;
    const path = newPage.path || `/${newPage.slug}`;
    const page: PageData = {
      id: `page_${Date.now()}`,
      title: newPage.title,
      slug: newPage.slug,
      path,
      status: newPage.status,
      views: 0,
      sections: [{ key: "default", label: "Default Section", fields: [{ key: "heading", label: "Heading", value: "", type: "text" }] }],
      seo: { ...emptySeo },
      geo: { ...emptyGeo },
      geoOptimisation: { ...emptyGeoOpt },
      aio: { ...emptyAio },
      aeo: { ...emptyAeo },
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    };
    const updated = [...pages, page];
    savePages(updated);
    setPages(updated);
    setShowForm(false);
    setNewPage({ title: "", slug: "", path: "", status: "draft" });
  };

  const handleRefresh = () => {
    const diff = getPageDiff(pages);
    if (diff.length === 0) {
      alert("No new pages or sections to pull. Everything is up to date.");
      return;
    }
    setDiffItems(diff);
    setSelectedDiffIds(new Set(diff.map((d) => d.id)));
    setDiffModalOpen(true);
  };

  const handleApplyDiff = () => {
    const updated = applyPageDiff(pages, Array.from(selectedDiffIds));
    setPages(updated);
    setDiffModalOpen(false);
    setDiffItems([]);
    setSelectedDiffIds(new Set());
  };

  const toggleDiffId = (id: string) => {
    setSelectedDiffIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAllDiff = () => setSelectedDiffIds(new Set(diffItems.map((d) => d.id)));
  const deselectAllDiff = () => setSelectedDiffIds(new Set());

  const handleDeleteSection = (pageId: string, sectionKey: string) => {
    if (!confirm("Delete this section?")) return;
    const updated = deleteSection(pages, pageId, sectionKey);
    setPages(updated);
  };

  const handleAddSection = (pageId: string) => {
    const label = prompt("New section label (e.g., 'Features Section')");
    if (!label) return;
    const key = label.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
    const section: PageSection = {
      key: `${key}_${Date.now()}`,
      label,
      fields: [{ key: "heading", label: "Heading", value: "", type: "text" }],
    };
    const updated = addSection(pages, pageId, section);
    setPages(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#0A1A2F]">Pages</h2>
          <p className="text-sm text-slate-500">Manage all public-facing website pages, content, and metadata.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search pages..." className="w-56 rounded-lg border border-[#E8DCC8] bg-white py-2 pl-9 pr-3 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none" />
          </div>
          <button onClick={handleRefresh} className="inline-flex items-center gap-2 rounded-lg border border-[#E8DCC8] bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-[#F6F4EF] hover:text-[#00B8A9] transition-colors" title="Pull new pages and sections from defaults"><RefreshCw size={16} /> Pull New</button>
          <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 rounded-lg bg-[#00B8A9] px-4 py-2 text-sm font-medium text-white hover:bg-[#008F83] transition-colors"><Plus size={16} /> Create Page</button>
        </div>
      </div>

      {/* Create form */}
      {showForm && (
        <div className="rounded-xl border border-[#E8DCC8] bg-white p-5 space-y-4">
          <h3 className="text-sm font-semibold text-[#0A1A2F]">New Page</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs font-medium text-slate-600">Title</label>
              <input type="text" value={newPage.title} onChange={(e) => setNewPage({ ...newPage, title: e.target.value })} className="mt-1 w-full rounded-lg border border-[#E8DCC8] px-3 py-2 text-sm text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Slug</label>
              <input type="text" value={newPage.slug} onChange={(e) => setNewPage({ ...newPage, slug: e.target.value })} placeholder="about-us" className="mt-1 w-full rounded-lg border border-[#E8DCC8] px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Path</label>
              <input type="text" value={newPage.path} onChange={(e) => setNewPage({ ...newPage, path: e.target.value })} placeholder="/about-us (auto)" className="mt-1 w-full rounded-lg border border-[#E8DCC8] px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Status</label>
              <select value={newPage.status} onChange={(e) => setNewPage({ ...newPage, status: e.target.value as "published" | "draft" })} className="mt-1 w-full rounded-lg border border-[#E8DCC8] px-3 py-2 text-sm text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none bg-white">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button onClick={() => setShowForm(false)} className="rounded-lg border border-[#E8DCC8] px-4 py-2 text-sm font-medium text-slate-600 hover:bg-[#F6F4EF] transition-colors">Cancel</button>
            <button onClick={handleCreate} className="rounded-lg bg-[#00B8A9] px-4 py-2 text-sm font-medium text-white hover:bg-[#008F83] transition-colors">Create Page</button>
          </div>
        </div>
      )}

      {/* Page cards */}
      <div className="grid gap-4">
        {filteredPages.map((page) => {
          const isOpen = expandedId === page.id;
          return (
            <div key={page.id} className={`rounded-xl border bg-white overflow-hidden transition-shadow ${isOpen ? "border-[#00B8A9] shadow-sm ring-1 ring-[#00B8A9]/10" : "border-[#E8DCC8]"}`}>
              {/* Card header */}
              <div
                onClick={() => toggle(page.id)}
                className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left hover:bg-[#F6F4EF]/30 transition-colors"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F6F4EF]">
                  <LayoutTemplate size={18} className="text-[#00B8A9]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-[#0A1A2F]">{page.title}</span>
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${page.status === "published" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                      {page.status}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-3 text-xs text-slate-500">
                    <span>{page.path}</span>
                    <span className="flex items-center gap-1"><Eye size={12} /> {page.views.toLocaleString()}</span>
                    <span>Updated {page.updatedAt}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a href={page.path} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="rounded-md p-1.5 text-slate-400 hover:bg-[#F6F4EF] hover:text-[#00B8A9]" title="View">
                    <Globe size={16} />
                  </a>
                  <button onClick={(e) => { e.stopPropagation(); toggleStatus(page.id); }} className="rounded-md p-1.5 text-slate-400 hover:bg-[#F6F4EF] hover:text-[#00B8A9]" title="Toggle status">
                    <Sparkles size={16} />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); handleDelete(page.id); }} className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500" title="Delete">
                    <Trash2 size={16} />
                  </button>
                  {isOpen ? <ChevronDown size={18} className="text-slate-400" /> : <ChevronRight size={18} className="text-slate-400" />}
                </div>
              </div>

              {/* Expanded editor */}
              {isOpen && expandedPage && (
                <div className="border-t border-[#E8DCC8]">
                  {/* Tabs */}
                  <div className="flex gap-1 border-b border-[#E8DCC8] bg-[#F6F4EF]/50 px-5">
                    {tabs.map((t) => (
                      <button
                        key={t.key}
                        onClick={() => setActiveTab(t.key)}
                        className={`flex items-center gap-1.5 border-b-2 px-4 py-3 text-xs font-medium transition-colors ${
                          activeTab === t.key ? "border-[#00B8A9] text-[#00B8A9]" : "border-transparent text-slate-500 hover:text-[#0A1A2F]"
                        }`}
                      >
                        <t.icon size={14} /> {t.label}
                      </button>
                    ))}
                  </div>

                  {/* Tab content */}
                  <div className="p-5 space-y-4">
                    {activeTab === "content" && (
                      <div className="space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div><label className="block text-xs font-medium text-slate-600">Page Title</label><input type="text" value={expandedPage.title} onChange={(e) => { const v = e.target.value; setPages((prev) => { const u = prev.map((p) => p.id === page.id ? { ...p, title: v, updatedAt: new Date().toISOString().split("T")[0] } : p); savePages(u); return u; }); }} className="mt-1 w-full rounded-lg border border-[#E8DCC8] px-3 py-2 text-sm text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" /></div>
                          <div><label className="block text-xs font-medium text-slate-600">Slug</label><input type="text" value={expandedPage.slug} onChange={(e) => { const v = e.target.value; setPages((prev) => { const u = prev.map((p) => p.id === page.id ? { ...p, slug: v, updatedAt: new Date().toISOString().split("T")[0] } : p); savePages(u); return u; }); }} className="mt-1 w-full rounded-lg border border-[#E8DCC8] px-3 py-2 text-sm text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" /></div>
                        </div>
                        <div className="space-y-3">
                          {expandedPage.sections.map((section: PageSection) => (
                            <div key={section.key} className="rounded-lg border border-[#E8DCC8] bg-[#F6F4EF]/30 p-4">
                              <div className="mb-3 flex items-center justify-between">
                                <span className="text-xs font-semibold uppercase tracking-wider text-[#00B8A9]">{section.label}</span>
                                <button
                                  onClick={() => handleDeleteSection(page.id, section.key)}
                                  className="rounded-md p-1 text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                                  title="Delete section"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                              <div className="space-y-3">
                                {section.fields.map((field: PageContentField) => (
                                  <div key={field.key}>
                                    <label className="block text-xs font-medium text-slate-600">{field.label}</label>
                                    {field.type === "textarea" || field.type === "list" ? (
                                      <textarea value={field.value} onChange={(e) => updateSectionField(page.id, section.key, field.key, e.target.value)} rows={field.type === "list" ? 2 : 3} placeholder={field.type === "list" ? "Comma-separated values" : ""} className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none resize-none" />
                                    ) : (
                                      <input type="text" value={field.value} onChange={(e) => updateSectionField(page.id, section.key, field.key, e.target.value)} className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none" />
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                          <button
                            onClick={() => handleAddSection(page.id)}
                            className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#E8DCC8] bg-white py-3 text-sm font-medium text-slate-500 hover:border-[#00B8A9] hover:text-[#00B8A9] transition-colors"
                          >
                            <Plus size={16} /> Add Section
                          </button>
                        </div>
                      </div>
                    )}

                    {activeTab === "seo" && (
                      <div className="space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                          {[
                            { key: "title", label: "SEO Title", placeholder: "Page title for search engines" },
                            { key: "canonical", label: "Canonical URL", placeholder: "https://pocketsize.ng/page" },
                          ].map((f) => (
                            <div key={f.key}>
                              <label className="block text-xs font-medium text-slate-600">{f.label}</label>
                              <input
                                type="text"
                                value={(expandedPage.seo as unknown as Record<string, string>)[f.key]}
                                onChange={(e) => updateField(page.id, "seo", f.key, e.target.value)}
                                placeholder={f.placeholder}
                                className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none"
                              />
                            </div>
                          ))}
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-600">Meta Description</label>
                          <textarea
                            value={expandedPage.seo.description}
                            onChange={(e) => updateField(page.id, "seo", "description", e.target.value)}
                            rows={3}
                            placeholder="Brief description shown in search results"
                            className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none resize-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-600">Keywords (comma separated)</label>
                          <input
                            type="text"
                            value={expandedPage.seo.keywords}
                            onChange={(e) => updateField(page.id, "seo", "keywords", e.target.value)}
                            placeholder="procurement, suppliers, nigeria, b2b"
                            className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-600">Open Graph Image URL</label>
                          <input
                            type="text"
                            value={expandedPage.seo.ogImage}
                            onChange={(e) => updateField(page.id, "seo", "ogImage", e.target.value)}
                            placeholder="https://pocketsize.ng/og-image.jpg"
                            className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none"
                          />
                        </div>
                      </div>
                    )}

                    {activeTab === "geo" && (
                      <div className="space-y-4">
                        {[
                          { key: "region", label: "Region Code", placeholder: "NG, GH, KE..." },
                          { key: "placename", label: "Place Name", placeholder: "Lagos, Nigeria" },
                          { key: "position", label: "Geo Position (lat;long)", placeholder: "6.5244;3.3792" },
                        ].map((f) => (
                          <div key={f.key}>
                            <label className="block text-xs font-medium text-slate-600">{f.label}</label>
                            <input
                              type="text"
                              value={(expandedPage.geo as unknown as Record<string, string>)[f.key]}
                              onChange={(e) => updateField(page.id, "geo", f.key, e.target.value)}
                              placeholder={f.placeholder}
                              className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none"
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === "aio" && (
                      <div className="space-y-4">
                        <div><label className="block text-xs font-medium text-slate-600">AI-Optimised Title</label><input type="text" value={expandedPage.aio.aiTitle} onChange={(e) => updateField(page.id, "aio", "aiTitle", e.target.value)} placeholder="Title optimised for AI search engines" className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none" /></div>
                        <div><label className="block text-xs font-medium text-slate-600">AI-Optimised Description</label><textarea value={expandedPage.aio.aiDescription} onChange={(e) => updateField(page.id, "aio", "aiDescription", e.target.value)} rows={3} placeholder="Description optimised for AI search and summarisation" className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none resize-none" /></div>
                        <div><label className="block text-xs font-medium text-slate-600">Structured Data (JSON-LD)</label><textarea value={expandedPage.aio.structuredData} onChange={(e) => updateField(page.id, "aio", "structuredData", e.target.value)} rows={5} placeholder='<script type="application/ld+json">{"@context":"https://schema.org"...}</script>' className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm font-mono text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none resize-none" /></div>
                      </div>
                    )}

                    {activeTab === "geo" && (
                      <div className="space-y-4">
                        {[{ k: "region", l: "Region Code", ph: "NG, GH, KE..." }, { k: "placename", l: "Place Name", ph: "Lagos, Nigeria" }, { k: "position", l: "Geo Position (lat;long)", ph: "6.5244;3.3792" }, { k: "language", l: "Language", ph: "en" }, { k: "targetCountry", l: "Target Country", ph: "Nigeria" }].map((f) => (
                          <div key={f.k}><label className="block text-xs font-medium text-slate-600">{f.l}</label><input type="text" value={(expandedPage.geo as unknown as Record<string, string>)[f.k]} onChange={(e) => updateField(page.id, "geo", f.k, e.target.value)} placeholder={f.ph} className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none" /></div>
                        ))}
                        <div className="border-t border-[#E8DCC8] pt-4 mt-4">
                          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#00B8A9]">GEO Optimisation</div>
                          {[{ k: "entityName", l: "Entity Name", ph: "Pocket Size" }, { k: "authoritySignals", l: "Authority Signals", ph: "Verified supplier network..." }, { k: "citationContent", l: "Citation Content", ph: "Content that gets cited by AI..." }, { k: "topicalAuthority", l: "Topical Authority", ph: "African procurement, B2B..." }, { k: "brandMentions", l: "Brand Mentions", ph: "How your brand is mentioned..." }].map((f) => (
                            <div key={f.k} className="mt-2"><label className="block text-xs font-medium text-slate-600">{f.l}</label><input type="text" value={(expandedPage.geoOptimisation as unknown as Record<string, string>)[f.k]} onChange={(e) => updateGeoOpt(page.id, f.k, e.target.value)} placeholder={f.ph} className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none" /></div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === "aeo" && (
                      <div className="space-y-4">
                        <div><label className="block text-xs font-medium text-slate-600">Featured Snippet</label><textarea value={expandedPage.aeo.featuredSnippet} onChange={(e) => updateAeo(page.id, "featuredSnippet", e.target.value)} rows={3} placeholder="Concise answer that appears in featured snippets" className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none resize-none" /></div>
                        <div><label className="block text-xs font-medium text-slate-600">Entity Mentions</label><input type="text" value={expandedPage.aeo.entityMentions} onChange={(e) => updateAeo(page.id, "entityMentions", e.target.value)} placeholder="How your brand/entity is referenced in AI responses" className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none" /></div>
                        <div><label className="block text-xs font-medium text-slate-600">Expert Content</label><textarea value={expandedPage.aeo.expertContent} onChange={(e) => updateAeo(page.id, "expertContent", e.target.value)} rows={3} placeholder="Content that positions you as an expert for AI extraction" className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none resize-none" /></div>
                        <div className="border-t border-[#E8DCC8] pt-4">
                          <div className="flex items-center justify-between mb-2"><span className="text-xs font-semibold uppercase tracking-wider text-[#00B8A9]">FAQ Schema</span><button onClick={() => addAeoItem(page.id, "faqSchema")} className="inline-flex items-center gap-1 rounded-lg bg-[#00B8A9]/10 px-2.5 py-1 text-xs font-medium text-[#00B8A9] hover:bg-[#00B8A9]/20"><Plus size={12} /> Add</button></div>
                          <div className="space-y-2">{expandedPage.aeo.faqSchema.map((item: { question: string; answer: string }, i: number) => (
                            <div key={i} className="rounded-lg border border-[#E8DCC8] bg-[#F6F4EF]/30 p-3 space-y-2">
                              <div className="flex items-center gap-2"><input type="text" value={item.question} onChange={(e) => updateAeoArray(page.id, "faqSchema", i, "question", e.target.value)} placeholder="Question" className="flex-1 rounded-md border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" /><button onClick={() => removeAeoItem(page.id, "faqSchema", i)} className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500"><Trash2 size={14} /></button></div>
                              <textarea value={item.answer} onChange={(e) => updateAeoArray(page.id, "faqSchema", i, "answer", e.target.value)} placeholder="Answer" rows={2} className="w-full rounded-md border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none resize-none" />
                            </div>
                          ))}</div>
                        </div>
                        <div className="border-t border-[#E8DCC8] pt-4">
                          <div className="flex items-center justify-between mb-2"><span className="text-xs font-semibold uppercase tracking-wider text-[#00B8A9]">How-To Schema</span><button onClick={() => addAeoItem(page.id, "howToSchema")} className="inline-flex items-center gap-1 rounded-lg bg-[#00B8A9]/10 px-2.5 py-1 text-xs font-medium text-[#00B8A9] hover:bg-[#00B8A9]/20"><Plus size={12} /> Add</button></div>
                          <div className="space-y-2">{expandedPage.aeo.howToSchema.map((item: { name: string; text: string }, i: number) => (
                            <div key={i} className="rounded-lg border border-[#E8DCC8] bg-[#F6F4EF]/30 p-3 space-y-2">
                              <div className="flex items-center gap-2"><input type="text" value={item.name} onChange={(e) => updateAeoArray(page.id, "howToSchema", i, "name", e.target.value)} placeholder="Step name" className="flex-1 rounded-md border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" /><button onClick={() => removeAeoItem(page.id, "howToSchema", i)} className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500"><Trash2 size={14} /></button></div>
                              <textarea value={item.text} onChange={(e) => updateAeoArray(page.id, "howToSchema", i, "text", e.target.value)} placeholder="Step description" rows={2} className="w-full rounded-md border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none resize-none" />
                            </div>
                          ))}</div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between border-t border-[#E8DCC8] pt-4">
                      <span className="text-xs text-slate-500">Last saved: {expandedPage.updatedAt}</span>
                      <button onClick={() => setExpandedId(null)} className="inline-flex items-center gap-2 rounded-lg bg-[#00B8A9] px-4 py-2 text-sm font-medium text-white hover:bg-[#008F83] transition-colors">
                        <Save size={16} /> Done Editing
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Diff Review Modal */}
      {diffModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-16">
          <div className="w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-xl border border-[#E8DCC8] bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E8DCC8] bg-white px-6 py-4">
              <div>
                <h3 className="text-base font-semibold text-[#0A1A2F]">Review New Changes</h3>
                <p className="text-xs text-slate-500">Select which pages, sections, and fields to pull from defaults. Existing edits are preserved.</p>
              </div>
              <button onClick={() => setDiffModalOpen(false)} className="rounded-md p-1.5 text-slate-400 hover:bg-[#F6F4EF] hover:text-[#0A1A2F]"><Trash2 size={16} /></button>
            </div>

            <div className="p-6 space-y-6">
              {diffItems.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">No changes to review.</p>
              ) : (
                (() => {
                  const grouped = new Map<string, DiffItem[]>();
                  for (const item of diffItems) {
                    const list = grouped.get(item.pageId) ?? [];
                    list.push(item);
                    grouped.set(item.pageId, list);
                  }
                  return Array.from(grouped.entries()).map(([pageId, items]) => (
                    <div key={pageId} className="rounded-lg border border-[#E8DCC8] bg-[#F6F4EF]/30 p-4 space-y-3">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#0A1A2F]">
                        <LayoutTemplate size={16} className="text-[#00B8A9]" />
                        {items[0].pageTitle}
                      </div>
                      <div className="space-y-2">
                        {items.map((item) => {
                          const checked = selectedDiffIds.has(item.id);
                          const label =
                            item.kind === "new-page"
                              ? `New page: "${item.pageTitle}"`
                              : item.kind === "new-section"
                              ? `New section: "${item.sectionLabel}" (${item.section.fields.length} field${item.section.fields.length === 1 ? "" : "s"})`
                              : `New fields in "${item.sectionLabel}": ${item.fields.map((f) => f.label).join(", ")}`;
                          return (
                            <label key={item.id} className="flex cursor-pointer items-start gap-3 rounded-md border border-transparent p-2 hover:bg-white hover:border-[#E8DCC8] transition-colors">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleDiffId(item.id)}
                                className="mt-0.5 h-4 w-4 shrink-0 accent-[#00B8A9]"
                              />
                              <div className="text-sm">
                                <span className={checked ? "text-[#0A1A2F]" : "text-slate-500 line-through"}>{label}</span>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ));
                })()
              )}
            </div>

            <div className="sticky bottom-0 z-10 flex items-center justify-between border-t border-[#E8DCC8] bg-white px-6 py-4">
              <div className="flex items-center gap-2">
                <button onClick={selectAllDiff} className="rounded-lg px-3 py-1.5 text-xs font-medium text-[#00B8A9] hover:bg-[#00B8A9]/10 transition-colors">Select All</button>
                <button onClick={deselectAllDiff} className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-[#F6F4EF] transition-colors">Deselect All</button>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setDiffModalOpen(false)} className="rounded-lg border border-[#E8DCC8] px-4 py-2 text-sm font-medium text-slate-600 hover:bg-[#F6F4EF] transition-colors">Cancel</button>
                <button
                  onClick={handleApplyDiff}
                  disabled={selectedDiffIds.size === 0}
                  className="rounded-lg bg-[#00B8A9] px-4 py-2 text-sm font-medium text-white hover:bg-[#008F83] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Apply Selected ({selectedDiffIds.size})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
