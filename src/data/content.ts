import { ASSETS } from './assets';

export const BRAND = {
  name: 'Editable Creative Studio',
  wordmark: 'editable',
  tagline: 'Bringing Purpose to Pixels.',
  manifesto:
    'We design digital artifacts that endure. Zero clutter. Zero boilerplate. Just pure intention.',
  heroSubline: 'UI/UX Design · Website Development · Video Editing · Custom Software',
  locationShort: 'Kanchipuram, Tamil Nadu, India',
  phoneDisplay: '+91 79044 99815',
  phoneRaw: '917904499815',
  phoneHref: 'tel:+917904499815',
  secondaryPhoneDisplay: '+91 7604969891',
  secondaryPhoneRaw: '917604969891',
  secondaryPhoneHref: 'tel:+917604969891',
  email: 'editablecreativestudio@gmail.com',
  website: 'https://editablecompany.co.in/',
  linkedin: 'https://www.linkedin.com/company/editable-creative-studio',
  founded: '2025',
  copyright: '© 2025 Editable Creative Studio. All rights reserved.',
  responseNote: 'Custom quote within 1 business day.',
} as const;

export const NAV_LINKS = [
  { id: 'services', label: 'Services', href: '#/services', page: 'services' as const },
  { id: 'works', label: 'Works', href: '#/works', page: 'works' as const },
  { id: 'about', label: 'About', href: '#/about', page: 'about' as const },
  { id: 'team', label: 'Team', href: '#internship', page: 'home' as const },
  { id: 'contact', label: 'Enquiry', href: '#contact', page: 'home' as const },
] as const;

export const SECTION_DOTS = [
  { id: 'hero', label: 'Intro' },
  { id: 'customers', label: 'Clients' },
  { id: 'services', label: 'Services' },
  { id: 'work-preview', label: 'Selected Work' },
  { id: 'why-editable', label: 'Why Editable' },
  { id: 'process', label: 'Process' },
  { id: 'tech-craft', label: 'Tech & Craft' },
  { id: 'internship', label: 'Team & Internship' },
  { id: 'contact', label: 'Enquiry' },
] as const;

export const CLIENT_HIGHLIGHTS = [
  {
    value: '10',
    suffix: '+',
    label: 'Happy Customers',
    subline: 'Founders, retail brands & teams',
    featured: true,
  },
  {
    value: '4',
    suffix: '',
    label: 'Core Services',
    subline: 'UI/UX · Web · Video · Software',
  },
  {
    value: '100',
    suffix: '%',
    label: 'IP Handover',
    subline: 'Full commercial ownership per scope',
  },
  {
    value: 'Global',
    suffix: '',
    label: 'India & Worldwide',
    subline: 'Kanchipuram studio · Est. 2025',
  },
] as const;

export interface ServicePackage {
  id: 'ui-ux' | 'website-dev' | 'video-editing' | 'custom-software';
  number: string;
  title: string;
  eyebrow: string;
  subline: string;
  deliverables: string[];
  image: (typeof ASSETS.services)[keyof typeof ASSETS.services];
}

export const SERVICES: ServicePackage[] = [
  {
    id: 'ui-ux',
    number: '01',
    eyebrow: 'Product Interfaces',
    title: 'UI/UX Design',
    subline: 'Intuitive interfaces, interactive prototypes & scalable design systems.',
    deliverables: ['UX Flows', 'High-Fidelity UI', 'Prototypes', 'Design Systems'],
    image: ASSETS.services.uiux,
  },
  {
    id: 'website-dev',
    number: '02',
    eyebrow: 'Modern Web',
    title: 'Website Development',
    subline: 'Fast, responsive business, portfolio, and e-commerce websites.',
    deliverables: ['Business Sites', 'E-Commerce', 'Landing Pages', 'SEO & Launch'],
    image: ASSETS.services.website,
  },
  {
    id: 'video-editing',
    number: '03',
    eyebrow: 'Visual Storytelling',
    title: 'Video Editing',
    subline: 'Cinema-grade commercial edits, reels, motion graphics & colour.',
    deliverables: ['Brand Films', 'Reels & Shorts', 'Colour Grading', 'Motion Graphics'],
    image: ASSETS.services.video,
  },
  {
    id: 'custom-software',
    number: '04',
    eyebrow: 'Bespoke Engineering',
    title: 'Custom Software Development',
    subline: 'Tailored web apps, SaaS platforms, dashboards & business workflows.',
    deliverables: ['Web Apps', 'SaaS Platforms', 'Dashboards', 'Workflow Tools'],
    image: ASSETS.services.software,
  },
];

