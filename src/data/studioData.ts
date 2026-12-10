export type ServiceCategoryName = "Social Media" | "Software" | "Website" | "Other";
export type BillingCycleOption = "Monthly" | "Yearly" | "Not Decided";

export interface StudioService {
  id: "social-media" | "software" | "website";
  num: string;
  title: string;
  category: "Social Media" | "Software" | "Website";
  shortDesc: string;
  description: string;
  deliverables: string[];
  monthlyPrice: string;
  annualPrice: string;
  note?: string;
}

export interface PricingPlan {
  id: "social-media" | "software" | "website";
  serviceName: "Social Media" | "Software" | "Website";
  name: string;
  monthlyPrice: string;
  monthlyAmount: number;
  annualPrice: string;
  annualAmount: number;
  description: string;
  note?: string;
}

export interface PortfolioProject {
  id: string;
  num: string;
  name: string;
  url: string;
  displayUrl: string;
  category: string;
  description: string;
  allowLivePreview: boolean;
}

export interface WhyChooseItem {
  num: string;
  title: string;
  description: string;
}

export interface TestimonialSlot {
  id: string;
  slotLabel: string;
  customerName: string;
  businessName: string;
  feedback: string;
  rating: number | null;
  imageUrl?: string;
  isPlaceholder: boolean;
}

/**
 * OFFICIAL SERVICES — ONLY the three core offerings (Social Media, Software, Website).
 * All previous legacy services have been completely removed.
 */
export const STUDIO_SERVICES: StudioService[] = [
  {
    id: "social-media",
    num: "01",
    title: "Social Media",
    category: "Social Media",
    shortDesc:
      "Creative social media solutions to build brand identity, improve engagement and maintain a professional online presence.",
    description:
      "Consistent, art-directed visual communication tailored for your brand channels—crafted to strengthen recognition, elevate daily engagement, and present a cohesive public identity.",
    deliverables: [
      "Cohesive visual direction across active social channels",
      "Designed feed posts, carousels & story layouts",
      "Brand-aligned visual consistency & content structure",
      "Monthly (₹1,999/month) or Yearly (₹9,999/year) engagement",
    ],
    monthlyPrice: "₹1,999",
    annualPrice: "₹9,999",
  },
  {
    id: "software",
    num: "02",
    title: "Software",
    category: "Software",
    shortDesc:
      "Smart software solutions designed to streamline business operations, improve productivity and support business growth.",
    description:
      "Purpose-built business software, billing platforms, and operational interfaces designed around real team workflows—reducing friction and bringing clarity to everyday operations.",
    deliverables: [
      "Workflow-driven business & operational software",
      "Billing, POS & structured data management tools",
      "Clean, intuitive interface architecture for teams",
      "Monthly (₹3,999/month) or Yearly (₹12,999/year) engagement",
    ],
    monthlyPrice: "₹3,999",
    annualPrice: "₹12,999",
  },
  {
    id: "website",
    num: "03",
    title: "Website",
    category: "Website",
    shortDesc:
      "Professional, modern, responsive websites designed to establish an online presence and deliver exceptional user experiences.",
    description:
      "Thoughtfully structured, fast-loading websites engineered for desktop and mobile clarity—combining refined visual typography, smooth navigation, and dependable lead capture.",
    deliverables: [
      "Custom responsive desktop & mobile web architecture",
      "Editorial visual hierarchy & fast page performance",
      "Contact & project inquiry capture integration",
      "Monthly (₹2,999/month) or Yearly (₹13,999/year) · Excludes domain charges",
    ],
    monthlyPrice: "₹2,999",
    annualPrice: "₹13,999",
    note: "Domain charges are excluded from the Website package.",
  },
];

/**
 * OFFICIAL PRICING — ONLY Social Media, Software, and Website.
 * Zero old pricing packages, discounts, or invented tiers.
 */
