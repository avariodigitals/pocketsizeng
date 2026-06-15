"use client";

import { useState } from "react";
import { Trash2, Mail, Phone, MapPin, DollarSign, Package, AlertCircle } from "lucide-react";
import { getAbandonedLeads, deleteAbandonedLead, clearAbandonedLeads, type AbandonedLead } from "@/lib/formTracking";

export default function LeadsPage() {
  const [leads, setLeads] = useState<AbandonedLead[]>(() => getAbandonedLeads());

  const remove = (id: string) => {
    const updated = deleteAbandonedLead(id);
    setLeads(updated);
  };

  const clearAll = () => {
    if (!confirm("Delete all abandoned leads?")) return;
    clearAbandonedLeads();
    setLeads([]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#0A1A2F]">Abandoned Leads</h2>
          <p className="text-sm text-slate-500">Users who started the request form but didn't submit. Follow up with them.</p>
        </div>
        {leads.length > 0 && (
          <button onClick={clearAll} className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors">
            Clear All
          </button>
        )}
      </div>

      {leads.length === 0 ? (
        <div className="rounded-xl border border-[#E8DCC8] bg-white p-12 text-center">
          <AlertCircle size={32} className="mx-auto text-slate-300" />
          <p className="mt-3 text-sm font-medium text-slate-600">No abandoned leads yet</p>
          <p className="mt-1 text-xs text-slate-400">When visitors start the request form but don't finish, their details will appear here.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {leads.map((lead) => (
            <div key={lead.id} className="rounded-xl border border-[#E8DCC8] bg-white p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="grid gap-1">
                  {lead.email && (
                    <div className="flex items-center gap-2 text-sm text-[#0A1A2F]">
                      <Mail size={14} className="text-[#00B8A9]" />
                      <span className="font-medium">{lead.email}</span>
                    </div>
                  )}
                  {lead.phone && (
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Phone size={12} className="text-slate-400" />
                      {lead.phone}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                    Step {lead.stepReached} of {lead.totalSteps}
                  </span>
                  <button onClick={() => remove(lead.id)} className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {lead.need && (
                  <div className="flex items-center gap-2 rounded-lg bg-[#F6F4EF] px-3 py-2">
                    <Package size={12} className="text-slate-400" />
                    <span className="text-xs text-[#0A1A2F]">{lead.need}</span>
                  </div>
                )}
                {lead.budget && (
                  <div className="flex items-center gap-2 rounded-lg bg-[#F6F4EF] px-3 py-2">
                    <DollarSign size={12} className="text-slate-400" />
                    <span className="text-xs text-[#0A1A2F]">{lead.budget}</span>
                  </div>
                )}
                {lead.location && (
                  <div className="flex items-center gap-2 rounded-lg bg-[#F6F4EF] px-3 py-2">
                    <MapPin size={12} className="text-slate-400" />
                    <span className="text-xs text-[#0A1A2F]">{lead.location}</span>
                  </div>
                )}
              </div>

              {lead.details && (
                <p className="mt-3 text-xs text-slate-500 line-clamp-2">{lead.details}</p>
              )}

              <p className="mt-2 text-[10px] text-slate-400">
                Abandoned {new Date(lead.timestamp).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