export interface DifferentiatorItem {
  number: string;
  title: string;
  subline: string;
  featured?: boolean;
}

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    number: '01',
    title: 'Direct Collaboration',
    subline: 'Work straight with the designers and engineers.',
  },
  {
    number: '02',
    title: 'Strategic Minimalism',
    subline: 'Zero clutter. Every pixel serves a purpose.',
  },
  {
    number: '03',
    title: 'Design + Code Together',
    subline: 'Visual craft and engineering under one roof.',
  },
  {
    number: '04',
    title: 'Complete Project Handover',
    subline: 'Full commercial IP ownership per agreed scope.',
    featured: true,
  },
  {
    number: '05',
    title: 'Modern Stack',
    subline: 'React, TypeScript, Tailwind & design tokens.',
  },
  {
    number: '06',
    title: 'Custom Tailored Scope',
    subline: 'Transparent quotes built around your exact goals.',
  },
  {
    number: '07',
    title: 'Rapid Execution',
    subline: 'Focused delivery without agency drag.',
  },
];

export const TARGET_AUDIENCE = [
  'Entrepreneurs',
  'Solopreneurs',
  'Small Businesses',
  'Startups',
  'SaaS & Tech Teams',
  'Established Brands',
] as const;

export interface ProcessStep {
  number: string;
  title: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  { number: '01', title: 'Discovery', deliverable: 'Goals & custom quote' },
  { number: '02', title: 'Planning', deliverable: 'Wireframes & architecture' },
  { number: '03', title: 'Production', deliverable: 'Design, edit & engineering' },
  { number: '04', title: 'Refinement', deliverable: 'QA & direct polish' },
  { number: '05', title: 'Handover', deliverable: 'Launch & full IP transfer' },
];

export interface PortfolioProject {
  id: string;
  index: string;
  name: string;
  industry: string;
  type: string;
  group: 'website' | 'software';
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  url: string;
  displayUrl: string;
  shot: (typeof ASSETS.portfolioShots)[keyof typeof ASSETS.portfolioShots];
}

export const PORTFOLIO: PortfolioProject[] = [
  {
    id: 'arasan-gold-silver',
    index: '01',
    name: 'Arasan Gold & Silver',
    industry: 'Jewellery & Retail',
    type: 'Business Website',
    group: 'website',
    year: '2025',
    summary:
      'A refined digital storefront for a heritage gold and silver jeweller—built to convey trust, elegance, and effortless collection browsing on mobile and desktop.',
    challenge:
      'Translate in-store craftsmanship and heritage credibility into a calm, fast-loading web experience that makes enquiries frictionless.',
    solution:
      'Designed an editorial presentation with clear product storytelling, responsive mobile-first grids, and direct customer enquiry pathways.',
    deliverables: ['Visual Direction', 'Responsive Website', 'Mobile Layout', 'Contact Flows'],
    url: 'https://arasangoldandsilver.com/',
    displayUrl: 'arasangoldandsilver.com',
    shot: ASSETS.portfolioShots.arasan,
  },
  {
    id: 'sack-apparels',
    index: '02',
    name: 'Sack Apparels',
    industry: 'Fashion & Apparel',
    type: 'Apparel Website',
    group: 'website',
    year: '2025',
    summary:
      'A crisp modern apparel web presence centered on bold lookbook imagery, clean product cards, and quick navigation across seasonal collections.',
    challenge:
      'Stand out in a crowded retail market while keeping browsing effortless on smartphones.',
    solution:
      'Crafted a clean typographic grid paired with snappy transitions and structured collection highlights that put the garments first.',
    deliverables: ['Storefront UI/UX', 'Responsive Build', 'Collection Pages', 'Performance Tuning'],
    url: 'https://sackapparels.netlify.app/',
    displayUrl: 'sackapparels.netlify.app',
    shot: ASSETS.portfolioShots.sackApparels,
  },
  {
    id: 'thurika-school-of-arts',
    index: '03',
    name: 'Thurika School of Arts',
    industry: 'Education & Arts',
    type: 'Creative Website',
    group: 'website',
    year: '2025',
    summary:
      'A warm, expressive creative platform introducing fine arts programs, student atmosphere, and admissions information with clarity and poise.',
    challenge:
      'Capture the spirit of an arts academy without overwhelming parents and prospective students.',
    solution:
      'Paired calm editorial pacing and clear programme guides with responsive visual storytelling and straightforward enquiry actions.',
    deliverables: ['Brand Layout', 'Programme Guide', 'Responsive Website', 'Admissions CTA'],
    url: 'https://thurikaschoolofarts.netlify.app/',
    displayUrl: 'thurikaschoolofarts.netlify.app',
    shot: ASSETS.portfolioShots.thurika,
  },
  {
    id: 'editable-creative-studio',
    index: '04',
    name: 'Editable Creative Studio',
    industry: 'Creative Technology',
    type: 'Studio Website',
    group: 'website',
    year: '2025',
    summary:
      'Our flagship studio website uniting UI/UX craft, custom software engineering, and motion under a crisp, responsive design system.',
    challenge:
      'Communicate multidisciplinary capability clearly while letting the work and visual precision speak for themselves.',
    solution:
      'Engineered an interactive showcase with light/dark appearance, smooth choreography, and direct WhatsApp and email enquiry routing.',
    deliverables: ['Brand Identity', 'Design System', 'Interactive Motion', 'Full Development'],
    url: 'https://editablecompany.co.in/',
    displayUrl: 'editablecompany.co.in',
    shot: ASSETS.portfolioShots.editableOfficial,
  },
  {
    id: 'kwickbill-pro',
    index: '05',
    name: 'KwickBill Pro',
    industry: 'Software & SaaS',
    type: 'Billing Software',
    group: 'software',
    year: '2025',
    summary:
      'A fast, focused billing and POS web application engineered to streamline daily retail invoicing, checkout flows, and business reporting.',
    challenge:
      'Replace slow, cluttered billing screens with an interface shop teams can learn in minutes and use reliably all day.',
    solution:
      'Built an intuitive workspace with crisp tabular alignment, rapid keyboard-friendly invoice entry, and clean operational clarity.',
    deliverables: ['Product UI/UX', 'Billing Workflows', 'Dashboard Views', 'Web Application'],
    url: 'https://kwickbill-pro.ai.studio/',
    displayUrl: 'kwickbill-pro.ai.studio',
    shot: ASSETS.portfolioShots.kwickbill,
  },
];