export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "social-media",
    serviceName: "Social Media",
    name: "Social Media",
    monthlyPrice: "₹1,999",
    monthlyAmount: 1999,
    annualPrice: "₹9,999",
    annualAmount: 9999,
    description:
      "Creative social media solutions to build brand identity, improve engagement and maintain a professional online presence.",
  },
  {
    id: "software",
    serviceName: "Software",
    name: "Software",
    monthlyPrice: "₹3,999",
    monthlyAmount: 3999,
    annualPrice: "₹12,999",
    annualAmount: 12999,
    description:
      "Smart software solutions designed to streamline business operations, improve productivity and support business growth.",
  },
  {
    id: "website",
    serviceName: "Website",
    name: "Website",
    monthlyPrice: "₹2,999",
    monthlyAmount: 2999,
    annualPrice: "₹13,999",
    annualAmount: 13999,
    description:
      "Professional, modern, responsive websites designed to establish an online presence and deliver exceptional user experiences.",
    note: "Domain charges are excluded from the Website package.",
  },
];

export const OFFICIAL_PACKAGE_VALUES: Record<string, number> = {
  "Social Media (Annual)": 9999,
  "Social Media (Yearly)": 9999,
  "Social Media (Monthly)": 1999,
  "Social Media": 9999,
  "Software (Annual)": 12999,
  "Software (Yearly)": 12999,
  "Software (Monthly)": 3999,
  Software: 12999,
  "Website (Annual)": 13999,
  "Website (Yearly)": 13999,
  "Website (Monthly)": 2999,
  Website: 13999,
};

export function getOfficialPackageValue(packageName?: string): number {
  if (!packageName) return 0;
  if (OFFICIAL_PACKAGE_VALUES[packageName] !== undefined) {
    return OFFICIAL_PACKAGE_VALUES[packageName];
  }
  const normalized = packageName.toLowerCase();
  const isMonthly = normalized.includes("month");
  if (normalized.includes("social")) return isMonthly ? 1999 : 9999;
  if (normalized.includes("software")) return isMonthly ? 3999 : 12999;
  if (normalized.includes("website") || normalized.includes("web")) return isMonthly ? 2999 : 13999;
  return 0;
}

/**
 * OUR WORKS — ALL FIVE GENUINE PORTFOLIO PROJECTS.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "arasan-gold-and-silver",
    num: "01",
    name: "Arasan Gold and Silver",
    url: "https://www.arasangoldandsilver.com/",
    displayUrl: "arasangoldandsilver.com",
    category: "Jewellery / Business Website",
    description:
      "A refined business website built for a heritage gold and silver jewellery brand—balancing visual prestige with effortless browsing on desktop and mobile.",
    allowLivePreview: true,
  },
  {
    id: "sack-apparels",
    num: "02",
    name: "SACK Apparels",
    url: "https://sackapparels.netlify.app/",
    displayUrl: "sackapparels.netlify.app",
    category: "Fashion / E-commerce",
    description:
      "A contemporary fashion storefront designed around crisp imagery, clear collection navigation, and seamless product exploration across screen sizes.",
    allowLivePreview: true,
  },
  {
    id: "thurika-school-of-arts",
    num: "03",
    name: "Thurika School of Arts",
    url: "https://thurikaschoolofarts.netlify.app/",
    displayUrl: "thurikaschoolofarts.netlify.app",
    category: "Education / Creative Platform",
    description:
      "An expressive creative education web platform presenting fine arts programs, admissions information, and studio culture with warmth and clarity.",
    allowLivePreview: true,
  },
  {
    id: "editable-creative-studio",
    num: "04",
    name: "Editable Creative Studio",
    url: "https://www.editablecompany.co.in/",
    displayUrl: "editablecompany.co.in",
    category: "Creative Agency / Company Website",
    description:
      "Our own creative technology studio website—bringing together clear service architecture, portfolio showcase, and direct client inquiry workflows.",
    allowLivePreview: true,
  },
  {
    id: "kwickbill-pro",
    num: "05",
    name: "KwickBill Pro",
    url: "https://kwickbill-pro.ai.studio/",
    displayUrl: "kwickbill-pro.ai.studio",
    category: "Software / Billing and POS Application",
    description:
      "A fast, focused billing and point-of-sale software application engineered to simplify retail invoicing, checkout workflows, and daily operational tracking.",
    allowLivePreview: true,
  },
];

/**
 * WHY CHOOSE US — Genuine studio strengths, zero fabricated metrics.
 */
