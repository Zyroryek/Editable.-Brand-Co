/**
 * Single source-of-truth manifest for all studio visual assets and live portfolio previews.
 */
import serviceUiUxImg from '../assets/images/service_uiux_minimal_1798028040562.jpg';
import serviceWebDevImg from '../assets/images/service_webdev_minimal_1798028040686.jpg';
import serviceVideoImg from '../assets/images/service_video_minimal_1798028042539.jpg';
import serviceSoftwareImg from '../assets/images/service_software_minimal_1798028040990.jpg';
import uiuxFintechImg from '../assets/images/uiux_fintech_dashboard_1798046905422.jpg';
import uiuxMobileBankingImg from '../assets/images/uiux_mobile_banking_1798046904754.jpg';
import uiuxDesignSystemImg from '../assets/images/uiux_design_system_1798046906115.jpg';
import uiuxEcommerceImg from '../assets/images/uiux_ecommerce_fashion_1798046907398.jpg';
import uiuxTravelImg from '../assets/images/uiux_travel_booking_1798046906859.jpg';
import uiuxCreatorStudioImg from '../assets/images/uiux_creator_studio_app_1798046908029.jpg';

export interface AssetEntry {
  id: string;
  title: string;
  category: 'Studio Photography' | 'Live Screenshot' | 'Fonts & Icons';
  url: string;
  source: string;
  author: string;
  license: string;
  fallback: string;
  alt?: string;
  note?: string;
}

export function getPortfolioShotUrl(siteUrl: string): string {
  return `https://s.wordpress.com/mshots/v1/${encodeURIComponent(siteUrl)}?w=1200&h=800`;
}

