import type { ProcurementOption } from "./ProcurementOptionCard";

function cleanNeed(need: string): string {
  return need.toLowerCase().trim();
}

function parseBudget(budgetStr: string): number {
  const num = parseInt(budgetStr.replace(/[^0-9]/g, ""), 10);
  return isNaN(num) ? 0 : num;
}

function formatNaira(n: number): string {
  return "₦" + n.toLocaleString("en-NG");
}

export interface AnalysisResult {
  need: string;
  budget: string;
  options: ProcurementOption[];
  recommendation: string;
  insight: string;
}

const laptopRefurbOptions: ProcurementOption[] = [
  { id: "l1", productName: "Dell Latitude 5400", quantity: "18–22 units", specification: "Core i5 / 8GB / 256GB SSD", condition: "Grade A UK Used", budgetFit: "Strong Match", availability: "High" },
  { id: "l2", productName: "HP EliteBook 840 G5", quantity: "15–18 units", specification: "Core i5 / 8GB / 256GB SSD", condition: "Grade A UK Used", budgetFit: "Good Match", availability: "Medium" },
  { id: "l3", productName: "Lenovo ThinkPad T490", quantity: "14–17 units", specification: "Core i5 / 8GB / 256GB SSD", condition: "Grade A UK Used", budgetFit: "Good Match", availability: "Medium" },
];

const laptopNewOptions: ProcurementOption[] = [
  { id: "l4", productName: "Dell Latitude 5530", quantity: "10–12 units", specification: "Core i5-12th Gen / 16GB / 512GB SSD", condition: "Brand New", budgetFit: "Strong Match", availability: "High" },
  { id: "l5", productName: "HP ProBook 450 G9", quantity: "9–11 units", specification: "Core i5-12th Gen / 16GB / 512GB SSD", condition: "Brand New", budgetFit: "Good Match", availability: "Medium" },
  { id: "l6", productName: "Lenovo V15 G3", quantity: "11–13 units", specification: "Core i5-12th Gen / 8GB / 512GB SSD", condition: "Brand New", budgetFit: "Strong Match", availability: "High" },
];

const chairOptions: ProcurementOption[] = [
  { id: "c1", productName: "Ergonomic Mesh Office Chair", quantity: "45–55 units", specification: "Adjustable lumbar / Mesh back / 120kg capacity", condition: "New", budgetFit: "Strong Match", availability: "High" },
  { id: "c2", productName: "Executive Leather Office Chair", quantity: "30–35 units", specification: "Genuine leather / High back / Tilt lock", condition: "New", budgetFit: "Good Match", availability: "Medium" },
  { id: "c3", productName: "Standard Visitor Chair", quantity: "60–70 units", specification: "Steel frame / Plastic seat / Stackable", condition: "New", budgetFit: "Strong Match", availability: "High" },
];

const cementOptions: ProcurementOption[] = [
  { id: "ce1", productName: "Dangote 3X Cement (50kg)", quantity: "95–110 bags", specification: "Grade 42.5R / High strength", condition: "New", budgetFit: "Strong Match", availability: "High" },
  { id: "ce2", productName: "Lafarge Elephant Cement (50kg)", quantity: "90–100 bags", specification: "Grade 42.5 / Consistent quality", condition: "New", budgetFit: "Good Match", availability: "Medium" },
  { id: "ce3", productName: "BUA Cement (50kg)", quantity: "100–115 bags", specification: "Grade 42.5R / Competitive pricing", condition: "New", budgetFit: "Strong Match", availability: "High" },
];