export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    num: "01",
    title: "Creative approach",
    description:
      "Every project starts with thoughtful art direction—shaped around your audience and business character rather than recycled templates.",
  },
  {
    num: "02",
    title: "Modern design",
    description:
      "Clean visual hierarchy, deliberate spacing, and refined typography ensure your digital presence feels credible and enduring.",
  },
  {
    num: "03",
    title: "Technology-driven solutions",
    description:
      "We pair visual craft with solid modern web and software engineering so interfaces work dependably in everyday real-world use.",
  },
  {
    num: "04",
    title: "Responsive development",
    description:
      "Each layout is composed intentionally for mobile, tablet, and desktop screens—never shrunk down as an afterthought.",
  },
  {
    num: "05",
    title: "Business-focused thinking",
    description:
      "Design choices serve clear business goals: establishing trust, simplifying daily workflows, and turning visitors into real inquiries.",
  },
];

/**
 * CUSTOMER TESTIMONIALS — Editable placeholders only until verified client reviews are supplied.
 */
export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: "testimonial-slot-01",
    slotLabel: "Client Review Slot 01 · Editable Placeholder",
    customerName: "[Customer Name]",
    businessName: "[Business Name · Website Client]",
    feedback:
      "Verified client feedback will appear here once submitted. Edit this slot in studioData.ts with the client's genuine review, name, business, verified rating, and optional photo.",
    rating: null,
    isPlaceholder: true,
  },
  {
    id: "testimonial-slot-02",
    slotLabel: "Client Review Slot 02 · Editable Placeholder",
    customerName: "[Customer Name]",
    businessName: "[Business Name · Software Client]",
    feedback:
      "Verified client feedback will appear here once submitted. Replace this placeholder with an authentic statement describing how our software improved their daily operations.",
    rating: null,
    isPlaceholder: true,
  },
  {
    id: "testimonial-slot-03",
    slotLabel: "Client Review Slot 03 · Editable Placeholder",
    customerName: "[Customer Name]",
    businessName: "[Business Name · Social Media Client]",
    feedback:
      "Verified client feedback will appear here once submitted. Update this slot with genuine remarks from a verified social media client.",
    rating: null,
    isPlaceholder: true,
  },
];

export const COMPANY_INFO = {
  name: "Editable Creative Studio",
  website: "https://www.editablecompany.co.in/",
  email: "editablecreativestudio@gmail.com",
  phone: "+91 76049 69891",
  whatsappNumber: "917604969891",
  instagram: "https://www.instagram.com/editablecompany.co.in",
  instagramHandle: "@editablecompany.co.in",
  linkedin: "https://www.linkedin.com/company/editablecompany",
  location: "Chennai, India — Serving Clients Globally",
  founder: "Bharanidharan",
};

export function resolvePlanFromParams(
  serviceParam: string | null,
  packageParam: string | null
): { service: ServiceCategoryName; billing: BillingCycleOption } {
  const rawService = (serviceParam || "").toLowerCase().trim();
  const rawPkg = (packageParam || "").toLowerCase().trim();

  let service: ServiceCategoryName = "Website";
  if (rawService.includes("social") || rawPkg.includes("social")) {
    service = "Social Media";
  } else if (rawService.includes("software") || rawPkg.includes("software")) {
    service = "Software";
  } else if (rawService.includes("web") || rawPkg.includes("web")) {
    service = "Website";
  } else if (rawService === "other") {
    service = "Other";
  }

  let billing: BillingCycleOption = "Not Decided";
  if (rawPkg === "monthly" || rawPkg.includes("month")) {
    billing = "Monthly";
  } else if (
    rawPkg === "yearly" ||
    rawPkg === "annual" ||
    rawPkg.includes("year") ||
    rawPkg.includes("annual")
  ) {
    billing = "Yearly";
  }

  return { service, billing };
}