export type UiUxCategory = 'Web Platform' | 'Mobile App' | 'Design System' | 'E-Commerce';

export interface UiUxShowcaseItem {
  id: string;
  index: string;
  title: string;
  category: UiUxCategory;
  studyType: string;
  summary: string;
  focusAreas: string[];
  tools: string[];
  layoutSpan: string;
  image: (typeof ASSETS.uiuxPortfolio)[keyof typeof ASSETS.uiuxPortfolio];
}

export const UIUX_SHOWCASE: UiUxShowcaseItem[] = [
  {
    id: 'avant-wealth-ui',
    index: '01',
    title: 'Avant Wealth Analytics',
    category: 'Web Platform',
    studyType: 'UI/UX Concept Study',
    summary:
      'Dark-mode portfolio intelligence dashboard balancing live asset allocation, clean performance curves, and instant scannability without visual noise.',
    focusAreas: ['Information Hierarchy', 'Dark-Mode Contrast', 'Data Visualization', 'Responsive Grid'],
    tools: ['Figma', 'Design Tokens', 'Auto Layout'],
    layoutSpan: 'lg:col-span-7',
    image: ASSETS.uiuxPortfolio.fintechDashboard,
  },
  {
    id: 'personal-finance-duo',
    index: '02',
    title: 'Dual-Theme Mobile Finance',
    category: 'Mobile App',
    studyType: 'UI/UX Concept Study',
    summary:
      'Harmonized light and dark mobile banking experience engineered with optical contrast parity, quick spending rings, and effortless transaction clarity.',
    focusAreas: ['Light & Dark Parity', 'Thumb-Zone Navigation', 'Card Elevation', 'Micro-States'],
    tools: ['Figma', 'Prototyping', 'Variables'],
    layoutSpan: 'lg:col-span-5',
    image: ASSETS.uiuxPortfolio.mobileBanking,
  },
  {
    id: 'aura-design-system',
    index: '03',
    title: 'Aura Component System',
    category: 'Design System',
    studyType: 'UI/UX Concept Study',
    summary:
      'End-to-end atomic UI foundation documenting color tokens, typographic scales, form states, and responsive grid wireframes ready for React handoff.',
    focusAreas: ['Atomic Components', 'Type Scales', 'Semantic Tokens', 'Dev Handoff'],
    tools: ['Figma', 'Tailwind Mapping', 'Documentation'],
    layoutSpan: 'lg:col-span-5',
    image: ASSETS.uiuxPortfolio.designSystem,
  },
  {
    id: 'lyra-editorial-commerce',
    index: '04',
    title: 'LYRA Editorial Storefront',
    category: 'E-Commerce',
    studyType: 'UI/UX Concept Study',
    summary:
      'Calm luxury fashion e-commerce interface across desktop and mobile—giving editorial lookbook photography room to breathe alongside clean product grids.',
    focusAreas: ['Editorial Pacing', 'Desktop + Mobile Sync', 'Product Cards', 'Conversion Flow'],
    tools: ['Figma', 'Responsive Grids', 'Motion Specs'],
    layoutSpan: 'lg:col-span-7',
    image: ASSETS.uiuxPortfolio.ecommerceFashion,
  },
  {
    id: 'aura-travel-app',
    index: '05',
    title: 'Aura Travel & Stays',
    category: 'Mobile App',
    studyType: 'UI/UX Concept Study',
    summary:
      'Boutique itinerary and stay-discovery app combining calm coastal imagery, day-by-day trip timelines, and frictionless mobile booking controls.',
    focusAreas: ['Trip Timelines', 'Filter Architecture', 'Discovery Flow', 'Booking UX'],
    tools: ['Figma', 'Interactive Flows', 'iOS Guidelines'],
    layoutSpan: 'lg:col-span-6',
    image: ASSETS.uiuxPortfolio.travelBooking,
  },
  {
    id: 'nebula-motion-suite',
    index: '06',
    title: 'Nebula Motion Workspace',
    category: 'Web Platform',
    studyType: 'UI/UX Concept Study',
    summary:
      'Pro dark-room timeline and audio waveform editor UI crafted for zero eye fatigue, precision inspector controls, and high-density creative speed.',
    focusAreas: ['Workspace Ergonomics', 'Timeline UX', 'Inspector Hierarchy', 'Dark Studio Palette'],
    tools: ['Figma', 'Component States', 'Keyboard Flows'],
    layoutSpan: 'lg:col-span-6',
    image: ASSETS.uiuxPortfolio.creatorStudio,
  },
];