const furnitureOptions: ProcurementOption[] = [
  { id: "f1", productName: "Hotel Room Standard Package", quantity: "8–10 rooms", specification: "Bed / Nightstand / Wardrobe / Desk / Chair", condition: "New", budgetFit: "Good Match", availability: "Medium" },
  { id: "f2", productName: "Budget Hotel Room Package", quantity: "12–15 rooms", specification: "Bed / Nightstand / Wardrobe", condition: "New", budgetFit: "Strong Match", availability: "High" },
  { id: "f3", productName: "Premium Hotel Room Package", quantity: "5–7 rooms", specification: "King bed / Upholstered / Smart TV stand", condition: "New", budgetFit: "Tight Match", availability: "Low" },
];

const medicalOptions: ProcurementOption[] = [
  { id: "m1", productName: "Basic Diagnostic Kit", quantity: "8–10 sets", specification: "BP monitor / Stethoscope / Thermometer / Pulse ox", condition: "New", budgetFit: "Strong Match", availability: "High" },
  { id: "m2", productName: "Patient Monitoring Station", quantity: "3–4 units", specification: "Multi-parameter monitor / Stand / Accessories", condition: "New", budgetFit: "Good Match", availability: "Medium" },
  { id: "m3", productName: "Autoclave Sterilizer (Medium)", quantity: "2–3 units", specification: "18L / Digital / Class B", condition: "New", budgetFit: "Good Match", availability: "Medium" },
];

const phoneOptions: ProcurementOption[] = [
  { id: "p1", productName: "Samsung Galaxy A54 (128GB)", quantity: "25–30 units", specification: "6.4\" AMOLED / 8GB RAM / 50MP camera", condition: "New", budgetFit: "Strong Match", availability: "High" },
  { id: "p2", productName: "iPhone 13 (128GB)", quantity: "12–15 units", specification: "6.1\" OLED / A15 chip / Dual camera", condition: "New", budgetFit: "Good Match", availability: "Medium" },
  { id: "p3", productName: "Redmi Note 13 Pro (256GB)", quantity: "35–40 units", specification: "6.67\" AMOLED / 8GB RAM / 200MP camera", condition: "New", budgetFit: "Strong Match", availability: "High" },
];

const constructionOptions: ProcurementOption[] = [
  { id: "co1", productName: "Reinforcement Steel (12mm)", quantity: "180–200 lengths", specification: "Grade 60 / 12m length / TMT bars", condition: "New", budgetFit: "Strong Match", availability: "High" },
  { id: "co2", productName: "Granite (3/4 inch)", quantity: "25–30 tons", specification: "Hard rock / Machine crushed", condition: "New", budgetFit: "Good Match", availability: "Medium" },
  { id: "co3", productName: "Sharp Sand", quantity: "35–40 tons", specification: "Washed / Free from clay", condition: "New", budgetFit: "Strong Match", availability: "High" },
];

const mattressOptions: ProcurementOption[] = [
  { id: "ma1", productName: "Standard Spring Mattress (6x6)", quantity: "18–22 units", specification: "10-inch / Bonnell spring / Quilted fabric", condition: "New", budgetFit: "Strong Match", availability: "High" },
  { id: "ma2", productName: "Orthopedic Memory Foam (6x6)", quantity: "12–15 units", specification: "8-inch / High-density foam / Zip cover", condition: "New", budgetFit: "Good Match", availability: "Medium" },
  { id: "ma3", productName: "Premium Pocket Spring (6x6)", quantity: "8–10 units", specification: "12-inch / Individual coils / Pillow top", condition: "New", budgetFit: "Tight Match", availability: "Medium" },
];

const tvOptions: ProcurementOption[] = [
  { id: "tv1", productName: "Hisense 43\" Smart LED TV", quantity: "18–22 units", specification: "4K UHD / Android TV / HDR10 / 43-inch", condition: "New", budgetFit: "Strong Match", availability: "High" },
  { id: "tv2", productName: "Samsung 50\" Crystal UHD", quantity: "12–15 units", specification: "4K / Tizen OS / HDR / 50-inch", condition: "New", budgetFit: "Good Match", availability: "Medium" },
  { id: "tv3", productName: "LG 55\" OLED Smart TV", quantity: "6–8 units", specification: "4K OLED / webOS / Dolby Vision / 55-inch", condition: "New", budgetFit: "Tight Match", availability: "Low" },
];

