"use client";

import { useState, useMemo, useCallback } from "react";
import { ChevronDown, ChevronRight, Plus, Save, Trash2, Eye, FileText, Search, PenLine, Calendar, Tag, User, Upload, Sparkles, MapPin } from "lucide-react";
import { getPosts, savePosts, deletePost, type BlogPost } from "@/lib/blogData";
import RichTextEditor from "@/components/RichTextEditor";

type TabKey = "content" | "seo" | "geo" | "aeo";

export default function AdminContent() {
  const [posts, setPosts] = useState<BlogPost[]>(() => getPosts());
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>("content");
  const [showForm, setShowForm] = useState(false);
  const [newTag, setNewTag] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [newPost, setNewPost] = useState({ title: "", slug: "", excerpt: "", author: "", status: "draft" as "published" | "draft" });

  const expandedPost = useMemo(() => posts.find((p) => p.id === expandedId) ?? null, [posts, expandedId]);

  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return posts;
    const q = searchQuery.toLowerCase();
    return posts.filter((p) => p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q) || p.author.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)));
  }, [posts, searchQuery]);

  const toggle = (id: string) => { setExpandedId((p) => (p === id ? null : id)); setActiveTab("content"); };

  const updatePost = useCallback((id: string, updates: Partial<BlogPost>) => {
    setPosts((prev) => { const u = prev.map((p) => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString().split("T")[0] } : p); savePosts(u); return u; });
  }, []);

  const updateSeo = useCallback((id: string, key: string, value: string) => {
    setPosts((prev) => { const u = prev.map((p) => p.id === id ? { ...p, seo: { ...p.seo, [key]: value }, updatedAt: new Date().toISOString().split("T")[0] } : p); savePosts(u); return u; });
  }, []);

  const updateGeo = useCallback((id: string, key: string, value: string) => {
    setPosts((prev) => { const u = prev.map((p) => p.id === id ? { ...p, geo: { ...p.geo, [key]: value }, updatedAt: new Date().toISOString().split("T")[0] } : p); savePosts(u); return u; });
  }, []);

  const updateAeo = useCallback((id: string, key: string, value: string) => {
    setPosts((prev) => { const u = prev.map((p) => p.id === id ? { ...p, aeo: { ...p.aeo, [key]: value }, updatedAt: new Date().toISOString().split("T")[0] } : p); savePosts(u); return u; });
  }, []);

  const updateAeoArray = useCallback((id: string, key: "faqSchema" | "howToSchema", index: number, field: "question" | "answer" | "name" | "text", value: string) => {
    setPosts((prev) => { const u = prev.map((p) => { if (p.id !== id) return p; const arr = [...p.aeo[key]]; arr[index] = { ...arr[index], [field]: value }; return { ...p, aeo: { ...p.aeo, [key]: arr }, updatedAt: new Date().toISOString().split("T")[0] }; }); savePosts(u); return u; });
  }, []);

  const addAeoItem = useCallback((id: string, key: "faqSchema" | "howToSchema") => {
    setPosts((prev) => { const u = prev.map((p) => { if (p.id !== id) return p; const newItem = key === "faqSchema" ? { question: "", answer: "" } : { name: "", text: "" }; return { ...p, aeo: { ...p.aeo, [key]: [...p.aeo[key], newItem] }, updatedAt: new Date().toISOString().split("T")[0] }; }); savePosts(u); return u; });
  }, []);

  const removeAeoItem = useCallback((id: string, key: "faqSchema" | "howToSchema", index: number) => {
    setPosts((prev) => { const u = prev.map((p) => { if (p.id !== id) return p; return { ...p, aeo: { ...p.aeo, [key]: p.aeo[key].filter((_: unknown, i: number) => i !== index) }, updatedAt: new Date().toISOString().split("T")[0] }; }); savePosts(u); return u; });
  }, []);

  const toggleStatus = (id: string) => {
    setPosts((prev) => { const u = prev.map((p) => { if (p.id !== id) return p; const s: "published" | "draft" = p.status === "published" ? "draft" : "published"; return { ...p, status: s, updatedAt: new Date().toISOString().split("T")[0] }; }); savePosts(u); return u; });
  };

  const handleDelete = (id: string) => { if (!confirm("Delete this blog post?")) return; const u = deletePost(posts, id); setPosts(u); if (expandedId === id) setExpandedId(null); };

  const handleCreate = () => {
    if (!newPost.title || !newPost.slug) return;
    const emptyGeo = { region: "", placename: "", position: "", language: "en", targetCountry: "" };
    const emptyAeo = { featuredSnippet: "", faqSchema: [], howToSchema: [], entityMentions: "", expertContent: "" };
    const post: BlogPost = { id: `post_${Date.now()}`, title: newPost.title, slug: newPost.slug, excerpt: newPost.excerpt, content: "", author: newPost.author || "Pocket Size Team", date: new Date().toISOString().split("T")[0], status: newPost.status, tags: [], coverImage: "", seo: { title: "", description: "", keywords: "", ogImage: "" }, geo: { ...emptyGeo }, aeo: { ...emptyAeo }, createdAt: new Date().toISOString().split("T")[0], updatedAt: new Date().toISOString().split("T")[0] };
    const u = [...posts, post]; savePosts(u); setPosts(u); setShowForm(false); setNewPost({ title: "", slug: "", excerpt: "", author: "", status: "draft" });
  };

  const addTag = (id: string) => { const t = newTag.trim(); if (!t) return; setPosts((prev) => { const u = prev.map((p) => p.id === id && !p.tags.includes(t) ? { ...p, tags: [...p.tags, t], updatedAt: new Date().toISOString().split("T")[0] } : p); savePosts(u); return u; }); setNewTag(""); };
  const removeTag = (id: string, tag: string) => { setPosts((prev) => { const u = prev.map((p) => p.id === id ? { ...p, tags: p.tags.filter((t) => t !== tag), updatedAt: new Date().toISOString().split("T")[0] } : p); savePosts(u); return u; }); };

  const inputCls = "mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none";
  const textareaCls = "mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none resize-none";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#0A1A2F]">Blog Content</h2>
          <p className="text-sm text-slate-500">Manage blog posts, articles, and editorial content.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search posts..." className="w-56 rounded-lg border border-[#E8DCC8] bg-white py-2 pl-9 pr-3 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none" />
          </div>
          <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 rounded-lg bg-[#00B8A9] px-4 py-2 text-sm font-medium text-white hover:bg-[#008F83] transition-colors"><Plus size={16} /> New Post</button>
        </div>
      </div>

      {showForm && (
        <div className="rounded-xl border border-[#E8DCC8] bg-white p-5 space-y-4">
          <h3 className="text-sm font-semibold text-[#0A1A2F]">New Blog Post</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div><label className="block text-xs font-medium text-slate-600">Title</label><input type="text" value={newPost.title} onChange={(e) => setNewPost({ ...newPost, title: e.target.value })} className={inputCls} /></div>
            <div><label className="block text-xs font-medium text-slate-600">Slug</label><input type="text" value={newPost.slug} onChange={(e) => setNewPost({ ...newPost, slug: e.target.value })} placeholder="reduce-procurement-costs" className={inputCls} /></div>
            <div><label className="block text-xs font-medium text-slate-600">Author</label><input type="text" value={newPost.author} onChange={(e) => setNewPost({ ...newPost, author: e.target.value })} placeholder="Pocket Size Team" className={inputCls} /></div>
            <div><label className="block text-xs font-medium text-slate-600">Status</label><select value={newPost.status} onChange={(e) => setNewPost({ ...newPost, status: e.target.value as "published" | "draft" })} className={`${inputCls} bg-white`}><option value="draft">Draft</option><option value="published">Published</option></select></div>
          </div>
          <div><label className="block text-xs font-medium text-slate-600">Excerpt</label><textarea value={newPost.excerpt} onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })} rows={2} placeholder="Brief summary..." className={textareaCls} /></div>
          <div className="flex justify-end gap-2">
            <button onClick={() => setShowForm(false)} className="rounded-lg border border-[#E8DCC8] px-4 py-2 text-sm font-medium text-slate-600 hover:bg-[#F6F4EF]">Cancel</button>
            <button onClick={handleCreate} className="rounded-lg bg-[#00B8A9] px-4 py-2 text-sm font-medium text-white hover:bg-[#008F83]">Create Post</button>
          </div>
        </div>
      )}

      <div className="grid gap-4">
        {filteredPosts.map((post) => {
          const isOpen = expandedId === post.id;
          return (
            <div key={post.id} className={`rounded-xl border bg-white overflow-hidden ${isOpen ? "border-[#00B8A9] shadow-sm ring-1 ring-[#00B8A9]/10" : "border-[#E8DCC8]"}`}>
              <button onClick={() => toggle(post.id)} className="flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-[#F6F4EF]/30">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F6F4EF]"><PenLine size={18} className="text-[#00B8A9]" /></div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-[#0A1A2F]">{post.title}</span>
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${post.status === "published" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{post.status}</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                    <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                    <span>Updated {post.updatedAt}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={(e) => { e.stopPropagation(); toggleStatus(post.id); }} className="rounded-md p-1.5 text-slate-400 hover:bg-[#F6F4EF] hover:text-[#00B8A9]" title="Toggle"><Eye size={16} /></button>
                  <button onClick={(e) => { e.stopPropagation(); handleDelete(post.id); }} className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500" title="Delete"><Trash2 size={16} /></button>
                  {isOpen ? <ChevronDown size={18} className="text-slate-400" /> : <ChevronRight size={18} className="text-slate-400" />}
                </div>
              </button>

              {isOpen && expandedPost && (
                <div className="border-t border-[#E8DCC8]">
                  <div className="flex gap-1 border-b border-[#E8DCC8] bg-[#F6F4EF]/50 px-5">
                    {[{ k: "content" as const, l: "Content", i: FileText }, { k: "seo" as const, l: "SEO", i: Search }, { k: "geo" as const, l: "GEO", i: MapPin }, { k: "aeo" as const, l: "AEO", i: Sparkles }].map((t) => (
                      <button key={t.k} onClick={() => setActiveTab(t.k)} className={`flex items-center gap-1.5 border-b-2 px-4 py-3 text-xs font-medium ${activeTab === t.k ? "border-[#00B8A9] text-[#00B8A9]" : "border-transparent text-slate-500 hover:text-[#0A1A2F]"}`}><t.i size={14} /> {t.l}</button>
                    ))}
                  </div>
                  <div className="p-5 space-y-4">
                    {activeTab === "content" && (
                      <div className="space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div><label className="block text-xs font-medium text-slate-600">Post Title</label><input type="text" value={expandedPost.title} onChange={(e) => updatePost(post.id, { title: e.target.value })} className={inputCls} /></div>
                          <div><label className="block text-xs font-medium text-slate-600">Slug</label><input type="text" value={expandedPost.slug} onChange={(e) => updatePost(post.id, { slug: e.target.value })} className={inputCls} /></div>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div><label className="block text-xs font-medium text-slate-600">Author</label><input type="text" value={expandedPost.author} onChange={(e) => updatePost(post.id, { author: e.target.value })} className={inputCls} /></div>
                          <div><label className="block text-xs font-medium text-slate-600">Publish Date</label><input type="date" value={expandedPost.date} onChange={(e) => updatePost(post.id, { date: e.target.value })} className={inputCls} /></div>
                        </div>
                        <div><label className="block text-xs font-medium text-slate-600">Excerpt</label><textarea value={expandedPost.excerpt} onChange={(e) => updatePost(post.id, { excerpt: e.target.value })} rows={2} className={textareaCls} /></div>
                        <div>
                          <label className="block text-xs font-medium text-slate-600">Cover Image</label>
                          <div className="mt-1 flex items-center gap-3">
                            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#E8DCC8] bg-white px-4 py-2 text-sm text-[#0A1A2F] hover:bg-[#F6F4EF] transition-colors">
                              <Upload size={16} className="text-[#00B8A9]" />
                              {expandedPost.coverImage ? "Change Image" : "Upload Image"}
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;
                                  const reader = new FileReader();
                                  reader.onloadend = () => {
                                    const base64 = reader.result as string;
                                    updatePost(post.id, { coverImage: base64 });
                                    if (!expandedPost.seo.ogImage) {
                                      updateSeo(post.id, "ogImage", base64);
                                    }
                                  };
                                  reader.readAsDataURL(file);
                                }}
                              />
                            </label>
                            {expandedPost.coverImage && (
                              <>
                                <img src={expandedPost.coverImage} alt="Cover" className="h-10 w-10 rounded-lg object-cover border border-[#E8DCC8]" />
                                <button onClick={() => { updatePost(post.id, { coverImage: "" }); updateSeo(post.id, "ogImage", ""); }} className="text-xs text-red-500 hover:text-red-600">Remove</button>
                              </>
                            )}
                          </div>
                          <p className="mt-1 text-[10px] text-slate-400">Upload an image. It will be stored as base64 and automatically used as the OG image in SEO.</p>
                        </div>
                        <div><label className="block text-xs font-medium text-slate-600">Post Content</label><div className="mt-1"><RichTextEditor value={expandedPost.content} onChange={(v) => updatePost(post.id, { content: v })} placeholder="Write your blog post..." rows={8} /></div></div>
                        <div>
                          <label className="block text-xs font-medium text-slate-600 mb-2">Tags</label>
                          <div className="flex flex-wrap gap-2 mb-2">
                            {expandedPost.tags.map((tag) => (
                              <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-[#00B8A9]/10 px-3 py-1 text-xs font-medium text-[#00B8A9]"><Tag size={10} /> {tag}<button onClick={() => removeTag(post.id, tag)} className="ml-1">&times;</button></span>
                            ))}
                          </div>
                          <div className="flex gap-2">
                            <input type="text" value={newTag} onChange={(e) => setNewTag(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(post.id); } }} placeholder="Add tag..." className="flex-1 rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none" />
                            <button onClick={() => addTag(post.id)} className="rounded-lg bg-[#00B8A9]/10 px-3 py-2 text-xs font-medium text-[#00B8A9] hover:bg-[#00B8A9]/20">Add</button>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === "seo" && (
                      <div className="space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div><label className="block text-xs font-medium text-slate-600">SEO Title</label><input type="text" value={expandedPost.seo.title} onChange={(e) => updateSeo(post.id, "title", e.target.value)} placeholder="Search engine title" className={inputCls} /></div>
                          <div><label className="block text-xs font-medium text-slate-600">OG Image URL</label><input type="text" value={expandedPost.seo.ogImage} onChange={(e) => updateSeo(post.id, "ogImage", e.target.value)} placeholder="https://..." className={inputCls} /></div>
                        </div>
                        <div><label className="block text-xs font-medium text-slate-600">Meta Description</label><textarea value={expandedPost.seo.description} onChange={(e) => updateSeo(post.id, "description", e.target.value)} rows={3} placeholder="Shown in search results" className={textareaCls} /></div>
                        <div><label className="block text-xs font-medium text-slate-600">Keywords (comma separated)</label><input type="text" value={expandedPost.seo.keywords} onChange={(e) => updateSeo(post.id, "keywords", e.target.value)} placeholder="procurement, africa, b2b" className={inputCls} /></div>
                      </div>
                    )}

                    {activeTab === "geo" && (
                      <div className="space-y-4">
                        {[{ k: "region", l: "Region Code", ph: "NG, GH, KE..." }, { k: "placename", l: "Place Name", ph: "Lagos, Nigeria" }, { k: "position", l: "Geo Position (lat;long)", ph: "6.5244;3.3792" }, { k: "language", l: "Language", ph: "en" }, { k: "targetCountry", l: "Target Country", ph: "Nigeria" }].map((f) => (
                          <div key={f.k}><label className="block text-xs font-medium text-slate-600">{f.l}</label><input type="text" value={(expandedPost.geo as unknown as Record<string, string>)[f.k]} onChange={(e) => updateGeo(post.id, f.k, e.target.value)} placeholder={f.ph} className={inputCls} /></div>
                        ))}
                      </div>
                    )}

                    {activeTab === "aeo" && (
                      <div className="space-y-4">
                        <div><label className="block text-xs font-medium text-slate-600">Featured Snippet</label><textarea value={expandedPost.aeo.featuredSnippet} onChange={(e) => updateAeo(post.id, "featuredSnippet", e.target.value)} rows={3} placeholder="Concise answer that appears in featured snippets" className={textareaCls} /></div>
                        <div><label className="block text-xs font-medium text-slate-600">Entity Mentions</label><input type="text" value={expandedPost.aeo.entityMentions} onChange={(e) => updateAeo(post.id, "entityMentions", e.target.value)} placeholder="How your brand/entity is referenced in AI responses" className={inputCls} /></div>
                        <div><label className="block text-xs font-medium text-slate-600">Expert Content</label><textarea value={expandedPost.aeo.expertContent} onChange={(e) => updateAeo(post.id, "expertContent", e.target.value)} rows={3} placeholder="Content that positions you as an expert for AI extraction" className={textareaCls} /></div>
                        <div className="border-t border-[#E8DCC8] pt-4">
                          <div className="flex items-center justify-between mb-2"><span className="text-xs font-semibold uppercase tracking-wider text-[#00B8A9]">FAQ Schema</span><button onClick={() => addAeoItem(post.id, "faqSchema")} className="inline-flex items-center gap-1 rounded-lg bg-[#00B8A9]/10 px-2.5 py-1 text-xs font-medium text-[#00B8A9] hover:bg-[#00B8A9]/20"><Plus size={12} /> Add</button></div>
                          <div className="space-y-2">{expandedPost.aeo.faqSchema.map((item: { question: string; answer: string }, i: number) => (
                            <div key={i} className="rounded-lg border border-[#E8DCC8] bg-[#F6F4EF]/30 p-3 space-y-2">
                              <div className="flex items-center gap-2"><input type="text" value={item.question} onChange={(e) => updateAeoArray(post.id, "faqSchema", i, "question", e.target.value)} placeholder="Question" className="flex-1 rounded-md border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" /><button onClick={() => removeAeoItem(post.id, "faqSchema", i)} className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500"><Trash2 size={14} /></button></div>
                              <textarea value={item.answer} onChange={(e) => updateAeoArray(post.id, "faqSchema", i, "answer", e.target.value)} placeholder="Answer" rows={2} className="w-full rounded-md border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none resize-none" />
                            </div>
                          ))}</div>
                        </div>
                        <div className="border-t border-[#E8DCC8] pt-4">
                          <div className="flex items-center justify-between mb-2"><span className="text-xs font-semibold uppercase tracking-wider text-[#00B8A9]">How-To Schema</span><button onClick={() => addAeoItem(post.id, "howToSchema")} className="inline-flex items-center gap-1 rounded-lg bg-[#00B8A9]/10 px-2.5 py-1 text-xs font-medium text-[#00B8A9] hover:bg-[#00B8A9]/20"><Plus size={12} /> Add</button></div>
                          <div className="space-y-2">{expandedPost.aeo.howToSchema.map((item: { name: string; text: string }, i: number) => (
                            <div key={i} className="rounded-lg border border-[#E8DCC8] bg-[#F6F4EF]/30 p-3 space-y-2">
                              <div className="flex items-center gap-2"><input type="text" value={item.name} onChange={(e) => updateAeoArray(post.id, "howToSchema", i, "name", e.target.value)} placeholder="Step name" className="flex-1 rounded-md border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" /><button onClick={() => removeAeoItem(post.id, "howToSchema", i)} className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500"><Trash2 size={14} /></button></div>
                              <textarea value={item.text} onChange={(e) => updateAeoArray(post.id, "howToSchema", i, "text", e.target.value)} placeholder="Step description" rows={2} className="w-full rounded-md border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none resize-none" />
                            </div>
                          ))}</div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between border-t border-[#E8DCC8] pt-4">
                      <span className="text-xs text-slate-500">Last saved: {expandedPost.updatedAt}</span>
                      <button onClick={() => setExpandedId(null)} className="inline-flex items-center gap-2 rounded-lg bg-[#00B8A9] px-4 py-2 text-sm font-medium text-white hover:bg-[#008F83]"><Save size={16} /> Done Editing</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