export const TECH_STACK = [
  { name: 'React', iconKey: 'react' as const, category: 'UI Architecture' },
  { name: 'TypeScript', iconKey: 'typescript' as const, category: 'Type Safety' },
  { name: 'Tailwind CSS', iconKey: 'tailwindcss' as const, category: 'Design Systems' },
  { name: 'Figma', iconKey: 'figma' as const, category: 'UI/UX Prototyping' },
  { name: 'Design Tokens', iconKey: 'tokens' as const, category: 'Visual Consistency' },
  { name: 'Component Libraries', iconKey: 'components' as const, category: 'Modular UI' },
  { name: 'Motion & Edit', iconKey: 'motion' as const, category: 'Cinema & Transitions' },
  { name: 'Performance', iconKey: 'performance' as const, category: 'Speed Optimisation' },
] as const;

export interface TeamMember {
  name: string;
  initials: string;
  label: string;
}

export const FOUNDER = {
  name: 'Bharani Dharan T',
  initials: 'BD',
  role: 'Founder',
  discipline: 'Visual Artist · Design & Creative Technology',
  location: 'Kanchipuram, Tamil Nadu, India',
  photo: '/assets/aistudio/IMG_20260911_170429_11e4588e.jpg',
  photoAlt:
    'Bharani Dharan T, founder of Editable Creative Studio, standing in a gallery between two framed acrylic paintings.',
  bio: [
    'Bharani Dharan T founded Editable Creative Studio in 2025 with a clear conviction: digital products deserve the same care, composition, and honesty as fine art hung on a gallery wall.',
    'Bridging visual expression with modern software craft, he leads the studio across UI/UX design, web engineering, motion, and brand direction—working directly with founders and businesses from initial sketch to full commercial handover.',
  ],
  quote:
    'We design digital artifacts that endure. Zero clutter. Zero boilerplate. Just pure intention.',
} as const;

export const TEAM_MEMBERS: TeamMember[] = [
  { name: 'Bharani Dharan T.', initials: 'BD', label: 'Founder' },
  { name: 'Chitharth S.', initials: 'CS', label: 'Studio Team' },
  { name: 'Dharani M.', initials: 'DM', label: 'Studio Team' },
  { name: 'Sujit Kamaraj', initials: 'SK', label: 'UI/UX Design Intern' },
];

export const INTERNSHIP = {
  title: 'UI/UX Design Internship Programme',
  benefits: [
    'Practical studio workflows',
    'Real-world project exposure',
    'Direct mentorship & critiques',
    'Portfolio case-study guidance',
    'Completion certificate',
    'Best-performer stipend',
  ],
  note: 'Availability and terms are confirmed on application.',
} as const;

export const CONTACT_SERVICES_OPTIONS = [
  'UI/UX Design',
  'Website Development',
  'Video Editing',
  'Custom Software Development',
  'UI/UX Design Internship Programme',
  'Multiple Services / General Enquiry',
] as const;
