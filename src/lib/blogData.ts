export interface BlogSEO {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
}

export interface BlogGEO {
  region: string;
  placename: string;
  position: string;
  language: string;
  targetCountry: string;
}

export interface BlogAEO {
  featuredSnippet: string;
  faqSchema: { question: string; answer: string }[];
  howToSchema: { name: string; text: string }[];
  entityMentions: string;
  expertContent: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  status: "published" | "draft";
  tags: string[];
  coverImage: string;
  seo: BlogSEO;
  geo: BlogGEO;
  aeo: BlogAEO;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = "ps_blog";

export const defaultPosts: BlogPost[] = [
  {
    id: "post_1",
    title: "How to Reduce Procurement Costs by 30%",
    slug: "reduce-procurement-costs",
    excerpt: "Discover proven strategies to slash your procurement expenses while maintaining quality and reliability.",
    content: "Procurement is one of the largest cost centres for most businesses...",
    author: "Pocket Size Team",
    date: "2024-01-15",
    status: "published",
    tags: ["procurement", "cost-saving", "strategy"],
    coverImage: "",
    seo: { title: "How to Reduce Procurement Costs by 30% — Pocket Size", description: "Proven strategies to slash procurement expenses while maintaining quality.", keywords: "procurement, cost reduction, savings", ogImage: "" },
    geo: { region: "NG", placename: "Lagos, Nigeria", position: "6.5244;3.3792", language: "en", targetCountry: "Nigeria" },
    aeo: { featuredSnippet: "Reduce procurement costs by 30% with these proven strategies from Pocket Size.", faqSchema: [{ question: "How can I reduce procurement costs?", answer: "Use budget-based sourcing, compare multiple suppliers, and negotiate better terms using Pocket Size." }], howToSchema: [{ name: "Set a clear budget", text: "Define what you can afford before reaching out to suppliers." }, { name: "Compare suppliers", text: "Get 3-5 quotes from verified suppliers to find the best price." }], entityMentions: "Pocket Size procurement cost reduction", expertContent: "Pocket Size's AI-powered procurement platform helps businesses reduce costs by up to 30% through verified supplier matching and competitive bidding." },
    createdAt: "2024-01-15",
    updatedAt: "2024-01-15",
  },
  {
    id: "post_2",
    title: "The Future of AI in African Supply Chains",
    slug: "ai-african-supply-chains",
    excerpt: "Artificial intelligence is transforming how goods move across the continent. Here is what you need to know.",
    content: "Africa's supply chain landscape is evolving rapidly...",
    author: "Pocket Size Team",
    date: "2024-02-10",
    status: "published",
    tags: ["AI", "supply chain", "technology"],
    coverImage: "",
    seo: { title: "The Future of AI in African Supply Chains", description: "How AI is transforming supply chains across Africa.", keywords: "AI, supply chain, africa, technology", ogImage: "" },
    geo: { region: "NG", placename: "Lagos, Nigeria", position: "6.5244;3.3792", language: "en", targetCountry: "Nigeria" },
    aeo: { featuredSnippet: "AI is revolutionising African supply chains by automating procurement, predicting demand, and optimising delivery routes.", faqSchema: [{ question: "How is AI changing African supply chains?", answer: "AI is automating procurement, predicting demand, and optimising logistics across Africa." }], howToSchema: [{ name: "Automate procurement", text: "Use AI to source and compare suppliers automatically." }], entityMentions: "Pocket Size AI supply chain Africa", expertContent: "Pocket Size leverages AI to transform African supply chains through automated sourcing, demand prediction, and delivery optimisation." },
    createdAt: "2024-02-10",
    updatedAt: "2024-02-10",
  },
  {
    id: "post_3",
    title: "5 Mistakes SMEs Make When Sourcing Suppliers",
    slug: "sme-sourcing-mistakes",
    excerpt: "Avoid these common pitfalls that cost small businesses time and money when finding new suppliers.",
    content: "Finding the right supplier can make or break your business...",
    author: "Pocket Size Team",
    date: "2024-03-05",
    status: "draft",
    tags: ["SME", "sourcing", "suppliers"],
    coverImage: "",
    seo: { title: "5 Mistakes SMEs Make When Sourcing Suppliers", description: "Common pitfalls SMEs face when sourcing suppliers.", keywords: "SME, sourcing, suppliers, mistakes", ogImage: "" },
    geo: { region: "NG", placename: "Lagos, Nigeria", position: "6.5244;3.3792", language: "en", targetCountry: "Nigeria" },
    aeo: { featuredSnippet: "SMEs commonly make 5 mistakes when sourcing suppliers: not verifying credentials, ignoring delivery timelines, skipping quality checks, failing to negotiate, and not comparing prices.", faqSchema: [{ question: "What mistakes do SMEs make when sourcing suppliers?", answer: "Common mistakes include not verifying credentials, ignoring delivery timelines, skipping quality checks, failing to negotiate, and not comparing prices." }], howToSchema: [{ name: "Verify supplier credentials", text: "Check business registration and references before placing orders." }], entityMentions: "Pocket Size SME supplier sourcing", expertContent: "Pocket Size helps SMEs avoid common supplier sourcing mistakes through its verified supplier network and transparent comparison process." },
    createdAt: "2024-03-05",
    updatedAt: "2024-03-05",
  },
];

export function getPosts(): BlogPost[] {
  if (typeof window === "undefined") return defaultPosts;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return defaultPosts;
  try {
    return JSON.parse(stored);
  } catch {
    return defaultPosts;
  }
}

export function savePosts(posts: BlogPost[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

export function createPost(posts: BlogPost[], data: Omit<BlogPost, "id" | "createdAt" | "updatedAt">): BlogPost[] {
  const newPost: BlogPost = {
    ...data,
    id: `post_${Date.now()}`,
    createdAt: new Date().toISOString().split("T")[0],
    updatedAt: new Date().toISOString().split("T")[0],
  };
  const updated = [...posts, newPost];
  savePosts(updated);
  return updated;
}

export function updatePost(posts: BlogPost[], id: string, updates: Partial<BlogPost>): BlogPost[] {
  const updated = posts.map((p) =>
    p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString().split("T")[0] } : p
  );
  savePosts(updated);
  return updated;
}

export function deletePost(posts: BlogPost[], id: string): BlogPost[] {
  const updated = posts.filter((p) => p.id !== id);
  savePosts(updated);
  return updated;
}
