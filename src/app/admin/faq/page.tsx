"use client";

import { useState } from "react";
import { Plus, Trash2, Save, X, ArrowUp, ArrowDown, HelpCircle } from "lucide-react";
import { getFaqs, addFaq, updateFaq, deleteFaq, reorderFaq, type FaqItem } from "@/lib/faqData";

export default function AdminFaq() {
  const [faqs, setFaqs] = useState<FaqItem[]>(() => getFaqs());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [newFaq, setNewFaq] = useState({ question: "", answer: "" });
  const [editFaq, setEditFaq] = useState({ question: "", answer: "" });

  const refresh = () => setFaqs(getFaqs());

  const handleAdd = () => {
    if (!newFaq.question.trim() || !newFaq.answer.trim()) return;
    addFaq(newFaq.question, newFaq.answer);
    setNewFaq({ question: "", answer: "" });
    setShowForm(false);
    refresh();
  };

  const handleUpdate = (id: string) => {
    if (!editFaq.question.trim() || !editFaq.answer.trim()) return;
    updateFaq(id, { question: editFaq.question, answer: editFaq.answer });
    setEditingId(null);
    refresh();
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this FAQ?")) return;
    deleteFaq(id);
    refresh();
  };

  const handleReorder = (id: string, direction: "up" | "down") => {
    reorderFaq(id, direction);
    refresh();
  };

  const startEdit = (faq: FaqItem) => {
    setEditingId(faq.id);
    setEditFaq({ question: faq.question, answer: faq.answer });
  };

  const inputCls = "mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none";
  const textareaCls = "mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none resize-none";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#0A1A2F]">FAQ</h2>
          <p className="text-sm text-slate-500">Manage the frequently asked questions shown on the homepage.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#00B8A9]/10 px-3 py-2 text-sm font-medium text-[#00B8A9] hover:bg-[#00B8A9]/20 transition-colors"
        >
          <Plus size={16} />
          {showForm ? "Cancel" : "Add FAQ"}
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="rounded-xl border border-[#E8DCC8] bg-white p-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600">Question</label>
            <input type="text" value={newFaq.question} onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })} placeholder="Enter the question..." className={inputCls} />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600">Answer</label>
            <textarea value={newFaq.answer} onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })} placeholder="Enter the answer..." rows={4} className={textareaCls} />
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleAdd} disabled={!newFaq.question.trim() || !newFaq.answer.trim()} className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A1A2F] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1E293B] disabled:opacity-40 disabled:cursor-not-allowed">
              <Save size={14} /> Save FAQ
            </button>
            <button onClick={() => setShowForm(false)} className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DCC8] px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-[#F6F4EF]">
              <X size={14} /> Cancel
            </button>
          </div>
        </div>
      )}

      {/* FAQ list */}
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <div key={faq.id} className="rounded-xl border border-[#E8DCC8] bg-white p-4">
            {editingId === faq.id ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600">Question</label>
                  <input type="text" value={editFaq.question} onChange={(e) => setEditFaq({ ...editFaq, question: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600">Answer</label>
                  <textarea value={editFaq.answer} onChange={(e) => setEditFaq({ ...editFaq, answer: e.target.value })} rows={3} className={textareaCls} />
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => handleUpdate(faq.id)} className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A1A2F] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1E293B]">
                    <Save size={12} /> Update
                  </button>
                  <button onClick={() => setEditingId(null)} className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DCC8] px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-[#F6F4EF]">
                    <X size={12} /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex flex-col gap-0.5">
                  <button onClick={() => handleReorder(faq.id, "up")} disabled={i === 0} className="rounded p-0.5 text-slate-400 hover:bg-[#F6F4EF] hover:text-[#0A1A2F] disabled:opacity-30"><ArrowUp size={12} /></button>
                  <button onClick={() => handleReorder(faq.id, "down")} disabled={i === faqs.length - 1} className="rounded p-0.5 text-slate-400 hover:bg-[#F6F4EF] hover:text-[#0A1A2F] disabled:opacity-30"><ArrowDown size={12} /></button>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <button onClick={() => startEdit(faq)} className="text-left text-sm font-semibold text-[#0A1A2F] hover:text-[#00B8A9] transition-colors">
                      {faq.question}
                    </button>
                    <button onClick={() => handleDelete(faq.id)} className="shrink-0 rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 line-clamp-2">{faq.answer}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {faqs.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E8DCC8] bg-[#F6F4EF]/30 py-16 text-center">
          <HelpCircle size={32} className="text-[#E8DCC8]" />
          <p className="mt-3 text-sm text-slate-500">No FAQs yet.</p>
          <button onClick={() => setShowForm(true)} className="mt-2 text-sm font-medium text-[#00B8A9] hover:underline">Add your first FAQ</button>
        </div>
      )}
    </div>
  );
}
