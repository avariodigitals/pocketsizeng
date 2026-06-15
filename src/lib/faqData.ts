export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  order: number;
}

const STORAGE_KEY = "ps_faq_data";

export const defaultFaqs: FaqItem[] = [
  { id: "faq_1", question: "How does Pocket Size actually work?", answer: "You tell us what you need and your budget. We source from our verified supplier network, compare options, negotiate pricing, and coordinate delivery. You simply review and approve.", order: 1 },
  { id: "faq_2", question: "Is Pocket Size a marketplace?", answer: "No. We are a procurement technology platform. We don't just list products — we actively source, compare, and negotiate on your behalf based on your specific needs and budget.", order: 2 },
  { id: "faq_3", question: "How do you verify suppliers?", answer: "Every supplier in our network goes through a vetting process that includes business registration checks, reference verification, quality assessments, and delivery reliability tracking.", order: 3 },
  { id: "faq_4", question: "What if my budget is tight?", answer: "That's exactly why we exist. We start with your budget and find the best possible options within it. No awkward conversations about what you can't afford.", order: 4 },
  { id: "faq_5", question: "Do you handle delivery?", answer: "Yes. Delivery coordination is included in our service. We track shipments and make sure items arrive where and when you need them.", order: 5 },
  { id: "faq_6", question: "What categories do you cover?", answer: "We cover laptops, phones, office equipment, hotel supplies, construction materials, medical supplies, furniture, and general electronics. New categories are added regularly.", order: 6 },
  { id: "faq_7", question: "How long does a typical request take?", answer: "Most requests receive supplier options within 24-48 hours. Delivery timelines depend on the items and location, but we always communicate expected timelines upfront.", order: 7 },
  { id: "faq_8", question: "Is there a fee to use Pocket Size?", answer: "We offer flexible pricing. Individual buyers can use our self-service tools for free. For businesses with recurring procurement needs, we offer subscription plans with additional features.", order: 8 },
];

export function getFaqs(): FaqItem[] {
  if (typeof window === "undefined") return defaultFaqs;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return defaultFaqs;
  try {
    const parsed = JSON.parse(stored) as FaqItem[];
    if (!Array.isArray(parsed) || parsed.length === 0) return defaultFaqs;
    return parsed.sort((a, b) => a.order - b.order);
  } catch { return defaultFaqs; }
}

export function saveFaqs(faqs: FaqItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(faqs));
}

export function addFaq(question: string, answer: string): FaqItem[] {
  const faqs = getFaqs();
  const newItem: FaqItem = {
    id: `faq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    question,
    answer,
    order: faqs.length + 1,
  };
  const updated = [...faqs, newItem];
  saveFaqs(updated);
  return updated;
}

export function updateFaq(id: string, updates: Partial<Omit<FaqItem, "id">>): FaqItem[] {
  const faqs = getFaqs();
  const updated = faqs.map((f) => f.id === id ? { ...f, ...updates } : f);
  saveFaqs(updated);
  return updated;
}

export function deleteFaq(id: string): FaqItem[] {
  const faqs = getFaqs().filter((f) => f.id !== id);
  const reordered = faqs.map((f, i) => ({ ...f, order: i + 1 }));
  saveFaqs(reordered);
  return reordered;
}

export function reorderFaq(id: string, direction: "up" | "down"): FaqItem[] {
  const faqs = getFaqs();
  const idx = faqs.findIndex((f) => f.id === id);
  if (idx === -1) return faqs;
  if (direction === "up" && idx === 0) return faqs;
  if (direction === "down" && idx === faqs.length - 1) return faqs;

  const swapIdx = direction === "up" ? idx - 1 : idx + 1;
  const updated = [...faqs];
  const temp = updated[idx].order;
  updated[idx].order = updated[swapIdx].order;
  updated[swapIdx].order = temp;
  saveFaqs(updated);
  return updated.sort((a, b) => a.order - b.order);
}
