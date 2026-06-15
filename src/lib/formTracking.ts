export interface AbandonedLead {
  id: string;
  email: string;
  phone: string;
  need: string;
  budget: string;
  location: string;
  details: string;
  stepReached: number;
  totalSteps: number;
  timestamp: string;
  source: string;
}

const STORAGE_KEY = "ps_abandoned_leads";

export function getAbandonedLeads(): AbandonedLead[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try { return JSON.parse(stored); } catch { return []; }
}

export function saveAbandonedLead(lead: Omit<AbandonedLead, "id" | "timestamp">) {
  const list = getAbandonedLeads();
  const entry: AbandonedLead = {
    ...lead,
    id: `ab_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
  };
  list.push(entry);
  if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  return entry;
}

export function deleteAbandonedLead(id: string) {
  const list = getAbandonedLeads().filter((l) => l.id !== id);
  if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  return list;
}

export function clearAbandonedLeads() {
  if (typeof window !== "undefined") localStorage.removeItem(STORAGE_KEY);
}