const generatorOptions: ProcurementOption[] = [
  { id: "g1", productName: "Sumec Firman 2.8KVA Generator", quantity: "15–18 units", specification: "Manual start / 15L tank / Petrol", condition: "New", budgetFit: "Strong Match", availability: "High" },
  { id: "g2", productName: "Elepaq 3.5KVA Generator", quantity: "10–12 units", specification: "Key start / 18L tank / Petrol / AVR", condition: "New", budgetFit: "Good Match", availability: "Medium" },
  { id: "g3", productName: "Perkins 5KVA Diesel Generator", quantity: "4–5 units", specification: "Electric start / Diesel / Soundproof canopy", condition: "New", budgetFit: "Tight Match", availability: "Medium" },
];

const defaultOptions: ProcurementOption[] = [
  { id: "d1", productName: "Standard Procurement Package A", quantity: "Varies", specification: "Mid-range quality / Local suppliers", condition: "Varies", budgetFit: "Good Match", availability: "High" },
  { id: "d2", productName: "Standard Procurement Package B", quantity: "Varies", specification: "Premium quality / Verified suppliers", condition: "Varies", budgetFit: "Good Match", availability: "Medium" },
  { id: "d3", productName: "Standard Procurement Package C", quantity: "Varies", specification: "Value option / Bulk discount", condition: "Varies", budgetFit: "Strong Match", availability: "High" },
];

function wantsNew(detail: string): boolean {
  const d = detail.toLowerCase();
  return d.includes("new") || d.includes("brand new") || d.includes("latest") || d.includes("2024") || d.includes("2025");
}

function wantsRefurbished(detail: string): boolean {
  const d = detail.toLowerCase();
  return d.includes("used") || d.includes("refurbished") || d.includes("uk used") || d.includes("tokunbo") || d.includes("second hand");
}