export const ASSETS = {
  services: {
    uiux: {
      id: 'photo-service-uiux',
      title: 'UI/UX Design Smoked Glass Study',
      category: 'Studio Photography' as const,
      url: serviceUiUxImg,
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio Visual Archive',
      license: 'Commercial Studio Asset',
      fallback: serviceUiUxImg,
      alt: 'Three floating frosted smoked-glass geometric monoliths over matte obsidian slate',
    },
    website: {
      id: 'photo-service-webdev',
      title: 'Website Development Titanium Display',
      category: 'Studio Photography' as const,
      url: serviceWebDevImg,
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio Visual Archive',
      license: 'Commercial Studio Asset',
      fallback: serviceWebDevImg,
      alt: 'Ultra-thin brushed titanium display slab displaying minimalist silver and blue geometric grid lines',
    },
    video: {
      id: 'photo-service-video',
      title: 'Video Editing Cinema Lens & Prism',
      category: 'Studio Photography' as const,
      url: serviceVideoImg,
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio Visual Archive',
      license: 'Commercial Studio Asset',
      fallback: serviceVideoImg,
      alt: 'Matte-black cinema lens beside a crystal prism refracting warm amber and cool steel-blue light',
    },
    software: {
      id: 'photo-service-software',
      title: 'Custom Software Modular Architecture',
      category: 'Studio Photography' as const,
      url: serviceSoftwareImg,
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio Visual Archive',
      license: 'Commercial Studio Asset',
      fallback: serviceSoftwareImg,
      alt: 'CNC-milled space-black anodized aluminum modular blocks with subtle recessed cool-blue light channels',
    },
  },

  photography: {
    heroFlagship: {
      id: 'photo-apple-hero-flagship',
      title: 'Precision Titanium & Glass Flagship Study',
      category: 'Studio Photography' as const,
      url: '/src/assets/images/apple_hero_flagship_1797078223367.jpg',
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio Visual Archive',
      license: 'Commercial Studio Asset',
      fallback: '/src/assets/images/apple_hero_flagship_1797078223367.jpg',
      alt: 'Precision-machined brushed titanium and dark obsidian glass monolith on pure black studio backdrop',
    },
    studioWorkspace: {
      id: 'photo-apple-studio-craft',
      title: 'Minimalist Daylight Design Studio',
      category: 'Studio Photography' as const,
      url: '/src/assets/images/apple_studio_craft_1797078225413.jpg',
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio Visual Archive',
      license: 'Commercial Studio Asset',
      fallback: '/src/assets/images/apple_studio_craft_1797078225413.jpg',
      alt: 'Bright minimalist design studio with natural oak workbench, white walls, and optical glass display stand',
    },
    brandMaterials: {
      id: 'photo-apple-brand-materials',
      title: 'Material & Surface Craft Study',
      category: 'Studio Photography' as const,
      url: '/src/assets/images/apple_brand_materials_1797078225174.jpg',
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio Visual Archive',
      license: 'Commercial Studio Asset',
      fallback: '/src/assets/images/apple_brand_materials_1797078225174.jpg',
      alt: 'Minimalist material study of matte white ceramic, frosted glass prism, and brushed titanium block',
    },
    darkSilicon: {
      id: 'photo-apple-dark-silicon',
      title: 'Precision CNC Engineering Detail',
      category: 'Studio Photography' as const,
      url: '/src/assets/images/apple_dark_silicon_1797078225782.jpg',
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio Visual Archive',
      license: 'Commercial Studio Asset',
      fallback: '/src/assets/images/apple_dark_silicon_1797078225782.jpg',
      alt: 'Macro study of precision-milled space black anodized aluminum with chamfered silver edges on black',
    },
    internshipStudio: {
      id: 'photo-apple-mentorship',
      title: 'Sunlit Collaborative Mentorship Table',
      category: 'Studio Photography' as const,
      url: '/src/assets/images/apple_mentorship_space_1797078226470.jpg',
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio Visual Archive',
      license: 'Commercial Studio Asset',
      fallback: '/src/assets/images/apple_mentorship_space_1797078226470.jpg',
      alt: 'Sunlit maple wood studio table with silver laptops and minimalist sketchbook in bright glass architecture',
    },
  },

  portfolioShots: {
    arasan: {
      id: 'shot-arasan',
      title: 'Arasan Gold & Silver Live Preview',
      category: 'Live Screenshot' as const,
      url: getPortfolioShotUrl('https://arasangoldandsilver.com/'),
      source: 'https://arasangoldandsilver.com/',
      author: 'WordPress mShots / Editable Creative Studio',
      license: 'Live Website Preview',
      fallback: 'linear-gradient(135deg, #2C2416 0%, #4E3E1F 52%, #1D1D1F 100%)',
      alt: 'Live website preview for Arasan Gold & Silver jewellery retail website',
    },
    sackApparels: {
      id: 'shot-sack-apparels',
      title: 'Sack Apparels Live Preview',
      category: 'Live Screenshot' as const,
      url: getPortfolioShotUrl('https://sackapparels.netlify.app/'),
      source: 'https://sackapparels.netlify.app/',
      author: 'WordPress mShots / Editable Creative Studio',
      license: 'Live Website Preview',
      fallback: 'linear-gradient(135deg, #1D1D1F 0%, #3A3A3C 52%, #141416 100%)',
      alt: 'Live website preview for Sack Apparels fashion and apparel website',
    },
    thurika: {
      id: 'shot-thurika',
      title: 'Thurika School of Arts Live Preview',
      category: 'Live Screenshot' as const,
      url: getPortfolioShotUrl('https://thurikaschoolofarts.netlify.app/'),
      source: 'https://thurikaschoolofarts.netlify.app/',
      author: 'WordPress mShots / Editable Creative Studio',
      license: 'Live Website Preview',
      fallback: 'linear-gradient(135deg, #272235 0%, #43395C 52%, #1D1D1F 100%)',
      alt: 'Live website preview for Thurika School of Arts educational and creative website',
    },
    editableOfficial: {
      id: 'shot-editable',
      title: 'Editable Creative Studio Live Preview',
      category: 'Live Screenshot' as const,
      url: getPortfolioShotUrl('https://editablecompany.co.in/'),
      source: 'https://editablecompany.co.in/',
      author: 'WordPress mShots / Editable Creative Studio',
      license: 'Live Website Preview',
      fallback: 'linear-gradient(135deg, #101828 0%, #1E3A5F 52%, #1D1D1F 100%)',
      alt: 'Live website preview for Editable Creative Studio official company website',
    },
    kwickbill: {
      id: 'shot-kwickbill',
      title: 'KwickBill Pro Live Preview',
      category: 'Live Screenshot' as const,
      url: getPortfolioShotUrl('https://kwickbill-pro.ai.studio/'),
      source: 'https://kwickbill-pro.ai.studio/',
      author: 'WordPress mShots / Editable Creative Studio',
      license: 'Live Website Preview',
      fallback: 'linear-gradient(135deg, #0D2235 0%, #174670 52%, #1D1D1F 100%)',
      alt: 'Live website preview for KwickBill Pro billing software and SaaS platform',
    },
  },

  uiuxPortfolio: {
    fintechDashboard: {
      id: 'uiux-fintech-dashboard',
      title: 'Avant Wealth Analytics UI',
      category: 'Studio Photography' as const,
      url: uiuxFintechImg,
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio UI/UX Archive',
      license: 'Concept Showcase Asset',
      fallback: 'linear-gradient(135deg, #0C1220 0%, #1A2D52 55%, #090C14 100%)',
      alt: 'Angled matte laptop displaying dark-mode fintech wealth analytics web dashboard UI',
    },
    mobileBanking: {
      id: 'uiux-mobile-banking',
      title: 'Personal Finance Light & Dark Mobile UI',
      category: 'Studio Photography' as const,
      url: uiuxMobileBankingImg,
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio UI/UX Archive',
      license: 'Concept Showcase Asset',
      fallback: 'linear-gradient(135deg, #2C303A 0%, #16181F 100%)',
      alt: 'Two titanium smartphones showcasing dual-theme light and dark personal finance mobile app UI',
    },
    designSystem: {
      id: 'uiux-design-system',
      title: 'Aura Modular Design System',
      category: 'Studio Photography' as const,
      url: uiuxDesignSystemImg,
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio UI/UX Archive',
      license: 'Concept Showcase Asset',
      fallback: 'linear-gradient(135deg, #E5E7EB 0%, #CBD5E1 100%)',
      alt: 'Tablet and printed interface artboards presenting modular UI component library and color tokens',
    },
    ecommerceFashion: {
      id: 'uiux-ecommerce-fashion',
      title: 'LYRA Editorial Commerce UI',
      category: 'Studio Photography' as const,
      url: uiuxEcommerceImg,
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio UI/UX Archive',
      license: 'Concept Showcase Asset',
      fallback: 'linear-gradient(135deg, #D6CFC7 0%, #8C8278 100%)',
      alt: 'Minimalist laptop and smartphone displaying luxury fashion editorial e-commerce storefront UI',
    },
    travelBooking: {
      id: 'uiux-travel-booking',
      title: 'Aura Stays & Travel Mobile App',
      category: 'Studio Photography' as const,
      url: uiuxTravelImg,
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio UI/UX Archive',
      license: 'Concept Showcase Asset',
      fallback: 'linear-gradient(135deg, #1D3557 0%, #457B9D 100%)',
      alt: 'Three frameless smartphones showcasing boutique hotel discovery and travel itinerary app UI',
    },
    creatorStudio: {
      id: 'uiux-creator-studio',
      title: 'Nebula Motion Timeline Workspace',
      category: 'Studio Photography' as const,
      url: uiuxCreatorStudioImg,
      source: 'https://editablecompany.co.in/',
      author: 'Editable Creative Studio UI/UX Archive',
      license: 'Concept Showcase Asset',
      fallback: 'linear-gradient(135deg, #14161D 0%, #2B241D 100%)',
      alt: 'Widescreen aluminum display running a dark-mode pro creative video and motion timeline editor UI',
    },
  },
} as const;

