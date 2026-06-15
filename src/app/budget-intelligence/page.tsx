import type { Metadata } from "next";
import BudgetIntelligenceEngine from "@/components/budget/BudgetIntelligenceEngine";

export const metadata: Metadata = {
  title: "Budget Intelligence — Find Out What Your Budget Can Buy | Pocket Size",
  description: "Enter what you need and your budget. Pocket Size instantly estimates realistic buying options for laptops, phones, furniture, construction materials, and more across Africa.",
  keywords: [
    "what can my budget buy",
    "how many laptops can 5 million naira buy",
    "budget estimator Nigeria",
    "procurement budget checker",
    "what can 500k buy in Nigeria",
    "office setup budget Nigeria",
    "hotel furniture budget",
    "construction materials budget",
    "Pocket Size budget intelligence",
  ],
  openGraph: {
    title: "Find Out What Your Budget Can Actually Buy — Pocket Size",
    description: "AI-powered budget estimation for procurement across Africa. Laptops, phones, furniture, cement, medical equipment, and more.",
    type: "website",
  },
  alternates: {
    canonical: "https://pocketsize.ng/budget-intelligence",
  },
};

export default function BudgetIntelligencePage() {
  return <BudgetIntelligenceEngine />;
}