function getRecommendations(need: string, detail: string, budget: number): { recommendation: string; insight: string } {
  const n = cleanNeed(need);

  if (n.includes("laptop")) {
    if (wantsNew(detail)) {
      return {
        recommendation: `Your budget of ${formatNaira(budget)} can secure new business-grade laptops with modern processors and extended warranties.`,
        insight: `For brand-new models, consider increasing quantity flexibility or splitting across Dell, HP, and Lenovo to compare per-unit pricing.`,
      };
    }
    if (budget < 3000000 && !wantsNew(detail)) {
      return {
        recommendation: `Your budget is realistic for Grade A refurbished business laptops. These offer solid performance, warranty, and significant savings over new units.`,
        insight: `Increasing your budget by approximately ${formatNaira(600000)} could unlock newer refurbished models or a small batch of new entry-level units.`,
      };
    }
    return {
      recommendation: `Your budget of ${formatNaira(budget)} is suitable for high-quality refurbished business laptops with solid performance and warranty.`,
      insight: `If you specifically need brand-new units, you may need to reduce quantity by 30–40% or increase budget by ${formatNaira(2000000)}.`,
    };
  }

  if (n.includes("phone") || n.includes("mobile")) {
    return {
      recommendation: `Your budget covers a range of smartphones from mid-tier Samsung and Xiaomi to limited iPhone quantities.`,
      insight: `For bulk phone orders above 30 units, suppliers typically offer 5–8% volume discounts and extended warranty packages.`,
    };
  }

  if (n.includes("chair") || n.includes("office")) {
    return {
      recommendation: `Your budget allows for a mix of ergonomic and standard chairs. We recommend prioritizing ergonomic chairs for long-hour staff.`,
      insight: `Bulk orders above 50 units typically unlock 8–12% volume discounts from verified furniture suppliers.`,
    };
  }

  if (n.includes("cement") || n.includes("construction")) {
    return {
      recommendation: `Your budget covers quality construction materials. Consider coordinating delivery with your project timeline to avoid storage costs.`,
      insight: `Delivery costs can be reduced by 15–20% when coordinating with nearby construction projects for shared logistics.`,
    };
  }

  if (n.includes("mattress")) {
    return {
      recommendation: `Your budget covers a range of mattresses from standard spring to orthopedic memory foam. The standard spring option gives you the highest quantity within budget.`,
      insight: `For hotel or hostel bulk orders, suppliers often offer fabric customization and branded tags at no extra cost above 15 units.`,
    };
  }

  if (n.includes("tv") || n.includes("television") || n.includes("screen")) {
    return {
      recommendation: `Your budget covers smart LED TVs from Hisense and Samsung. For the best value-per-inch, the 43-inch Hisense option offers the highest quantity within budget.`,
      insight: `Bulk TV orders typically include wall-mount brackets and HDMI cables. Ask suppliers about extended warranty bundles for orders above 10 units.`,
    };
  }

  if (n.includes("generator") || n.includes("gen")) {
    return {
      recommendation: `Your budget covers petrol generators in the 2.8KVA to 3.5KVA range. For longer runtime and lower fuel costs, consider the diesel option in smaller quantities.`,
      insight: `Petrol generators have higher availability but diesel units offer better fuel efficiency. Factor in fuel type availability in your location.`,
    };
  }

  if (n.includes("furniture") || n.includes("hotel")) {
    return {
      recommendation: `Your budget fits a mid-tier hotel furniture package. We recommend the Standard Package for the best balance of durability and cost.`,
      insight: `Ordering in batches of 10+ rooms typically unlocks free installation and a 12-month maintenance warranty.`,
    };
  }

  if (n.includes("medical") || n.includes("hospital") || n.includes("clinic")) {
    return {
      recommendation: `Your budget covers essential diagnostic and monitoring equipment. Prioritize diagnostic kits for immediate operational impact.`,
      insight: `Medical equipment procurement benefits from phased delivery — order critical items first, then expand as budget allows.`,
    };
  }

  return {
    recommendation: `Your budget of ${formatNaira(budget)} opens several procurement paths. We recommend starting with the strongest match for immediate value.`,
    insight: `A 10–15% budget buffer typically improves supplier selection and reduces delivery risk on first-time procurement.`,
  };
}

export function analyzeBudget(need: string, detail: string, budgetStr: string): AnalysisResult {
  const budget = parseBudget(budgetStr);
  const n = cleanNeed(need);

  let options: ProcurementOption[];

  if (n.includes("laptop")) {
    if (wantsNew(detail)) {
      options = laptopNewOptions;
    } else if (wantsRefurbished(detail) || budget < 5000000) {
      options = laptopRefurbOptions;
    } else {
      options = laptopRefurbOptions;
    }
  } else if (n.includes("phone") || n.includes("mobile")) {
    options = phoneOptions;
  } else if (n.includes("mattress")) {
    options = mattressOptions;
  } else if (n.includes("tv") || n.includes("television") || n.includes("screen")) {
    options = tvOptions;
  } else if (n.includes("generator") || n.includes("gen ")) {
    options = generatorOptions;
  } else if (n.includes("chair") || n.includes("office chair")) {
    options = chairOptions;
  } else if (n.includes("cement") || n.includes("construction")) {
    options = n.includes("construction") ? constructionOptions : cementOptions;
  } else if (n.includes("furniture") || n.includes("hotel")) {
    options = furnitureOptions;
  } else if (n.includes("medical") || n.includes("hospital") || n.includes("clinic")) {
    options = medicalOptions;
  } else {
    options = defaultOptions;
  }

  const { recommendation, insight } = getRecommendations(need, detail, budget);

  return {
    need,
    budget: formatNaira(budget),
    options,
    recommendation,
    insight,
  };
}
