import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import {
  ArrowRight,
  ChevronRight,
  Sparkles,
  Rocket,
  Palette,
  Laptop,
  Layers,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Building2,
  Users,
  Code2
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

// Apple-style capability tiles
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

        {/* 1. APPLE KEYNOTE HERO BANNER */}
        <section className="pt-12 sm:pt-16 md:pt-20 pb-16 max-w-[1024px] mx-auto px-4 sm:px-6 text-center">
          
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3"
          >
            <span className="text-xs sm:text-sm font-semibold tracking-tight text-neutral-500 dark:text-neutral-400">
              Creative Technology Studio
            </span>
          </motion.div>

          {/* Confident Apple Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-ink leading-[1.06] max-w-4xl mx-auto"
          >
            We build iconic brands and digital experiences.
          </motion.h1>

          {/* Elegant Subhead */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 sm:mt-5 text-lg sm:text-2xl text-muted font-normal leading-relaxed max-w-2xl mx-auto"
          >
            Bridging Brand Strategy, Modern Interface Design, High-Speed Code, and Kinetic Motion into one cohesive digital system.
          </motion.p>

          {/* Apple Dual Action Row (Pill + Text Link) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-4 pt-6"
          >
            <Link
              to="/packages"
              className="apple-pill-btn text-sm px-6 py-2.5 font-normal tracking-tight shadow-sm hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore Packages</span>
            </Link>

            <Link
              to="/contact?package=startup-launch-kit"
              className="apple-pill-btn-secondary text-sm px-6 py-2.5 font-normal tracking-tight hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Book Studio Kickoff</span>
              <ChevronRight size={15} />
            </Link>
          </motion.div>

          {/* Micro Specs Ribbon */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-500 dark:text-neutral-400 font-normal"
          >
            <div className="flex items-center gap-1.5">
              <Clock size={13} className="text-[#0071e3]" />
              <span>2–4 Week Turnarounds</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-[#0071e3]" />
              <span>Fixed-Price Guarantee</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-[#0071e3]" />
              <span>100% Commercial IP Ownership</span>
            </div>
          </motion.div>

          {/* Apple Studio Display Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 sm:mt-16 w-full"
          >
            <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-2xl group">
              <img
                src={heroDeskWorkspace}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes("unsplash")) {
                    target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop";
                  }
                }}
                alt="Editable Creative Studio - Modern Workspace"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.01]"
                referrerPolicy="no-referrer"
                loading="eager"
              />
              
              {/* Apple Glass Bottom Ribbon */}
              <div className="p-4 sm:p-5 bg-white/80 dark:bg-[#161617]/80 backdrop-blur-xl border-t border-black/[0.06] dark:border-white/[0.08] flex justify-between items-center text-xs">
                <div className="flex items-center gap-2 font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Production Design &amp; Web Engine</span>
                </div>
                <span className="text-neutral-500 dark:text-neutral-400 text-[11px]">
                  Editable 2026 Edition
                </span>
              </div>
            </div>
          </motion.div>

        </section>

        {/* 2. SIGNATURE APPLE QUICK CAPABILITY TILES */}
        <section className="py-12 bg-[#f5f5f7] dark:bg-[#161617]/60 border-y border-black/[0.06] dark:border-white/[0.08]">
          <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {QUICK_TILES.map((tile, i) => {
                const IconComponent = tile.icon;
                return (
                  <Link
                    key={i}
                    to={tile.link}
                    className="p-5 bg-white dark:bg-[#1d1d1f] rounded-[20px] border border-black/[0.04] dark:border-white/[0.06] hover:shadow-md hover:scale-[1.02] transition-all group flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#f5f5f7] dark:bg-[#2c2c2e] flex items-center justify-center text-[#0071e3] group-hover:bg-[#0071e3] group-hover:text-white transition-colors">
                        <IconComponent size={18} />
                      </div>
                      <h3 className="text-xs font-semibold text-ink leading-tight">
                        {tile.title}
                      </h3>
                      <p className="text-[11px] text-muted leading-snug line-clamp-2">
                        {tile.desc}
                      </p>
                    </div>
                    <div className="pt-3 text-[11px] font-normal text-[#0071e3] flex items-center gap-0.5 group-hover:underline">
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
        <div id="portfolio-section" className="py-8">
          <Portfolio />
        </div>

        {/* 3.5 ABOUT THE STUDIO / COMPANY SPOTLIGHT */}
        <section className="py-20 border-t border-black/[0.06] dark:border-white/[0.08] max-w-[1024px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="apple-badge">
              About The Studio
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
              Where bespoke design meets production code.
            </h2>
            <p className="text-base text-muted max-w-xl mx-auto font-normal">
              Editable Creative Studio was founded to eliminate traditional agency bloat. We engineer living brand identities, scalable web architectures, and kinetic digital experiences.
            </p>
          </div>

          {/* Company Bento Grid */}
          <div className="space-y-4">
            
            {/* Top Row: Main Ethos Card & Quick Studio Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Main Ethos Card */}
              <div className="lg:col-span-2 p-8 sm:p-10 rounded-[28px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-full bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center">
                    <Building2 size={20} />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                    Built to be adaptable. Engineered to scale.
                  </h3>
                  <p className="text-sm sm:text-base text-muted leading-relaxed font-normal">
                    Most digital agencies hand over static mockups or fragile templates that crumble as your product evolves. We do things differently. At Editable, we create modular design tokens, production-ready React and TypeScript codebases, and brand systems that your team can effortlessly edit, adapt, and scale.
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-4">
                  <Link
                    to="/about"
                    className="apple-pill-btn text-xs sm:text-sm px-5 py-2.5 font-normal inline-flex items-center gap-2"
                  >
                    <span>Read Our Studio Story</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    to="/contact"
                    className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 hover:text-[#0071e3] dark:hover:text-[#0071e3] font-normal transition-colors"
                  >
                    Meet the Team &rarr;
                  </Link>
                </div>
              </div>

              {/* Studio Key Metrics Card */}
              <div className="p-8 sm:p-10 rounded-[28px] bg-white dark:bg-[#1c1c1e] border border-black/[0.06] dark:border-white/[0.08] shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 block mb-1">
                    Studio Vital Stats
                  </span>
                  <h4 className="text-xl font-semibold text-ink">
                    Predictable Delivery
                  </h4>
                </div>

                <div className="grid grid-cols-2 gap-4 divide-y sm:divide-y-0 divide-black/[0.06] dark:divide-white/[0.08]">
                  <div>
                    <span className="text-2xl sm:text-3xl font-semibold text-ink block font-mono">2–4 Wks</span>
                    <span className="text-xs text-muted block mt-0.5">Average sprint turnaround</span>
                  </div>
                  <div>
                    <span className="text-2xl sm:text-3xl font-semibold text-[#0071e3] block font-mono">100%</span>
                    <span className="text-xs text-muted block mt-0.5">Commercial IP transferred</span>
                  </div>
                  <div className="pt-3 sm:pt-0">
                    <span className="text-2xl sm:text-3xl font-semibold text-ink block font-mono">Zero</span>
                    <span className="text-xs text-muted block mt-0.5">Middlemen or account reps</span>
                  </div>
                  <div className="pt-3 sm:pt-0">
                    <span className="text-2xl sm:text-3xl font-semibold text-emerald-600 dark:text-emerald-400 block font-mono">Chennai</span>
                    <span className="text-xs text-muted block mt-0.5">HQ, serving global clients</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row: 3 Core Studio Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Pillar 1 */}
              <div className="p-7 rounded-[24px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] space-y-3">
                <div className="w-9 h-9 rounded-full bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center">
                  <Users size={18} />
                </div>
                <h4 className="text-base font-semibold text-ink">
                  Direct Founder Access
                </h4>
                <p className="text-xs sm:text-sm text-muted leading-relaxed font-normal">
                  Work directly with lead designers and technologists from kickoff to launch. No junior account buffers or fragmented communication.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="p-7 rounded-[24px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] space-y-3">
                <div className="w-9 h-9 rounded-full bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center">
                  <Code2 size={18} />
                </div>
                <h4 className="text-base font-semibold text-ink">
                  Code &amp; Canvas Harmony
                </h4>
                <p className="text-xs sm:text-sm text-muted leading-relaxed font-normal">
                  We don&apos;t just deliver static Figma artboards. We engineer modern, responsive web applications with TypeScript, Tailwind CSS, and smooth motion.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="p-7 rounded-[24px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] space-y-3">
                <div className="w-9 h-9 rounded-full bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center">
                  <ShieldCheck size={18} />
                </div>
                <h4 className="text-base font-semibold text-ink">
                  Full IP Ownership
                </h4>
                <p className="text-xs sm:text-sm text-muted leading-relaxed font-normal">
                  Every asset, logo vector, component library, and repository line is 100% yours upon sprint completion. Zero hidden license traps.
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* 4. APPLE BENTO LINEUP: PRODUCTIZED SPRINTS */}
        <section className="py-20 border-t border-black/[0.06] dark:border-white/[0.08] max-w-[1024px] mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="apple-badge">
              Sprint Lineup
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
              Engineered for rapid growth and clear ROI.
            </h2>
            <p className="text-base text-muted max-w-xl mx-auto">
              Transparent, fixed pricing. Senior hands-on craft. Zero agency retainers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_ENGAGEMENTS.map((pkg) => (
              <div
                key={pkg.id}
                className={`p-7 rounded-[28px] flex flex-col justify-between transition-all ${
                  pkg.isFeatured
                    ? "bg-white dark:bg-[#1c1c1e] border-2 border-[#0071e3] shadow-lg relative"
                    : "bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] hover:shadow-md"
                }`}
              >
                <div className="space-y-4">
                  
                  {/* Card Header: Tag & Price */}
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex items-center gap-2">
                      {pkg.badge && (
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#0071e3] text-white">
                          {pkg.badge.split("•")[0]}
                        </span>
                      )}
                      <span className="text-xs text-muted">
                        {pkg.turnaround}
                      </span>
                    </div>
                    <span className="text-base font-semibold text-ink">
                      {pkg.price}{pkg.pricePeriod || ""}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-xl font-semibold text-ink">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-muted mt-1.5 leading-relaxed">
                      {pkg.desc}
                    </p>
                  </div>

                  {/* Deliverables Checklist */}
                  <ul className="space-y-2 pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
                    {pkg.includes.slice(0, 4).map((item, idx) => (
                      <li key={idx} className="text-xs text-neutral-600 dark:text-neutral-300 flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-[#0071e3] shrink-0" />
                        <span className="line-clamp-1">{item}</span>
                      </li>
                    ))}
                  </ul>

                </div>

                {/* Bottom Action Pill & Details */}
                <div className="pt-6 mt-6 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between">
                  <Link
                    to={`/contact?package=${pkg.ctaParam}`}
                    className="apple-pill-btn text-xs px-4 py-2 font-normal"
                  >
                    <span>{pkg.ctaText}</span>
                    <ChevronRight size={13} />
                  </Link>

                  <Link
                    to="/packages"
                    className="text-xs text-muted hover:text-ink transition-colors"
                  >
                    View details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/packages"
              className="apple-link text-base font-medium"
            >
              <span>Compare all sprint scopes and retainer packages</span>
              <ChevronRight size={16} />
            </Link>
          </div>

        </section>

        {/* 5. CINEMATIC APPLE KEYNOTE BANNER */}
        <section className="py-24 bg-black text-white border-y border-neutral-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-radial from-neutral-800/30 to-transparent pointer-events-none" />
          <div className="max-w-[1024px] mx-auto px-4 sm:px-6 text-center space-y-6 relative z-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-sky-400 block">
              Studio Manifesto
            </span>
            <h3 className="text-3xl sm:text-5xl md:text-6xl font-semibold max-w-4xl mx-auto leading-tight tracking-tight text-white">
              &ldquo;We design digital artifacts that endure. Zero clutter. Zero boilerplate. Just pure intention.&rdquo;
            </h3>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/about"
                className="apple-pill-btn text-sm px-6 py-2.5 font-normal"
              >
                <span>Read our studio manifesto</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* 6. APPLE VALUE PILLARS (Why Editable) */}
        <section className="py-24 max-w-[1024px] mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="apple-badge">
              The Editable Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
              Why ambitious founders partner with Editable.
            </h2>
            <p className="text-base text-muted">
              Direct collaboration with senior creative technologists. Zero agency fluff.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="p-8 rounded-[28px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] space-y-3">
              <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 text-ink flex items-center justify-center font-semibold text-sm">
                01
              </div>
              <h3 className="text-xl font-semibold text-ink">
                Strategic Minimalism
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                We strip away decorative distraction to reveal the core purpose of your brand. Purposeful aesthetics that command customer trust and enterprise credibility.
              </p>
            </div>

            <div className="p-8 rounded-[28px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] space-y-3">
              <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 text-ink flex items-center justify-center font-semibold text-sm">
                02
              </div>
              <h3 className="text-xl font-semibold text-ink">
                High-Converting UI/UX
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Every layout, visual hierarchy, and micro-interaction is engineered to engage user attention and convert visitors into active customers.
              </p>
            </div>

            <div className="p-8 rounded-[28px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] space-y-3">
              <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 text-ink flex items-center justify-center font-semibold text-sm">
                03
              </div>
              <h3 className="text-xl font-semibold text-ink">
                Rapid Sprint Velocity
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Fixed timelines and agile 2-to-4 week sprints. We take your requirements and deliver a production-ready website and design system in record time.
              </p>
            </div>

          </div>
        </section>

      </div>
    </PageTransition>
  );
}
