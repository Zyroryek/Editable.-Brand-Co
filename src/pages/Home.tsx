import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Sparkles,
  Rocket,
  Palette,
  Laptop,
  Layers,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Clock
} from "lucide-react";
import Portfolio from "../components/Portfolio";
import { PRODUCTIZED_SPRINTS, SPECIALIZED_OFFERINGS, EDITABLE_CARE_TIERS } from "../data/studioData";
import heroDeskWorkspace from "../assets/images/hero_desk_workspace_1786799868803.jpg";

// Selected studio engagements for preview
const FEATURED_ENGAGEMENTS = [
  PRODUCTIZED_SPRINTS[2], // The Startup Launch Kit (Flagship)
  PRODUCTIZED_SPRINTS[0], // Brand Starter Sprint
  PRODUCTIZED_SPRINTS[1], // Digital Web Sprint
  PRODUCTIZED_SPRINTS[3], // Product & SaaS UI/UX Sprint
  SPECIALIZED_OFFERINGS[0], // 48-Hour UI/UX Audit
  EDITABLE_CARE_TIERS[1], // Growth Care (Recurring)
];

// Microsoft-style quick capability tiles
const QUICK_TILES = [
  {
    icon: Rocket,
    title: "Startup Launch Kit",
    desc: "Complete 0-to-1 brand & web platform",
    link: "/contact?package=startup-launch-kit"
  },
  {
    icon: Palette,
    title: "Brand Starter",
    desc: "Logo, typography & visual token system",
    link: "/contact?package=brand-starter"
  },
  {
    icon: Laptop,
    title: "Digital Web Launch",
    desc: "High-performance marketing & product sites",
    link: "/contact?package=digital-web-sprint"
  },
  {
    icon: Layers,
    title: "Product & SaaS UI/UX",
    desc: "Application design systems & prototypes",
    link: "/contact?package=saas-ui-ux-sprint"
  },
  {
    icon: Zap,
    title: "48-Hour UX Audit",
    desc: "Rapid conversion teardown & roadmap",
    link: "/contact?package=ux-audit"
  },
  {
    icon: ShieldCheck,
    title: "Editable Care",
    desc: "Dedicated monthly design & code retainer",
    link: "/packages"
  }
];

