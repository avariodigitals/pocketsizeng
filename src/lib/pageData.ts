export interface PageSEO {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  canonical: string;
}

export interface PageGEO {
  region: string;
  placename: string;
  position: string;
  language: string;
  targetCountry: string;
}

export interface PageAIO {
  aiTitle: string;
  aiDescription: string;
  structuredData: string;
}

export interface PageAEO {
  featuredSnippet: string;
  faqSchema: { question: string; answer: string }[];
  howToSchema: { name: string; text: string }[];
  entityMentions: string;
  expertContent: string;
}

export interface PageGEOFields {
  entityName: string;
  authoritySignals: string;
  citationContent: string;
  topicalAuthority: string;
  brandMentions: string;
}

export interface PageContentField {
  key: string;
  label: string;
  value: string;
  type: "text" | "textarea" | "richtext" | "list";
}

export interface PageSection {
  key: string;
  label: string;
  fields: PageContentField[];
}

export interface PageData {
  id: string;
  title: string;
  slug: string;
  path: string;
  status: "published" | "draft";
  views: number;
  sections: PageSection[];
  seo: PageSEO;
  geo: PageGEO;
  geoOptimisation: PageGEOFields;
  aio: PageAIO;
  aeo: PageAEO;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = "ps_pages_v2";

const emptySeo: PageSEO = { title: "", description: "", keywords: "", ogImage: "", canonical: "" };
const emptyGeo: PageGEO = { region: "", placename: "", position: "", language: "en", targetCountry: "" };
const emptyGeoOpt: PageGEOFields = { entityName: "", authoritySignals: "", citationContent: "", topicalAuthority: "", brandMentions: "" };
const emptyAio: PageAIO = { aiTitle: "", aiDescription: "", structuredData: "" };
const emptyAeo: PageAEO = { featuredSnippet: "", faqSchema: [], howToSchema: [], entityMentions: "", expertContent: "" };

const makeField = (key: string, label: string, value: string, type: PageContentField["type"] = "text"): PageContentField => ({ key, label, value, type });

export const defaultPages: PageData[] = [
  {
    id: "home",
    title: "Home",
    slug: "home",
    path: "/",
    status: "published",
    views: 4230,
    sections: [
      {
        key: "hero",
        label: "Hero Section",
        fields: [
          makeField("badge", "Badge Text", "AI-Powered Procurement for Africa"),
          makeField("headline", "Headline", "Procurement That Starts With Your Budget"),
          makeField("subheadline", "Subheadline", "Tell us what you need and what you can afford. Pocket Size sources, compares, negotiates, and delivers — without wasting your time.", "textarea"),
          makeField("ctaSecondary", "Secondary CTA", "How It Works"),
          makeField("ctaSecondaryLink", "Secondary CTA Link", "/how-it-works"),
          makeField("check1", "Check Item 1", "Verified suppliers"),
          makeField("check2", "Check Item 2", "Delivery coordination"),
        ],
      },
      {
        key: "how-it-works",
        label: "How It Works",
        fields: [
          makeField("sectionTitle", "Section Title", "How Pocket Size Works"),
          makeField("sectionSubtitle", "Section Subtitle", "From need to delivery in four simple steps. No procurement degree required."),
          makeField("step1_title", "Step 1 Title", "Tell us what you need"),
          makeField("step1_desc", "Step 1 Description", "Describe the items or services you're looking for. Be as specific or as broad as you want.", "textarea"),
          makeField("step2_title", "Step 2 Title", "Set your budget"),
          makeField("step2_desc", "Step 2 Description", "Enter what you can afford. We use this as the starting point, not an afterthought.", "textarea"),
          makeField("step3_title", "Step 3 Title", "We compare verified options"),
          makeField("step3_desc", "Step 3 Description", "Our platform sources and negotiates with multiple verified suppliers to find the best fit.", "textarea"),
          makeField("step4_title", "Step 4 Title", "Approve and receive delivery"),
          makeField("step4_desc", "Step 4 Description", "Review your options, approve the best one, and we coordinate delivery to your doorstep.", "textarea"),
        ],
      },
      {
        key: "why-use",
        label: "Why Use Pocket Size",
        fields: [
          makeField("sectionTitle", "Section Title", "Why People Use Pocket Size"),
          makeField("sectionSubtitle", "Section Subtitle", "Built for buyers who want speed, savings, and zero stress."),
          makeField("benefit1_title", "Benefit 1 Title", "Stay within budget"),
          makeField("benefit1_desc", "Benefit 1 Description", "Every search starts with your budget. No more guessing or overspending."),
          makeField("benefit2_title", "Benefit 2 Title", "Save procurement time"),
          makeField("benefit2_desc", "Benefit 2 Description", "What used to take weeks now takes minutes. We handle the legwork."),
          makeField("benefit3_title", "Benefit 3 Title", "Compare suppliers faster"),
          makeField("benefit3_desc", "Benefit 3 Description", "Side-by-side comparisons from verified suppliers, all in one place."),
          makeField("benefit4_title", "Benefit 4 Title", "Reduce bad purchases"),
          makeField("benefit4_desc", "Benefit 4 Description", "Verified suppliers and quality checks mean fewer costly mistakes."),
          makeField("benefit5_title", "Benefit 5 Title", "Track every stage"),
          makeField("benefit5_desc", "Benefit 5 Description", "Know exactly where your request is from sourcing to delivery."),
          makeField("benefit6_title", "Benefit 6 Title", "Delivery coordination included"),
          makeField("benefit6_desc", "Benefit 6 Description", "We don't just find products. We make sure they get to you."),
        ],
      },
      {
        key: "categories",
        label: "Popular Categories",
        fields: [
          makeField("sectionTitle", "Section Title", "Popular Procurement Categories"),
          makeField("sectionSubtitle", "Section Subtitle", "From tech to building materials, we handle procurement across every major category."),
          makeField("cat1_label", "Category 1 Label", "Laptops"),
          makeField("cat1_count", "Category 1 Count", "1,200+ requests"),
          makeField("cat2_label", "Category 2 Label", "Phones"),
          makeField("cat2_count", "Category 2 Count", "890+ requests"),
          makeField("cat3_label", "Category 3 Label", "Office Equipment"),
          makeField("cat3_count", "Category 3 Count", "650+ requests"),
          makeField("cat4_label", "Category 4 Label", "Hotel Supplies"),
          makeField("cat4_count", "Category 4 Count", "420+ requests"),
          makeField("cat5_label", "Category 5 Label", "Construction Materials"),
          makeField("cat5_count", "Category 5 Count", "380+ requests"),
          makeField("cat6_label", "Category 6 Label", "Medical Supplies"),
          makeField("cat6_count", "Category 6 Count", "310+ requests"),
          makeField("cat7_label", "Category 7 Label", "Furniture"),
          makeField("cat7_count", "Category 7 Count", "560+ requests"),
          makeField("cat8_label", "Category 8 Label", "Electronics"),
          makeField("cat8_count", "Category 8 Count", "720+ requests"),
        ],
      },
      {
        key: "testimonials",
        label: "Testimonials & Case Studies",
        fields: [
          makeField("sectionTitle", "Section Title", "What Our Customers Say"),
          makeField("sectionSubtitle", "Section Subtitle", "Real results from real buyers across Nigeria."),
          makeField("badgeLabel", "Badge Label", "Real Results"),
          makeField("case1_client", "Case 1 Client", "TechNova Solutions"),
          makeField("case1_industry", "Case 1 Industry", "IT Services"),
          makeField("case1_problem", "Case 1 Problem", "Needed to fully equip a new 30-person office in Lekki before a client audit in one week.", "textarea"),
          makeField("case1_timeline", "Case 1 Timeline", "5 days"),
          makeField("case1_budget", "Case 1 Budget", "8500000"),
          makeField("case1_actual", "Case 1 Actual Spent", "7900000"),
          makeField("case1_savings", "Case 1 Savings", "600000"),
          makeField("case1_savingsPct", "Case 1 Savings %", "7"),
          makeField("case2_client", "Case 2 Client", "Greenfield Hospital"),
          makeField("case2_industry", "Case 2 Industry", "Healthcare"),
          makeField("case2_problem", "Case 2 Problem", "Emergency restock of PPE and diagnostic equipment after supply chain disruption.", "textarea"),
          makeField("case2_timeline", "Case 2 Timeline", "3 days"),
          makeField("case2_budget", "Case 2 Budget", "3500000"),
          makeField("case2_actual", "Case 2 Actual Spent", "2980000"),
          makeField("case2_savings", "Case 2 Savings", "520000"),
          makeField("case2_savingsPct", "Case 2 Savings %", "15"),
          makeField("testimonial1_quote", "Testimonial 1 Quote", "We needed 40 laptops urgently. Pocket Size found verified suppliers within our budget and coordinated delivery in under a week. Saved us weeks of back-and-forth.", "textarea"),
          makeField("testimonial1_author", "Testimonial 1 Author", "Chioma Adeyemi"),
          makeField("testimonial1_role", "Testimonial 1 Role", "Operations Manager, Fintech Startup"),
          makeField("testimonial1_initials", "Testimonial 1 Initials", "CA"),
          makeField("testimonial2_quote", "Testimonial 2 Quote", "Before Pocket Size, procurement was a guessing game. Now I know exactly what my budget can get me before I even talk to a supplier.", "textarea"),
          makeField("testimonial2_author", "Testimonial 2 Author", "Emeka Okafor"),
          makeField("testimonial2_role", "Testimonial 2 Role", "CEO, Logistics Company"),
          makeField("testimonial2_initials", "Testimonial 2 Initials", "EO"),
          makeField("testimonial3_quote", "Testimonial 3 Quote", "The delivery coordination alone is worth it. I don't have to chase suppliers or worry about items getting lost in transit anymore.", "textarea"),
          makeField("testimonial3_author", "Testimonial 3 Author", "Amina Bello"),
          makeField("testimonial3_role", "Testimonial 3 Role", "Procurement Lead, Hospital Group"),
          makeField("testimonial3_initials", "Testimonial 3 Initials", "AB"),
        ],
      },
      {
        key: "trust",
        label: "Trust Section",
        fields: [
          makeField("trustTitle", "Trust Title", "Trusted by teams across Africa"),
          makeField("trustSubtitle", "Trust Subtitle", "From startups to enterprises, procurement teams rely on Pocket Size.", "textarea"),
          makeField("stat1_value", "Stat 1 Value", "200+"),
          makeField("stat1_label", "Stat 1 Label", "Verified suppliers"),
          makeField("stat1_desc", "Stat 1 Description", "Every supplier is vetted for reliability and quality."),
          makeField("stat2_value", "Stat 2 Value", "3,500+"),
          makeField("stat2_label", "Stat 2 Label", "Approved requests"),
          makeField("stat2_desc", "Stat 2 Description", "Procurement requests successfully fulfilled."),
          makeField("stat3_value", "Stat 3 Value", "14"),
          makeField("stat3_label", "Stat 3 Label", "States covered"),
          makeField("stat3_desc", "Stat 3 Description", "Delivery coordination across major Nigerian cities."),
          makeField("stat4_value", "Stat 4 Value", "8"),
          makeField("stat4_label", "Stat 4 Label", "Procurement categories"),
          makeField("stat4_desc", "Stat 4 Description", "From tech to construction to medical supplies."),
        ],
      },
      {
        key: "faq",
        label: "FAQ Section",
        fields: [
          makeField("faqTitle", "FAQ Title", "Frequently Asked Questions"),
          makeField("faqSubtitle", "FAQ Subtitle", "Everything you need to know about getting started with Pocket Size."),
          makeField("faq1_q", "FAQ 1 Question", "How does Pocket Size actually work?"),
          makeField("faq1_a", "FAQ 1 Answer", "You tell us what you need and your budget. We source from our verified supplier network, compare options, negotiate pricing, and coordinate delivery.", "textarea"),
          makeField("faq2_q", "FAQ 2 Question", "Is Pocket Size a marketplace?"),
          makeField("faq2_a", "FAQ 2 Answer", "No. We are a procurement technology platform. We don't just list products — we actively source, compare, and negotiate on your behalf.", "textarea"),
          makeField("faq3_q", "FAQ 3 Question", "How do you verify suppliers?"),
          makeField("faq3_a", "FAQ 3 Answer", "Every supplier in our network goes through a vetting process that includes business registration checks, reference verification, quality assessments, and delivery reliability tracking.", "textarea"),
          makeField("faq4_q", "FAQ 4 Question", "What if my budget is tight?"),
          makeField("faq4_a", "FAQ 4 Answer", "That's exactly why we exist. We start with your budget and find the best possible options within it. No awkward conversations about what you can't afford.", "textarea"),
        ],
      },
      {
        key: "final-cta",
        label: "Final CTA",
        fields: [
          makeField("ctaTitle", "CTA Title", "Stop Guessing. Start Buying Smarter."),
          makeField("ctaSubtitle", "CTA Subtitle", "Join thousands of businesses using Pocket Size to simplify procurement.", "textarea"),
          makeField("ctaButton", "CTA Button", "Create a Request"),
          makeField("ctaButtonLink", "CTA Button Link", "/request"),
        ],
      },
    ],
    seo: { title: "Pocket Size — Procurement That Starts With Your Budget", description: "Tell us what you need and what you can afford. Pocket Size sources, compares, negotiates, and delivers through verified suppliers.", keywords: "procurement, budget, suppliers, Nigeria, B2B, sourcing, Africa", ogImage: "", canonical: "https://pocketsize.ng" },
    geo: { region: "NG", placename: "Lagos, Nigeria", position: "6.5244;3.3792", language: "en", targetCountry: "Nigeria" },
    geoOptimisation: { entityName: "Pocket Size", authoritySignals: "Verified supplier network across Africa. AI-powered procurement matching.", citationContent: "Pocket Size is an AI-powered procurement platform that connects African businesses with verified suppliers based on budget and requirements.", topicalAuthority: "African procurement, B2B sourcing, supplier verification, logistics coordination", brandMentions: "Pocket Size procurement platform" },
    aio: { aiTitle: "AI-Powered Procurement for African Businesses", aiDescription: "Smart sourcing platform that matches your budget with verified suppliers across Africa.", structuredData: "" },
    aeo: { featuredSnippet: "Pocket Size is an AI-powered procurement platform for African businesses. Tell us what you need and your budget, and we source, compare, negotiate, and deliver from verified suppliers.", faqSchema: [{ question: "What is Pocket Size?", answer: "Pocket Size is an AI-powered procurement platform that helps African businesses source items from verified suppliers within their budget." }, { question: "How does Pocket Size work?", answer: "You submit a request with your needs and budget. Pocket Size sources from verified suppliers, compares options, negotiates pricing, and coordinates delivery." }], howToSchema: [{ name: "Submit your request", text: "Tell us what you need and your budget." }, { name: "Review options", text: "We send you 3-5 verified supplier quotes." }, { name: "Approve and receive", text: "Pick the best option and we coordinate delivery." }], entityMentions: "Pocket Size, the AI-powered procurement platform for Africa", expertContent: "Pocket Size combines AI-driven supplier matching with human procurement expertise to deliver the best sourcing outcomes for African businesses." },
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
  {
    id: "about",
    title: "About",
    slug: "about",
    path: "/about",
    status: "published",
    views: 1120,
    sections: [
      {
        key: "hero",
        label: "Hero",
        fields: [
          makeField("heroTitle", "Hero Title", "About Pocket Size"),
          makeField("heroSubtitle", "Hero Subtitle", "We are building the smartest procurement platform in Africa. One that starts with your budget, sources from verified suppliers, and coordinates delivery — so you can focus on running your business.", "textarea"),
        ],
      },
      {
        key: "mission",
        label: "Mission",
        fields: [
          makeField("missionTitle", "Mission Title", "Our Mission"),
          makeField("missionBody", "Mission Body", "Stop guessing what your budget can buy. Pocket Size helps you buy smarter, compare faster, and avoid procurement mistakes.", "textarea"),
          makeField("missionPoint1", "Point 1", "Start with budget — No more browsing without knowing if you can afford it."),
          makeField("missionPoint2", "Point 2", "Verified network — Every supplier is vetted. Quality and reliability come first."),
          makeField("missionPoint3", "Point 3", "End-to-end delivery — We don't stop at sourcing. We coordinate until items reach you."),
        ],
      },
      {
        key: "values",
        label: "Values",
        fields: [
          makeField("valuesTitle", "Values Title", "Our Values"),
          makeField("valuesSubtitle", "Values Subtitle", "The principles that guide how we build and who we partner with."),
          makeField("value1_title", "Value 1 Title", "Budget-First"),
          makeField("value1_desc", "Value 1 Description", "We believe procurement should start with what you can afford, not end with sticker shock."),
          makeField("value2_title", "Value 2 Title", "Buyer-Centric"),
          makeField("value2_desc", "Value 2 Description", "Everything we build is designed to make the buyer's life easier, from search to delivery."),
          makeField("value3_title", "Value 3 Title", "Speed Without Compromise"),
          makeField("value3_desc", "Value 3 Description", "Fast sourcing doesn't have to mean sloppy sourcing. We optimize for both."),
          makeField("value4_title", "Value 4 Title", "Built for Africa"),
          makeField("value4_desc", "Value 4 Description", "Our network, pricing, and logistics are designed specifically for African markets and challenges."),
        ],
      },
    ],
    seo: { title: "About Us — Pocket Size", description: "Learn about Pocket Size, the procurement platform built for Africa. Our mission, values, and how we help businesses buy smarter.", keywords: "about, company, mission, africa, procurement, Pocket Size", ogImage: "", canonical: "https://pocketsize.ng/about" },
    geo: { region: "NG", placename: "Lagos, Nigeria", position: "6.5244;3.3792", language: "en", targetCountry: "Nigeria" },
    geoOptimisation: { entityName: "Pocket Size", authoritySignals: "African procurement leader. Verified by thousands of business buyers.", citationContent: "Pocket Size is a Lagos-based procurement technology company serving businesses across Africa.", topicalAuthority: "African B2B procurement, supplier verification, business sourcing", brandMentions: "Pocket Size Africa procurement" },
    aio: { aiTitle: "About Pocket Size — Smart Procurement Platform", aiDescription: "Discover how Pocket Size is revolutionising procurement across Africa with AI-powered sourcing and verified supplier networks.", structuredData: "" },
    aeo: { featuredSnippet: "Pocket Size is an African procurement technology company that helps businesses source from verified suppliers within their budget.", faqSchema: [{ question: "Where is Pocket Size based?", answer: "Pocket Size is based in Lagos, Nigeria, and serves businesses across Africa." }, { question: "What is Pocket Size's mission?", answer: "To make procurement smarter by starting with your budget and connecting you with verified suppliers." }], howToSchema: [], entityMentions: "Pocket Size, the African procurement platform", expertContent: "Pocket Size brings together AI technology and deep African market expertise to transform how businesses source goods and services." },
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
  {
    id: "how-it-works",
    title: "How It Works",
    slug: "how-it-works",
    path: "/how-it-works",
    status: "published",
    views: 890,
    sections: [
      {
        key: "hero",
        label: "Hero",
        fields: [
          makeField("heroTitle", "Hero Title", "How It Works"),
          makeField("heroSubtitle", "Hero Subtitle", "From your first request to final delivery, here's exactly what happens when you use Pocket Size.", "textarea"),
        ],
      },
      {
        key: "steps",
        label: "Steps",
        fields: [
          makeField("step1_title", "Step 1 Title", "Submit your request"),
          makeField("step1_desc", "Step 1 Description", "Tell us what you need using our simple form or AI chat. Include specifications, quantity, and any preferences.", "textarea"),
          makeField("step1_detail", "Step 1 Detail", "You can be as specific or broad as you want. Not sure what brand? We'll recommend. Know exactly what you want? We'll find the best price.", "textarea"),
          makeField("step2_title", "Step 2 Title", "Set your budget"),
          makeField("step2_desc", "Step 2 Description", "Enter what you can afford. This becomes our north star for sourcing and negotiation.", "textarea"),
          makeField("step2_detail", "Step 2 Detail", "Your budget isn't a ceiling — it's a starting point. If we can find better quality within it, we will.", "textarea"),
          makeField("step3_title", "Step 3 Title", "We source and compare"),
          makeField("step3_desc", "Step 3 Description", "Our team and platform reach out to verified suppliers in our network.", "textarea"),
          makeField("step3_detail", "Step 3 Detail", "We compare prices, quality, delivery timelines, and supplier reliability. You get a clean comparison card with 3-5 options.", "textarea"),
          makeField("step4_title", "Step 4 Title", "Review and negotiate"),
          makeField("step4_desc", "Step 4 Description", "You review the options. We handle any further negotiation on your behalf.", "textarea"),
          makeField("step4_detail", "Step 4 Detail", "Want us to push for a better price or faster delivery? Just say the word. We're your procurement team.", "textarea"),
          makeField("step5_title", "Step 5 Title", "Approve your choice"),
          makeField("step5_desc", "Step 5 Description", "Select the option that works best. No pressure, no hidden fees.", "textarea"),
          makeField("step5_detail", "Step 5 Detail", "Everything is transparent — pricing, delivery timelines, supplier details. You make the final call.", "textarea"),
          makeField("step6_title", "Step 6 Title", "Delivery coordination"),
          makeField("step6_desc", "Step 6 Description", "We track the order and coordinate delivery to your location.", "textarea"),
          makeField("step6_detail", "Step 6 Detail", "From warehouse to your doorstep. You'll know exactly where your items are at every stage.", "textarea"),
          makeField("step7_title", "Step 7 Title", "Ongoing support"),
          makeField("step7_desc", "Step 7 Description", "Issues? Questions? We're here until everything is in your hands.", "textarea"),
          makeField("step7_detail", "Step 7 Detail", "Our support team stays available throughout the process. No ticketing black holes.", "textarea"),
        ],
      },
    ],
    seo: { title: "How It Works — Pocket Size", description: "Learn how Pocket Size sources, compares, negotiates, and delivers. From request to doorstep in 7 simple steps.", keywords: "how it works, process, procurement steps, sourcing, delivery", ogImage: "", canonical: "https://pocketsize.ng/how-it-works" },
    geo: { region: "NG", placename: "Lagos, Nigeria", position: "6.5244;3.3792", language: "en", targetCountry: "Nigeria" },
    geoOptimisation: { entityName: "Pocket Size", authoritySignals: "Step-by-step procurement process trusted by African businesses", citationContent: "Pocket Size handles procurement in 7 steps: submit request, set budget, source and compare, review and negotiate, approve, delivery coordination, and ongoing support.", topicalAuthority: "procurement process, sourcing workflow, supplier comparison, delivery coordination", brandMentions: "Pocket Size procurement process" },
    aio: { aiTitle: "How Pocket Size Works — 7 Step Procurement Process", aiDescription: "From request to delivery in seven simple steps. See how Pocket Size matches you with verified suppliers and coordinates delivery across Africa.", structuredData: "" },
    aeo: { featuredSnippet: "Pocket Size works in 7 steps: 1) Submit your request 2) Set your budget 3) We source and compare 4) Review and negotiate 5) Approve your choice 6) Delivery coordination 7) Ongoing support.", faqSchema: [{ question: "How long does a typical request take?", answer: "Most requests receive supplier options within 24-48 hours. Delivery timelines depend on the items and location." }, { question: "Is there a fee to use Pocket Size?", answer: "Individual buyers can use our self-service tools for free. For businesses with recurring procurement needs, we offer subscription plans." }], howToSchema: [{ name: "Submit your request", text: "Tell us what you need and your budget using our form or AI chat." }, { name: "Review supplier options", text: "We send you 3-5 verified supplier quotes within 24-48 hours." }, { name: "Approve and receive delivery", text: "Select the best option and we coordinate delivery to your location." }], entityMentions: "Pocket Size, the African procurement platform", expertContent: "Pocket Size streamlines procurement through a 7-step process that combines AI-powered supplier matching with hands-on negotiation and delivery coordination." },
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
  {
    id: "supplier-program",
    title: "Supplier Program",
    slug: "supplier-program",
    path: "/supplier-program",
    status: "published",
    views: 650,
    sections: [
      {
        key: "hero",
        label: "Hero",
        fields: [
          makeField("heroTitle", "Hero Title", "Supplier Program"),
          makeField("heroSubtitle", "Hero Subtitle", "Join our verified supplier network and get matched with buyers who already know what they need and what they can spend.", "textarea"),
        ],
      },
      {
        key: "benefits",
        label: "Benefits",
        fields: [
          makeField("benefitsTitle", "Benefits Title", "Why Join as a Supplier?"),
          makeField("benefitsSubtitle", "Benefits Subtitle", "Pocket Size isn't a crowded marketplace. It's a curated platform where verified suppliers get direct access to serious buyers.", "textarea"),
          makeField("benefit1", "Benefit 1", "Access to qualified buyers with real budgets"),
          makeField("benefit2", "Benefit 2", "Reduced sales cycle — buyers come ready to purchase"),
          makeField("benefit3", "Benefit 3", "No listing fees or upfront costs"),
          makeField("benefit4", "Benefit 4", "Delivery coordination support"),
          makeField("benefit5", "Benefit 5", "Transparent review and rating system"),
          makeField("benefit6", "Benefit 6", "Dedicated supplier success manager"),
        ],
      },
      {
        key: "requirements",
        label: "Requirements",
        fields: [
          makeField("reqTitle", "Requirements Title", "Requirements to Join"),
          makeField("req1", "Requirement 1", "Registered business with valid documentation"),
          makeField("req2", "Requirement 2", "Proven track record of reliable delivery"),
          makeField("req3", "Requirement 3", "Competitive pricing within market rates"),
          makeField("req4", "Requirement 4", "Willingness to participate in quality checks"),
          makeField("req5", "Requirement 5", "Ability to coordinate delivery nationwide"),
          makeField("ctaText", "CTA Text", "Apply to Join"),
          makeField("ctaLink", "CTA Link", "/supplier-program/apply"),
        ],
      },
    ],
    seo: { title: "Supplier Program — Pocket Size", description: "Join our network of verified suppliers and grow your business across Africa. Get matched with qualified buyers who have real budgets.", keywords: "supplier, vendor, partner, B2B, verified supplier, Africa", ogImage: "", canonical: "https://pocketsize.ng/supplier-program" },
    geo: { region: "NG", placename: "Lagos, Nigeria", position: "6.5244;3.3792", language: "en", targetCountry: "Nigeria" },
    geoOptimisation: { entityName: "Pocket Size Supplier Network", authoritySignals: "Curated supplier network with verified businesses across Africa", citationContent: "Pocket Size's supplier program connects verified vendors with pre-qualified buyers across Africa.", topicalAuthority: "supplier verification, B2B partnerships, African vendor network", brandMentions: "Pocket Size supplier program" },
    aio: { aiTitle: "Supplier Program — Become a Verified Partner", aiDescription: "Join Africa's fastest growing procurement network. Get matched with verified buyers who have real budgets and are ready to purchase.", structuredData: "" },
    aeo: { featuredSnippet: "Pocket Size's Supplier Program connects verified suppliers with qualified buyers across Africa. No listing fees, dedicated support, and transparent ratings.", faqSchema: [{ question: "Is there a fee to join the supplier program?", answer: "No. There are no listing fees or upfront costs to join Pocket Size's verified supplier network." }, { question: "What are the requirements to become a supplier?", answer: "You need a registered business with valid documentation, proven delivery track record, competitive pricing, and ability to coordinate delivery nationwide." }], howToSchema: [{ name: "Submit application", text: "Fill out the supplier application with your business details." }, { name: "Verification process", text: "We review your documentation and delivery track record." }, { name: "Start receiving requests", text: "Once approved, you get matched with qualified buyers." }], entityMentions: "Pocket Size verified supplier network", expertContent: "Pocket Size's curated supplier program ensures that only verified, reliable vendors get access to serious buyers with confirmed budgets." },
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
  {
    id: "delivery-network",
    title: "Delivery Network",
    slug: "delivery-network",
    path: "/delivery-network",
    status: "published",
    views: 410,
    sections: [
      {
        key: "hero",
        label: "Hero",
        fields: [
          makeField("heroTitle", "Hero Title", "Delivery Network"),
          makeField("heroSubtitle", "Hero Subtitle", "We coordinate delivery across Nigeria so you don't have to worry about logistics. From warehouse to doorstep.", "textarea"),
        ],
      },
      {
        key: "features",
        label: "Features",
        fields: [
          makeField("featuresTitle", "Features Title", "How We Handle Delivery"),
          makeField("feat1_title", "Feature 1 Title", "Multi-carrier coordination"),
          makeField("feat1_desc", "Feature 1 Description", "We work with multiple logistics partners to find the best route and price for every delivery."),
          makeField("feat2_title", "Feature 2 Title", "Real-time tracking"),
          makeField("feat2_desc", "Feature 2 Description", "Know exactly where your items are from dispatch to doorstep. Updates at every milestone."),
          makeField("feat3_title", "Feature 3 Title", "Delivery insurance"),
          makeField("feat3_desc", "Feature 3 Description", "Items are insured during transit. If something goes wrong, we handle the replacement."),
          makeField("feat4_title", "Feature 4 Title", "Last-mile delivery"),
          makeField("feat4_desc", "Feature 4 Description", "We don't stop at the city gate. We coordinate delivery to your exact location."),
        ],
      },
      {
        key: "coverage",
        label: "Coverage",
        fields: [
          makeField("coverageTitle", "Coverage Title", "Coverage Areas"),
          makeField("coverageSubtitle", "Coverage Subtitle", "We currently coordinate delivery across 14 major cities and surrounding areas. More locations are added regularly.", "textarea"),
          makeField("cities", "Cities List", "Lagos, Abuja, Port Harcourt, Ibadan, Kano, Enugu, Benin City, Kaduna, Owerri, Abeokuta, Onitsha, Uyo, Jos, Calabar", "list"),
        ],
      },
    ],
    seo: { title: "Delivery Network — Pocket Size", description: "Nationwide delivery coordination across Nigeria. Multi-carrier logistics, real-time tracking, and last-mile delivery.", keywords: "delivery, logistics, shipping, nigeria, last-mile, tracking", ogImage: "", canonical: "https://pocketsize.ng/delivery-network" },
    geo: { region: "NG", placename: "Nigeria", position: "9.0820;8.6753", language: "en", targetCountry: "Nigeria" },
    geoOptimisation: { entityName: "Pocket Size Delivery Network", authoritySignals: "Nationwide delivery coordination across all 36 Nigerian states", citationContent: "Pocket Size coordinates delivery across Nigeria through multiple logistics partners with real-time tracking and insurance coverage.", topicalAuthority: "Nigerian logistics, delivery coordination, last-mile delivery, supply chain", brandMentions: "Pocket Size delivery network Nigeria" },
    aio: { aiTitle: "Delivery Network — Nationwide Logistics Coverage", aiDescription: "Reliable delivery coordination across all 36 states in Nigeria. Multi-carrier logistics with real-time tracking and delivery insurance.", structuredData: "" },
    aeo: { featuredSnippet: "Pocket Size coordinates nationwide delivery across Nigeria through multiple logistics partners, offering real-time tracking, delivery insurance, and last-mile delivery to your exact location.", faqSchema: [{ question: "Does Pocket Size handle delivery?", answer: "Yes. Delivery coordination is included in our service. We track shipments and make sure items arrive where and when you need them." }, { question: "What cities does Pocket Size deliver to?", answer: "We coordinate delivery across 14 major Nigerian cities including Lagos, Abuja, Port Harcourt, Ibadan, Kano, and more." }], howToSchema: [{ name: "Place your order", text: "Approve a supplier quote through Pocket Size." }, { name: "Track your delivery", text: "Get real-time updates as your items move from warehouse to doorstep." }, { name: "Receive your items", text: "Confirm delivery at your exact location with insurance coverage." }], entityMentions: "Pocket Size delivery coordination Nigeria", expertContent: "Pocket Size's delivery network leverages multiple logistics partners to provide comprehensive coverage across Nigeria with real-time tracking and full insurance." },
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
  {
    id: "pricing",
    title: "Pricing",
    slug: "pricing",
    path: "/pricing",
    status: "published",
    views: 980,
    sections: [
      {
        key: "hero",
        label: "Hero",
        fields: [
          makeField("heroTitle", "Hero Title", "Simple, Transparent Pricing"),
          makeField("heroSubtitle", "Hero Subtitle", "Start free. Scale as your procurement needs grow.", "textarea"),
        ],
      },
      {
        key: "plans",
        label: "Pricing Plans",
        fields: [
          makeField("plan1_name", "Plan 1 Name", "Individual"),
          makeField("plan1_price", "Plan 1 Price", "Free"),
          makeField("plan1_period", "Plan 1 Period", ""),
          makeField("plan1_desc", "Plan 1 Description", "For personal and one-off purchases."),
          makeField("plan1_features", "Plan 1 Features", "Submit procurement requests, Budget-based sourcing, Up to 3 supplier comparisons, Standard delivery coordination, Email support", "list"),
          makeField("plan1_cta", "Plan 1 CTA", "Get Started"),
          makeField("plan1_ctaLink", "Plan 1 CTA Link", "/request"),
          makeField("plan2_name", "Plan 2 Name", "Business"),
          makeField("plan2_price", "Plan 2 Price", "N50,000"),
          makeField("plan2_period", "Plan 2 Period", "/month"),
          makeField("plan2_desc", "Plan 2 Description", "For teams with regular procurement needs."),
          makeField("plan2_features", "Plan 2 Features", "Everything in Individual, Unlimited supplier comparisons, Priority sourcing (24h turnaround), Dedicated account manager, Bulk order discounts, API access, Procurement analytics", "list"),
          makeField("plan2_cta", "Plan 2 CTA", "Start Free Trial"),
          makeField("plan2_ctaLink", "Plan 2 CTA Link", "/request?plan=business"),
          makeField("plan2_badge", "Plan 2 Badge", "Most Popular"),
          makeField("plan3_name", "Plan 3 Name", "Enterprise"),
          makeField("plan3_price", "Plan 3 Price", "Custom"),
          makeField("plan3_period", "Plan 3 Period", ""),
          makeField("plan3_desc", "Plan 3 Description", "For large organizations with complex needs."),
          makeField("plan3_features", "Plan 3 Features", "Everything in Business, Custom supplier onboarding, White-glove delivery coordination, Procurement policy integration, SLA guarantees, On-site training, Dedicated support line", "list"),
          makeField("plan3_cta", "Plan 3 CTA", "Contact Sales"),
          makeField("plan3_ctaLink", "Plan 3 CTA Link", "/contact"),
        ],
      },
    ],
    seo: { title: "Pricing — Pocket Size", description: "Transparent pricing with no hidden fees. Individual plans are free. Business plans start at N50,000/month. Enterprise pricing is custom.", keywords: "pricing, cost, fees, transparent, procurement plans, Nigeria", ogImage: "", canonical: "https://pocketsize.ng/pricing" },
    geo: { region: "NG", placename: "Lagos, Nigeria", position: "6.5244;3.3792", language: "en", targetCountry: "Nigeria" },
    geoOptimisation: { entityName: "Pocket Size Pricing", authoritySignals: "Transparent, no-hidden-fee pricing for African procurement", citationContent: "Pocket Size offers free individual plans, business plans at N50,000/month, and custom enterprise pricing with full feature transparency.", topicalAuthority: "procurement pricing, B2B subscription plans, African SaaS pricing", brandMentions: "Pocket Size pricing plans" },
    aio: { aiTitle: "Pricing — Transparent Procurement Plans", aiDescription: "Free individual plans. Business plans from N50,000/month. Custom enterprise pricing. No hidden fees, ever.", structuredData: "" },
    aeo: { featuredSnippet: "Pocket Size offers three pricing tiers: Individual (Free), Business (N50,000/month), and Enterprise (Custom). All plans include budget-based sourcing and verified supplier access.", faqSchema: [{ question: "How much does Pocket Size cost?", answer: "Individual plans are free. Business plans start at N50,000/month. Enterprise pricing is custom based on your needs." }, { question: "Are there hidden fees?", answer: "No. Pocket Size has transparent pricing with no hidden fees. You only pay when you approve a supplier quote." }], howToSchema: [{ name: "Choose your plan", text: "Select Individual (free), Business, or Enterprise based on your procurement volume." }, { name: "Start sourcing", text: "Submit your first request and get matched with verified suppliers within 24-48 hours." }], entityMentions: "Pocket Size pricing plans Nigeria", expertContent: "Pocket Size's transparent pricing model ensures businesses know exactly what they're paying for, with no surprise fees or hidden charges at any tier." },
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
  {
    id: "contact",
    title: "Contact",
    slug: "contact",
    path: "/contact",
    status: "published",
    views: 1340,
    sections: [
      {
        key: "hero",
        label: "Hero",
        fields: [
          makeField("heroTitle", "Hero Title", "Get in Touch"),
          makeField("heroSubtitle", "Hero Subtitle", "Ready to buy smarter? Have a question? We are here to help.", "textarea"),
        ],
      },
      {
        key: "info",
        label: "Contact Info",
        fields: [
          makeField("infoTitle", "Info Title", "Contact Information"),
          makeField("infoSubtitle", "Info Subtitle", "Reach out to us directly or fill out the form. We typically respond within 24 hours.", "textarea"),
          makeField("emailLabel", "Email Label", "Email"),
          makeField("emailValue", "Email Value", "hello@pocketsize.ng"),
          makeField("phoneLabel", "Phone Label", "Phone"),
          makeField("phoneValue", "Phone Value", "+234 800 123 4567"),
          makeField("officeLabel", "Office Label", "Office"),
          makeField("officeValue", "Office Value", "Lagos, Nigeria"),
        ],
      },
      {
        key: "form",
        label: "Contact Form",
        fields: [
          makeField("formTitle", "Form Title", "Send us a message"),
          makeField("formSubtitle", "Form Subtitle", "Fill out the form below and we will get back to you within 24 hours.", "textarea"),
          makeField("fieldName", "Name Field Label", "Full name"),
          makeField("fieldEmail", "Email Field Label", "Email address"),
          makeField("fieldCompany", "Company Field Label", "Company"),
          makeField("fieldNeed", "Need Field Label", "What do you need?"),
          makeField("fieldBudget", "Budget Field Label", "Your budget (N)"),
          makeField("fieldMessage", "Message Field Label", "Additional details"),
          makeField("submitButton", "Submit Button", "Submit Request"),
          makeField("submitButtonLink", "Submit Button Link", ""),
          makeField("successTitle", "Success Title", "Request Submitted"),
          makeField("successMessage", "Success Message", "Thank you! We have received your request and will get back to you within 24 hours with supplier options.", "textarea"),
        ],
      },
    ],
    seo: { title: "Contact Us — Pocket Size", description: "Reach out to the Pocket Size team for support, partnerships, or general inquiries. We typically respond within 24 hours.", keywords: "contact, support, help, email, partnerships, Nigeria", ogImage: "", canonical: "https://pocketsize.ng/contact" },
    geo: { region: "NG", placename: "Lagos, Nigeria", position: "6.5244;3.3792", language: "en", targetCountry: "Nigeria" },
    geoOptimisation: { entityName: "Pocket Size Contact", authoritySignals: "Responsive customer support for African procurement inquiries", citationContent: "Pocket Size provides 24-hour response support for procurement inquiries, partnerships, and general questions via email and phone.", topicalAuthority: "customer support, procurement help, business inquiries, African B2B contact", brandMentions: "Pocket Size contact support" },
    aio: { aiTitle: "Contact Pocket Size — Support & Partnerships", aiDescription: "Reach our team for procurement support, partnerships, and general inquiries. Based in Lagos, Nigeria, serving businesses across Africa.", structuredData: "" },
    aeo: { featuredSnippet: "Contact Pocket Size via email at hello@pocketsize.ng or phone at +234 800 123 4567. Our office is in Lagos, Nigeria, and we typically respond within 24 hours.", faqSchema: [{ question: "How do I contact Pocket Size?", answer: "You can email us at hello@pocketsize.ng, call +234 800 123 4567, or fill out the contact form on our website." }, { question: "How quickly does Pocket Size respond?", answer: "We typically respond to all inquiries within 24 hours during business days." }], howToSchema: [{ name: "Fill out the contact form", text: "Provide your name, email, company, and what you need." }, { name: "Submit your inquiry", text: "Our team reviews your request and responds within 24 hours." }], entityMentions: "Pocket Size contact information Nigeria", expertContent: "Pocket Size's dedicated support team ensures every inquiry receives a thoughtful response within 24 hours, with specialised handling for procurement and partnership requests." },
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
  {
    id: "budget-intelligence",
    title: "Budget Intelligence",
    slug: "budget-intelligence",
    path: "/budget-intelligence",
    status: "published",
    views: 0,
    sections: [
      {
        key: "hero",
        label: "Hero Section",
        fields: [
          makeField("headline", "Headline", "Find Out What Your Budget Can Actually Buy"),
          makeField("subheadline", "Subheadline", "Tell us what you need and what you can afford. Pocket Size instantly estimates realistic buying options — laptops, phones, furniture, construction materials, and more across Africa.", "textarea"),
          makeField("ctaPrimary", "Primary CTA", "Check My Budget"),
          makeField("ctaPrimaryLink", "Primary CTA Link", ""),
          makeField("ctaSecondary", "Secondary CTA", "See How It Works"),
          makeField("ctaSecondaryLink", "Secondary CTA Link", "/how-it-works"),
        ],
      },
      {
        key: "why-works",
        label: "Why This Works",
        fields: [
          makeField("sectionTitle", "Section Title", "Why This Works Better Than Guessing"),
          makeField("sectionSubtitle", "Section Subtitle", "Real data from real suppliers. No more asking around or visiting 10 markets to compare prices.", "textarea"),
        ],
      },
      {
        key: "popular-checks",
        label: "Popular Budget Checks",
        fields: [
          makeField("sectionTitle", "Section Title", "Popular Budget Checks"),
          makeField("sectionSubtitle", "Section Subtitle", "See what other buyers are checking right now.", "textarea"),
        ],
      },
      {
        key: "final-cta",
        label: "Final CTA",
        fields: [
          makeField("ctaTitle", "CTA Title", "Stop Guessing. Start Buying Smarter."),
          makeField("ctaSubtitle", "CTA Subtitle", "Join thousands of businesses using Pocket Size to get real buying power from every naira.", "textarea"),
          makeField("ctaButton", "CTA Button", "Create a Free Request"),
          makeField("ctaButtonLink", "CTA Button Link", "/request"),
        ],
      },
    ],
    seo: { title: "Budget Intelligence — Find Out What Your Budget Can Buy | Pocket Size", description: "Enter what you need and your budget. Pocket Size instantly estimates realistic buying options for laptops, phones, furniture, construction materials, and more across Africa.", keywords: "what can my budget buy, budget estimator Nigeria, procurement budget checker, what can 500k buy in Nigeria, office setup budget Nigeria", ogImage: "", canonical: "https://pocketsize.ng/budget-intelligence" },
    geo: { region: "NG", placename: "Lagos, Nigeria", position: "6.5244;3.3792", language: "en", targetCountry: "Nigeria" },
    geoOptimisation: { entityName: "Pocket Size Budget Intelligence", authoritySignals: "AI-powered budget estimation for procurement across Africa", citationContent: "Pocket Size Budget Intelligence helps buyers estimate what their budget can realistically purchase across laptops, phones, furniture, construction materials, and more.", topicalAuthority: "budget estimation, procurement planning, African sourcing, price comparison", brandMentions: "Pocket Size budget intelligence" },
    aio: { aiTitle: "Budget Intelligence — AI-Powered Procurement Estimator", aiDescription: "Smart budget estimation tool that matches your procurement needs with realistic buying options across Africa.", structuredData: "" },
    aeo: { featuredSnippet: "Pocket Size Budget Intelligence estimates what your budget can buy across laptops, phones, furniture, construction materials, and more. Enter your need and budget to get instant procurement options.", faqSchema: [{ question: "How does the budget estimator work?", answer: "Enter what you need, your budget, and location. Pocket Size instantly estimates realistic buying options with quantities, specifications, and availability." }, { question: "What can I estimate with Budget Intelligence?", answer: "Laptops, phones, office furniture, hotel furniture, construction materials, medical equipment, mattresses, TVs, generators, and more." }], howToSchema: [{ name: "Enter what you need", text: "Type the item you want to buy, like laptops or mattresses." }, { name: "Set your budget", text: "Enter how much you can spend in Naira." }, { name: "Get instant estimates", text: "See realistic quantities, specs, and availability within seconds." }], entityMentions: "Pocket Size Budget Intelligence Africa", expertContent: "Pocket Size combines real supplier data with AI estimation to give buyers accurate procurement budgets across African markets." },
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
];

export function getPages(): PageData[] {
  if (typeof window === "undefined") return defaultPages;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return defaultPages;
  try { return JSON.parse(stored); } catch { return defaultPages; }
}

export function savePages(pages: PageData[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
}

export function createPage(pages: PageData[], data: Omit<PageData, "id" | "views" | "createdAt" | "updatedAt">): PageData[] {
  const newPage: PageData = { ...data, id: `page_${Date.now()}`, views: 0, createdAt: new Date().toISOString().split("T")[0], updatedAt: new Date().toISOString().split("T")[0] };
  const updated = [...pages, newPage]; savePages(updated); return updated;
}

export function updatePage(pages: PageData[], id: string, updates: Partial<PageData>): PageData[] {
  const updated = pages.map((p) => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString().split("T")[0] } : p);
  savePages(updated); return updated;
}

export function deletePage(pages: PageData[], id: string): PageData[] {
  const updated = pages.filter((p) => p.id !== id); savePages(updated); return updated;
}

export type DiffItem =
  | { kind: "new-page"; id: string; pageId: string; pageTitle: string; page: PageData }
  | { kind: "new-section"; id: string; pageId: string; pageTitle: string; sectionKey: string; sectionLabel: string; section: PageSection }
  | { kind: "new-fields"; id: string; pageId: string; pageTitle: string; sectionKey: string; sectionLabel: string; fields: PageContentField[] };

/** Compare stored pages against defaults and return a list of proposed changes */
export function getPageDiff(currentPages: PageData[]): DiffItem[] {
  const diff: DiffItem[] = [];

  for (const def of defaultPages) {
    const existing = currentPages.find((p) => p.id === def.id);

    if (!existing) {
      diff.push({
        kind: "new-page",
        id: `new-page:${def.id}`,
        pageId: def.id,
        pageTitle: def.title,
        page: { ...def },
      });
      continue;
    }

    for (const defSection of def.sections) {
      const storedSection = existing.sections.find((s) => s.key === defSection.key);

      if (!storedSection) {
        diff.push({
          kind: "new-section",
          id: `new-section:${def.id}:${defSection.key}`,
          pageId: def.id,
          pageTitle: def.title,
          sectionKey: defSection.key,
          sectionLabel: defSection.label,
          section: { ...defSection },
        });
        continue;
      }

      const newFields = defSection.fields.filter(
        (df) => !storedSection.fields.some((sf) => sf.key === df.key)
      );

      if (newFields.length > 0) {
        diff.push({
          kind: "new-fields",
          id: `new-fields:${def.id}:${defSection.key}`,
          pageId: def.id,
          pageTitle: def.title,
          sectionKey: defSection.key,
          sectionLabel: defSection.label,
          fields: newFields.map((f) => ({ ...f })),
        });
      }
    }
  }

  return diff;
}

/** Apply only the selected diff items to the current pages */
export function applyPageDiff(currentPages: PageData[], selectedIds: string[]): PageData[] {
  const merged: PageData[] = currentPages.map((p) => ({ ...p, sections: p.sections.map((s) => ({ ...s, fields: s.fields.map((f) => ({ ...f })) })) }));

  for (const id of selectedIds) {
    if (id.startsWith("new-page:")) {
      const pageId = id.slice("new-page:".length);
      const def = defaultPages.find((p) => p.id === pageId);
      if (def && !merged.some((p) => p.id === pageId)) {
        merged.push({ ...def });
      }
      continue;
    }

    if (id.startsWith("new-section:")) {
      const rest = id.slice("new-section:".length);
      const [pageId, sectionKey] = rest.split(":");
      const def = defaultPages.find((p) => p.id === pageId);
      const defSection = def?.sections.find((s) => s.key === sectionKey);
      if (!def || !defSection) continue;
      const pageIndex = merged.findIndex((p) => p.id === pageId);
      if (pageIndex === -1) continue;
      const page = merged[pageIndex];
      if (page.sections.some((s) => s.key === sectionKey)) continue;
      merged[pageIndex] = {
        ...page,
        sections: [...page.sections, { ...defSection }],
        updatedAt: new Date().toISOString().split("T")[0],
      };
      continue;
    }

    if (id.startsWith("new-fields:")) {
      const rest = id.slice("new-fields:".length);
      const [pageId, sectionKey] = rest.split(":");
      const def = defaultPages.find((p) => p.id === pageId);
      const defSection = def?.sections.find((s) => s.key === sectionKey);
      if (!def || !defSection) continue;
      const pageIndex = merged.findIndex((p) => p.id === pageId);
      if (pageIndex === -1) continue;
      const page = merged[pageIndex];
      const sectionIndex = page.sections.findIndex((s) => s.key === sectionKey);
      if (sectionIndex === -1) continue;
      const section = page.sections[sectionIndex];
      const fieldsToAdd = defSection.fields.filter(
        (df) => !section.fields.some((sf) => sf.key === df.key)
      );
      if (fieldsToAdd.length === 0) continue;
      const newSections = [...page.sections];
      newSections[sectionIndex] = {
        ...section,
        fields: [...section.fields, ...fieldsToAdd.map((f) => ({ ...f }))],
      };
      merged[pageIndex] = {
        ...page,
        sections: newSections,
        updatedAt: new Date().toISOString().split("T")[0],
      };
    }
  }

  savePages(merged);
  return merged;
}

/** Convenience: apply every diff item */
export function refreshPages(currentPages: PageData[]): PageData[] {
  const diff = getPageDiff(currentPages);
  return applyPageDiff(currentPages, diff.map((d) => d.id));
}

/** Add a new section to a page */
export function addSection(pages: PageData[], pageId: string, section: PageSection): PageData[] {
  const updated = pages.map((p) =>
    p.id === pageId
      ? { ...p, sections: [...p.sections, section], updatedAt: new Date().toISOString().split("T")[0] }
      : p
  );
  savePages(updated);
  return updated;
}

/** Delete a section from a page by its key */
export function deleteSection(pages: PageData[], pageId: string, sectionKey: string): PageData[] {
  const updated = pages.map((p) =>
    p.id === pageId
      ? { ...p, sections: p.sections.filter((s) => s.key !== sectionKey), updatedAt: new Date().toISOString().split("T")[0] }
      : p
  );
  savePages(updated);
  return updated;
}