export const CREDITS_LIST: AssetEntry[] = [
  ASSETS.services.uiux,
  ASSETS.services.website,
  ASSETS.services.video,
  ASSETS.services.software,
  ASSETS.photography.studioWorkspace,
  ASSETS.photography.brandMaterials,
  ASSETS.photography.darkSilicon,
  ASSETS.photography.internshipStudio,
  {
    id: 'fonts-google',
    title: 'Plus Jakarta Sans, DM Sans & JetBrains Mono',
    category: 'Fonts & Icons',
    url: 'https://fonts.google.com/',
    source: 'https://fonts.google.com/',
    author: 'Tokotype, Colophon Foundry, JetBrains',
    license: 'SIL Open Font License 1.1',
    fallback: 'system-ui',
  },
  {
    id: 'icons-lucide',
    title: 'Lucide Icon Set',
    category: 'Fonts & Icons',
    url: 'https://lucide.dev/',
    source: 'https://github.com/lucide-icons/lucide',
    author: 'Lucide Contributors',
    license: 'ISC License',
    fallback: 'inline-svg',
  },
  {
    id: 'icons-simple',
    title: 'Simple Icons (React, TypeScript, Tailwind CSS, Figma)',
    category: 'Fonts & Icons',
    url: 'https://simpleicons.org/',
    source: 'https://github.com/simple-icons/simple-icons',
    author: 'Simple Icons Collaborators',
    license: 'CC0 1.0 Universal',
    fallback: 'inline-svg',
  },
];