export default function Home() {
  return (
    <PageTransition>
      <div className="relative w-full">

        {/* 1. HERO BANNER (Microsoft Modern Minimalist Style) */}
        <section className="pt-8 sm:pt-12 md:pt-16 pb-12 md:pb-16 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Clear, High-Contrast Typography & CTAs */}
            <div className="lg:col-span-6 space-y-5">
              
              {/* Category Pill Tag */}
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[2px] bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="text-xs font-semibold tracking-normal text-neutral-800 dark:text-neutral-200">
                  Creative Technology Studio
                </span>
              </div>

              {/* Confident Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-[1.12]"
              >
                We build iconic brands and digital experiences that people remember.
              </motion.h1>

              {/* Concise Description */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-xl"
              >
                Bridging Brand Strategy, Modern Interface Design, High-Speed Code, and Kinetic Motion into one cohesive digital system for ambitious founders.
              </motion.p>

              {/* Microsoft-Style CTA Row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  to="/packages"
                  className="px-5 py-2.5 bg-accent hover:bg-accent-alt text-white font-semibold text-sm rounded-[2px] transition-colors shadow-xs inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Explore Packages</span>
                  <ArrowRight size={14} />
                </Link>

                <Link
                  to="/contact?package=startup-launch-kit"
                  className="text-accent hover:underline font-semibold text-sm inline-flex items-center gap-1 group py-2"
                >
                  <span>Book Studio Kickoff</span>
                  <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </motion.div>

              {/* Trust Metric Micro-Row */}
              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center gap-6 text-xs text-neutral-500 dark:text-neutral-400">
                <div className="flex items-center gap-1.5">
                  <Clock size={13} className="text-accent" />
                  <span>2–4 Week Turnarounds</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={13} className="text-accent" />
                  <span>Fixed-Price Guarantee</span>
                </div>
              </div>

            </div>

            {/* Right Column: Clean Workspace Photography Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 w-full"
            >
              <div className="relative overflow-hidden rounded-[2px] bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-md group">
                <img
                  src={heroDeskWorkspace}
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.src.includes("unsplash")) {
                      target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop";
                    }
                  }}
                  alt="Editable Creative Studio - Modern Workspace"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
                
                {/* Clean Bottom Overlay Bar */}
                <div className="p-3 bg-white/95 dark:bg-[#1c1c1c]/95 backdrop-blur-md border-t border-neutral-200 dark:border-neutral-800 flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2 font-medium text-neutral-800 dark:text-neutral-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Brand &amp; Web Production Suite</span>
                  </div>
                  <span className="text-neutral-500 dark:text-neutral-400 text-[11px]">
                    2026 Edition
                  </span>
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* 2. SIGNATURE MICROSOFT QUICK ACCESS TILES */}
        <section className="py-8 bg-neutral-100/50 dark:bg-[#161616]/50 border-y border-neutral-200 dark:border-neutral-800">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {QUICK_TILES.map((tile, i) => {
                const IconComponent = tile.icon;
                return (
                  <Link
                    key={i}
                    to={tile.link}
                    className="p-4 bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-800 rounded-[2px] hover:shadow-sm hover:border-accent dark:hover:border-accent transition-all group flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-[2px] bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                        <IconComponent size={16} />
                      </div>
                      <h3 className="text-xs font-semibold text-neutral-900 dark:text-white group-hover:text-accent transition-colors leading-tight">
                        {tile.title}
                      </h3>
                      <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-snug line-clamp-2">
                        {tile.desc}
                      </p>
                    </div>
                    <div className="pt-3 text-[11px] font-semibold text-accent flex items-center gap-1 group-hover:underline">
                      <span>Learn more</span>
                      <ChevronRight size={12} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. SELECTED WORK SHOWCASE */}
        <div id="portfolio-section">
          <Portfolio />
        </div>

        {/* 4. FEATURED PACKAGES & SERVICES (Microsoft-style Bento Cards) */}
        <section className="py-16 md:py-20 border-t border-neutral-200 dark:border-neutral-800 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-1">
                Productized Sprints
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                Engineered for rapid growth and clear ROI
              </h2>
            </div>
            <Link
              to="/packages"
              className="text-sm font-semibold text-accent hover:underline flex items-center gap-1 shrink-0"
            >
              <span>View all packages &amp; pricing</span>
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_ENGAGEMENTS.map((pkg) => (
              <div
                key={pkg.id}
                className={`p-6 sm:p-7 border rounded-[2px] flex flex-col justify-between transition-all bg-white dark:bg-[#1a1a1a] ${
                  pkg.isFeatured
                    ? "border-accent shadow-sm ring-1 ring-accent/30 relative"
                    : "border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 hover:shadow-sm"
                }`}
              >
                <div className="space-y-4">
                  
                  {/* Card Header: Tag & Price */}
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex items-center gap-2">
                      {pkg.badge && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-[2px] bg-accent text-white">
                          {pkg.badge.split("•")[0]}
                        </span>
                      )}
                      <span className="text-xs text-neutral-500 dark:text-neutral-400">
                        {pkg.turnaround}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-neutral-900 dark:text-white">
                      {pkg.price}{pkg.pricePeriod || ""}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-white group-hover:text-accent transition-colors">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-1 leading-relaxed">
                      {pkg.desc}
                    </p>
                  </div>

                  {/* Deliverables Checklist */}
                  <ul className="space-y-1.5 pt-3 border-t border-neutral-100 dark:border-neutral-800/80">
                    {pkg.includes.slice(0, 4).map((item, idx) => (
                      <li key={idx} className="text-xs text-neutral-600 dark:text-neutral-300 flex items-center gap-2">
                        <CheckCircle2 size={13} className="text-accent shrink-0" />
                        <span className="line-clamp-1">{item}</span>
                      </li>
                    ))}
                  </ul>

                </div>

                {/* Bottom Action Links */}
                <div className="pt-6 mt-6 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                  <Link
                    to={`/contact?package=${pkg.ctaParam}`}
                    className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
                  >
                    <span>{pkg.ctaText}</span>
                    <ChevronRight size={14} />
                  </Link>

                  <Link
                    to="/packages"
                    className="text-xs text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </section>

        {/* 5. ENTERPRISE BANNER / STUDIO STATEMENT (Microsoft Copilot Banner Style) */}
        <section className="py-16 md:py-20 bg-neutral-900 text-white border-y border-neutral-800">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-sky-400 block">
              Studio Philosophy
            </span>
            <h3 className="text-2xl sm:text-4xl md:text-5xl font-semibold max-w-4xl mx-auto leading-tight tracking-tight text-neutral-100">
              &ldquo;We design digital artifacts that endure. Zero clutter. Zero template boilerplate. Just pure intention.&rdquo;
            </h3>
            <div className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-accent hover:bg-accent-alt text-white text-sm font-semibold rounded-[2px] transition-colors shadow-xs"
              >
                <span>Read our studio manifesto</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* 6. WHY CHOOSE EDITABLE (Microsoft 3-Column Value System) */}
        <section className="py-16 md:py-24 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 dark:text-white">
              Why founders partner with Editable
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Direct access to senior creative technologists. Transparent sprint scopes with no agency fluff.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="p-6 bg-white dark:bg-[#1a1a1a] border border-neutral-200 dark:border-neutral-800 rounded-[2px] space-y-3">
              <div className="w-8 h-8 rounded-[2px] bg-accent/10 text-accent flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                Strategic Minimalism
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                We strip away decorative distraction to find the core purpose of your brand. Purposeful aesthetics that command customer trust and enterprise credibility.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-[#1a1a1a] border border-neutral-200 dark:border-neutral-800 rounded-[2px] space-y-3">
              <div className="w-8 h-8 rounded-[2px] bg-accent/10 text-accent flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                High-Converting UI/UX
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Every layout, button hierarchy, and visual micro-interaction is engineered to hold user attention and convert visitors into active customers.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-[#1a1a1a] border border-neutral-200 dark:border-neutral-800 rounded-[2px] space-y-3">
              <div className="w-8 h-8 rounded-[2px] bg-accent/10 text-accent flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                Rapid Sprint Velocity
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Fixed timelines and agile 2-to-4 week sprints. We take your requirements and deliver a production-ready website and design system in record time.
              </p>
            </div>

          </div>
        </section>

      </div>
    </PageTransition>
  );
}
