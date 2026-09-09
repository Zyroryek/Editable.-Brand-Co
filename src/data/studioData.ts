export interface PackageItem {
  id: string;
  num: string;
  name: string;
  price: string;
  pricePeriod?: string;
  target: string;
  turnaround: string;
  badge?: string;
  isFeatured?: boolean;
  desc: string;
  includes: string[];
  ctaText: string;
  ctaParam: string;
  category: "sprint" | "specialized" | "care";
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface LabProject {
  id: string;
  title: string;
  category: string;
  tagline: string;
  status: string;
  tags: string[];
}

export const BRAND_TO_WEBSITE_SYSTEM: ProcessStep[] = [
  {
    step: "01",
    title: "Discover & Identity",
    subtitle: "Strategic Foundations",
    description: "Brand strategy, logo system, color theory, and typographic rules engineered to anchor your position in the market.",
    deliverables: ["Brand Core & Positioning", "Primary & Secondary Logos", "Color Harmony & Contrast Matrix", "Typography Hierarchy Guide"]
  },
  {
    step: "02",
    title: "Digital Architecture",
    subtitle: "UX Research & Interface",
    description: "User flows, wireframing, high-fidelity UI/UX, and scalable design systems built in Figma with production-grade intent.",
    deliverables: ["Information Architecture", "Interactive Wireframes", "High-Fidelity Component Tokens", "Figma Clickable Prototype"]
  },
  {
    step: "03",
    title: "Engineering & Web",
    subtitle: "Full-Stack Craft",
    description: "Clean, responsive web development, CMS integration, and rigorous performance optimization built for speed and conversions.",
    deliverables: ["Modern React & Tailwind Codebase", "Sub-second Page Loads", "Automated Lead Routing Forms", "Comprehensive Technical SEO"]
  },
  {
    step: "04",
    title: "Kinetic Layer",
    subtitle: "Motion & Micro-interactions",
    description: "Logo animations, UI micro-interactions, and motion branding that make digital interfaces feel alive and tactile.",
    deliverables: ["Animated 2D/3D Logo Stingers", "Physics-based Hover Cues", "Lottie Web-ready JSON", "Launch Video Teaser"]
  },
  {
    step: "05",
    title: "Launch & Care",
    subtitle: "Zero-Downtime Deployment",
    description: "Zero-downtime deployment, technical SEO verification, DNS configuration, and ongoing monthly optimization.",
    deliverables: ["Production Edge Deployment", "Automated Backups & Monitoring", "Analytics & Conversion Setup", "Ongoing Monthly Iterations"]
  }
];

export const PRODUCTIZED_SPRINTS: PackageItem[] = [
  {
    id: "brand-starter",
    num: "01",
    name: "Brand Starter Sprint",
    price: "₹15,000",
    target: "Small businesses, local leaders & personal brands",
    turnaround: "7–10 Days",
    desc: "A focused, razor-sharp brand identity package designed to establish immediate market credibility.",
    includes: [
      "Primary, secondary & submark logo kit",
      "Curated color palette, typography hierarchy & Brand Guidelines PDF",
      "Social media launch kit (profile assets, banner templates, post templates)",
      "Ready-to-use vector & raster assets (SVG, PNG, EPS)"
    ],
    ctaText: "Launch Brand",
    ctaParam: "brand-starter",
    category: "sprint"
  },
  {
    id: "digital-web",
    num: "02",
    name: "Digital Web Sprint",
    price: "₹35,000",
    target: "Businesses needing a modern, conversion-focused digital hub",
    turnaround: "2–3 Weeks",
    desc: "A custom, ultra-fast website engineered from wireframe to deployment to transform casual visitors into high-intent clients.",
    includes: [
      "Custom UI/UX design (Figma wireframes to polished high-fidelity)",
      "Production-ready responsive website development",
      "Inquiry capture form & automated lead routing",
      "Core Technical SEO, performance optimization & security setup",
      "Launch support & DNS configuration"
    ],
    ctaText: "Build Website",
    ctaParam: "digital-web",
    category: "sprint"
  },
  {
    id: "startup-launch-kit",
    num: "03",
    name: "The Startup Launch Kit",
    price: "₹75,000",
    target: "Funded startups & ambitious founders taking zero-to-one leaps",
    turnaround: "3–5 Weeks",
    badge: "Most Popular • All-in-One Engine",
    isFeatured: true,
    desc: "Our flagship end-to-end creative system combining complete brand identity, full-stack website, kinetic motion, and founder deck.",
    includes: [
      "Complete Identity: Logo suite, guidelines & comprehensive visual language",
      "Full UI/UX: User journey mapping, interactive prototypes, desktop & mobile screens",
      "Production Web: Multi-page high-performance site or conversion engine",
      "Motion Suite: Kinetic logo reveal, interactive UI transitions & launch video snippet",
      "Founder Launch Pack: Pitch deck template & social announcement kit"
    ],
    ctaText: "Book Studio Kickoff",
    ctaParam: "startup-launch-kit",
    category: "sprint"
  },
  {
    id: "product-design",
    num: "04",
    name: "Product & SaaS UI/UX Sprint",
    price: "₹60,000",
    target: "Software companies, dashboards, mobile apps & SaaS platforms",
    turnaround: "Custom Sprint",
    desc: "Rigorous product design system for intricate web applications, multi-tier software dashboards, and mobile platforms.",
    includes: [
      "UX research, information architecture & multi-step user flows",
      "Complete web/mobile app interface design (Figma)",
      "Scalable design system & reusable component tokens",
      "Interactive clickable prototype for user testing",
      "Frictionless developer handoff package"
    ],
    ctaText: "Design Product",
    ctaParam: "product-design",
    category: "sprint"
  }
];

export const SPECIALIZED_OFFERINGS: PackageItem[] = [
  {
    id: "ux-audit",
    num: "01",
    name: "48-Hour UI/UX Audit",
    price: "₹12,000",
    target: "Teams looking for immediate heuristic clarity on conversion bottlenecks",
    turnaround: "48 Hours",
    desc: "Frictionless review for existing apps and websites to locate drop-offs and unlock immediate UX improvements.",
    includes: [
      "Comprehensive heuristic evaluation of current digital touchpoints",
      "Funnel conversion drop-off & usability friction analysis",
      "Visual hierarchy, typographic contrast & accessibility breakdown",
      "3–5 high-impact redesigned Figma screen concepts for critical flows",
      "Recorded video walkthrough with actionable implementation roadmap"
    ],
    ctaText: "Request UX Audit",
    ctaParam: "ux-audit",
    category: "specialized"
  },
  {
    id: "motion-branding",
    num: "02",
    name: "Motion Branding & Identity",
    price: "₹18,000",
    target: "Brands ready to stand out in feeds, presentations & interactive interfaces",
    turnaround: "1–2 Weeks",
    desc: "Make your brand move. Bespoke kinetic branding that injects energy, rhythm, and memorability into every screen.",
    includes: [
      "Animated 2D/3D logo stingers with custom sound design cues",
      "Kinetic typography in motion & broadcast title templates",
      "Social media & reel motion kit (lower thirds, transitions, callouts)",
      "Web-ready Lottie JSON & lightweight vector animation files",
      "High-res alpha video formats (Apple ProRes 4444 & WebM)"
    ],
    ctaText: "Animate Brand",
    ctaParam: "motion-branding",
    category: "specialized"
  },
  {
    id: "agency-partner",
    num: "03",
    name: "White-Label Agency Partner",
    price: "Custom Retainer",
    target: "Overloaded creative agencies & engineering shops requiring elastic capacity",
    turnaround: "Dedicated Sprint Capacity",
    desc: "On-demand UI/UX, motion, and web execution for agencies needing top-tier output under strict client white-labeling.",
    includes: [
      "Dedicated creative sprint capacity plugged directly into your team",
      "Strict bilateral NDA protection & white-label client presentation delivery",
      "Direct communication in your Slack, Discord, or project management tool",
      "Flexible rollover hours for variable agency pipeline demands",
      "Seamless Figma file standards matching your agency design token style"
    ],
    ctaText: "Partner with Us",
    ctaParam: "agency-partner",
    category: "specialized"
  }
];

export const EDITABLE_CARE_TIERS: PackageItem[] = [
  {
    id: "basic-care",
    num: "01",
    name: "Basic Care",
    price: "₹3,000",
    pricePeriod: "/ month",
    target: "Static brand sites needing ongoing health, security, and minor content updates",
    turnaround: "Ongoing Monthly",
    desc: "Reliable foundation care keeping your digital home fast, secure, up-to-date, and glitch-free.",
    includes: [
      "Monthly CMS text & image revisions (up to 2 hrs)",
      "Software, CMS & dependency security updates",
      "Weekly off-site backups & 24/7 uptime monitoring",
      "Standard email support with guaranteed resolution"
    ],
    ctaText: "Subscribe to Basic Care",
    ctaParam: "basic-care",
    category: "care"
  },
  {
    id: "growth-care",
    num: "02",
    name: "Growth Care",
    price: "₹7,500",
    pricePeriod: "/ month",
    target: "Active brands testing marketing campaigns, launches, and content",
    turnaround: "Ongoing Monthly",
    badge: "Recommended • Active Growth",
    isFeatured: true,
    desc: "Active creative velocity for businesses launching regular campaigns, tweaking funnels, and shipping fresh content.",
    includes: [
      "Everything in Basic Care included",
      "Up to 6 hours of monthly design, UI/UX, or frontend tasks",
      "Creation of new landing page sections and campaign banners",
      "Mobile UX improvements & speed tuning",
      "Priority 48-hour SLA response window"
    ],
    ctaText: "Subscribe to Growth Care",
    ctaParam: "growth-care",
    category: "care"
  },
  {
    id: "studio-partner",
    num: "03",
    name: "Studio Partner",
    price: "₹18,000",
    pricePeriod: "/ month",
    target: "Funded startups needing a plug-and-play creative technology squad",
    turnaround: "Ongoing Monthly",
    desc: "An embedded creative technology team delivering continuous product iterations, motion graphics, and rapid execution.",
    includes: [
      "Dedicated creative allocation (up to 16 hrs/month)",
      "Continuous product UI iterations, landing page variants, and web builds",
      "Monthly marketing motion assets & promotional graphics",
      "Direct Slack/WhatsApp channel with the Creative Director",
      "24-hour turnaround on critical fixes"
    ],
    ctaText: "Retain Studio Partner",
    ctaParam: "studio-partner",
    category: "care"
  }
];

export const ALL_PACKAGES: PackageItem[] = [
  ...PRODUCTIZED_SPRINTS,
  ...SPECIALIZED_OFFERINGS,
  ...EDITABLE_CARE_TIERS
];

export function getPackageByParam(param: string | null): PackageItem | undefined {
  if (!param) return undefined;
  const clean = param.toLowerCase().trim();
  return ALL_PACKAGES.find(p => 
    p.id.toLowerCase() === clean || 
    p.ctaParam.toLowerCase() === clean ||
    p.name.toLowerCase().includes(clean)
  );
}

export const LABS_PROJECTS: LabProject[] = [
  {
    id: "lab-01",
    title: "Editable Brand Kit Generator",
    category: "SaaS Utility",
    tagline: "Algorithmic color harmony, typographic scale matrices, and vector asset generation in under 60 seconds.",
    status: "Alpha / In Active Development",
    tags: ["Generative Design", "Design Tokens", "TypeScript"]
  },
  {
    id: "lab-02",
    title: "Production UI Kits & Design Tokens",
    category: "Design System",
    tagline: "Headless Figma-to-code design system engine synchronizing CSS variables directly to production React components.",
    status: "Beta Testing",
    tags: ["Figma Tokens", "Tailwind v4", "Component Library"]
  },
  {
    id: "lab-03",
    title: "Pre-engineered Website Starter Systems",
    category: "Web Architecture",
    tagline: "Ultra-opinionated edge templates with built-in analytics, zero-CLS typography, and automated lead capture.",
    status: "R&D Prototype",
    tags: ["Full-Stack", "Edge Compute", "Motion React"]
  }
];

