export interface SocialLink {
  name: string;
  url: string;
}

export interface FooterContent {
  description: string;
  tagline: string;
  copyright: string;
  socials: SocialLink[];
  trustBadges: { label: string }[];
}

const defaultFooter: FooterContent = {
  description:
    "Procurement that starts with your budget. We help people and businesses buy smarter, compare faster, and avoid procurement mistakes.",
  tagline: "Built for smarter procurement in Africa.",
  copyright: "Pocket Size. All rights reserved.",
  socials: [
    { name: "X", url: "https://x.com/pocketsize" },
    { name: "LinkedIn", url: "https://linkedin.com/company/pocketsize" },
    { name: "Instagram", url: "https://instagram.com/pocketsize" },
    { name: "Facebook", url: "https://facebook.com/pocketsize" },
  ],
  trustBadges: [
    { label: "Verified Suppliers" },
    { label: "Secure Payments" },
    { label: "Nationwide Delivery" },
    { label: "24/7 Support" },
    { label: "Quality Guaranteed" },
  ],
};

export function getFooterData(): FooterContent {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("footer_content");
    if (stored) {
      try {
        return { ...defaultFooter, ...JSON.parse(stored) };
      } catch {
        return defaultFooter;
      }
    }
  }
  return defaultFooter;
}

export function saveFooterData(data: FooterContent) {
  if (typeof window !== "undefined") {
    localStorage.setItem("footer_content", JSON.stringify(data));
  }
}
