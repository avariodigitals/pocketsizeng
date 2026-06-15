export interface LaunchSettings {
  enabled: boolean;
  title: string;
  subtitle: string;
  notifyEmail: string;
  showCountdown: boolean;
  launchDate: string;
}

export interface HeaderSettings {
  logoText: string;
  logoImage: string;
  favicon: string;
  navLinks: { label: string; href: string }[];
  ctaLabel: string;
  ctaHref: string;
}

export interface FooterSettings {
  tagline: string;
  email: string;
  phone: string;
  copyright: string;
  socials: { platform: string; url: string }[];
  links: { label: string; href: string }[];
}

export interface IntegrationSettings {
  googleAnalyticsId: string;
  microsoftClarityId: string;
  metaPixelId: string;
  linkedInInsightId: string;
  tikTokPixelId: string;
  hotjarSiteId: string;
  searchConsoleMeta: string;
}

export interface AiSettings {
  openAiKey: string;
  anthropicKey: string;
  geminiKey: string;
  preferredProvider: "openai" | "anthropic" | "gemini";
}

export interface PortalSettings {
  portalUrl: string;
  portalApiKey: string;
  enablePortalLink: boolean;
}

export interface SiteSettings {
  launch: LaunchSettings;
  header: HeaderSettings;
  footer: FooterSettings;
  integrations: IntegrationSettings;
  ai: AiSettings;
  portal: PortalSettings;
}

export interface WaitingListEntry {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: "buyer" | "supplier";
  createdAt: string;
}

const STORAGE_KEY = "ps_site_settings";
const WAITLIST_KEY = "ps_waiting_list";

export const defaultSettings: SiteSettings = {
  launch: {
    enabled: false,
    title: "We are launching soon",
    subtitle: "Pocket Size is getting ready to transform procurement across Africa. Leave your email to be the first to know.",
    notifyEmail: "hello@pocketsize.ng",
    showCountdown: false,
    launchDate: "",
  },
  header: {
    logoText: "Pocket Size",
    logoImage: "",
    favicon: "",
    navLinks: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Pricing", href: "/pricing" },
      { label: "Supplier Program", href: "/supplier-program" },
      { label: "Delivery Network", href: "/delivery-network" },
      { label: "Contact", href: "/contact" },
    ],
    ctaLabel: "Get Started",
    ctaHref: "/request",
  },
  footer: {
    tagline: "Procurement That Starts With Your Budget.",
    email: "hello@pocketsize.ng",
    phone: "+234 800 123 4567",
    copyright: "Pocket Size. All rights reserved.",
    socials: [
      { platform: "Instagram", url: "https://instagram.com/pocketsize" },
      { platform: "LinkedIn", url: "https://linkedin.com/company/pocketsize" },
      { platform: "TikTok", url: "https://tiktok.com/@pocketsize" },
      { platform: "WhatsApp", url: "https://wa.me/2348001234567" },
      { platform: "YouTube", url: "https://youtube.com/@pocketsize" },
    ],
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
  integrations: {
    googleAnalyticsId: "",
    microsoftClarityId: "",
    metaPixelId: "",
    linkedInInsightId: "",
    tikTokPixelId: "",
    hotjarSiteId: "",
    searchConsoleMeta: "",
  },
  ai: {
    openAiKey: "",
    anthropicKey: "",
    geminiKey: "",
    preferredProvider: "openai",
  },
  portal: {
    portalUrl: "",
    portalApiKey: "",
    enablePortalLink: false,
  },
};

export function getSettings(): SiteSettings {
  if (typeof window === "undefined") return defaultSettings;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return defaultSettings;
  try {
    const parsed = JSON.parse(stored);
    return {
      ...defaultSettings,
      ...parsed,
      header: { ...defaultSettings.header, ...(parsed.header || {}) },
      footer: { ...defaultSettings.footer, ...(parsed.footer || {}) },
      integrations: { ...defaultSettings.integrations, ...(parsed.integrations || {}) },
      ai: { ...defaultSettings.ai, ...(parsed.ai || {}) },
      portal: { ...defaultSettings.portal, ...(parsed.portal || {}) },
    };
  } catch { return defaultSettings; }
}

export function saveSettings(settings: SiteSettings) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

export function getWaitingList(): WaitingListEntry[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(WAITLIST_KEY);
  if (!stored) return [];
  try { return JSON.parse(stored); } catch { return []; }
}

export function addToWaitingList(entry: Omit<WaitingListEntry, "id" | "createdAt">) {
  const list = getWaitingList();
  const newEntry: WaitingListEntry = {
    ...entry,
    id: `wl_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };
  list.push(newEntry);
  if (typeof window !== "undefined") localStorage.setItem(WAITLIST_KEY, JSON.stringify(list));
  return newEntry;
}

export function deleteFromWaitingList(id: string) {
  const list = getWaitingList().filter((e) => e.id !== id);
  if (typeof window !== "undefined") localStorage.setItem(WAITLIST_KEY, JSON.stringify(list));
  return list;
}
